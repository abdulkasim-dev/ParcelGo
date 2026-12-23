import os
import json
import html
import asyncio
import smtplib
import ssl
from email.message import EmailMessage
import httpx
import razorpay
from fastapi import FastAPI, HTTPException, BackgroundTasks, Request
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
from databases import Database
import sqlalchemy
from datetime import datetime

load_dotenv()

# Database Setup
DATABASE_URL = os.getenv("DATABASE_URL", "mysql+aiomysql://parcelgonb:ParcelGnb%401234%24%24@127.0.0.1:3306/parcelgonb")
database = Database(DATABASE_URL)
metadata = sqlalchemy.MetaData()

orders_table = sqlalchemy.Table(
    "orders",
    metadata,
    sqlalchemy.Column("id", sqlalchemy.Integer, primary_key=True, autoincrement=True),
    sqlalchemy.Column("customer_name", sqlalchemy.String(255)),
    sqlalchemy.Column("customer_email", sqlalchemy.String(255)),
    sqlalchemy.Column("customer_phone", sqlalchemy.String(50)),
    sqlalchemy.Column("flight_details", sqlalchemy.JSON),
    sqlalchemy.Column("shipment_details", sqlalchemy.JSON),
    sqlalchemy.Column("delivery_address", sqlalchemy.JSON),
    sqlalchemy.Column("pricing", sqlalchemy.JSON),
    sqlalchemy.Column("razorpay_order_id", sqlalchemy.String(255), nullable=True),
    sqlalchemy.Column("razorpay_payment_id", sqlalchemy.String(255), nullable=True),
    sqlalchemy.Column("payment_status", sqlalchemy.String(50), default="pending"),
    sqlalchemy.Column("confirmation_email_sent", sqlalchemy.Boolean, default=False),
    sqlalchemy.Column("created_at", sqlalchemy.DateTime, default=datetime.utcnow),
)

app = FastAPI(
    title="ParcelGo Global NB API",
    description="API for ParcelGo Carry No Baggage orders, Razorpay checkout/verification, webhooks, and post-payment email notifications.",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
    openapi_url="/openapi.json",
)

@app.on_event("startup")
async def startup():
    # Attempt to connect to the database and create tables if they don't exist
    try:
        engine = sqlalchemy.create_engine(DATABASE_URL.replace("+aiomysql", "+pymysql"))
        metadata.create_all(engine)
        with engine.begin() as conn:
            try:
                conn.execute(sqlalchemy.text("ALTER TABLE orders ADD COLUMN confirmation_email_sent BOOLEAN DEFAULT FALSE"))
            except Exception:
                pass
    except Exception as e:
        print(f"Failed to create tables: {e}")
    try:
        await database.connect()
    except Exception as e:
        print(f"Warning: Could not connect to database on startup: {e}")

@app.on_event("shutdown")
async def shutdown():
    try:
        await database.disconnect()
    except Exception:
        pass

# Fix the CORS error by allowing the frontend domains
default_origins = [
    "https://www.parcelgoglobal.com",
    "https://parcelgoglobal.com",
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "http://localhost:3001",
]
extra_origins = [o.strip() for o in os.getenv("CORS_ORIGINS", "").split(",") if o.strip()]
app.add_middleware(
    CORSMiddleware,
    allow_origins=list(dict.fromkeys(default_origins + extra_origins)),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize Razorpay Client
RAZORPAY_KEY_ID = os.getenv("RAZORPAY_KEY_ID", "")
RAZORPAY_KEY_SECRET = os.getenv("RAZORPAY_KEY_SECRET", "")
RAZORPAY_WEBHOOK_SECRET = os.getenv("RAZORPAY_WEBHOOK_SECRET", "")
razorpay_client = razorpay.Client(auth=(RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET))

# Email Configuration (supports Resend API or SMTP)
RESEND_API_KEY = os.getenv("RESEND_API_KEY", "")
SMTP_HOST = os.getenv("SMTP_HOST", "")
SMTP_PORT = int(os.getenv("SMTP_PORT", "587"))
SMTP_USER = os.getenv("SMTP_USER", "")
SMTP_PASS = os.getenv("SMTP_PASSWORD") or os.getenv("SMTP_PASS", "")
EMAIL_FROM = os.getenv("EMAIL_FROM", SMTP_USER or "ParcelGo Global <parcelgoglobal@gmail.com>")
OPS_NOTIFY_EMAIL = os.getenv("OPS_NOTIFY_EMAIL", SMTP_USER or "parcelgoglobal@gmail.com")


def is_email_configured() -> bool:
    return bool(RESEND_API_KEY or (SMTP_HOST and SMTP_USER and SMTP_PASS))


def _parse_json_field(val):
    if isinstance(val, str):
        try:
            return json.loads(val)
        except Exception:
            return {}
    return val or {}


def _serialize_order(row) -> dict:
    d = dict(row)
    for k in ("flight_details", "shipment_details", "delivery_address", "pricing"):
        d[k] = _parse_json_field(d.get(k))
    if isinstance(d.get("created_at"), datetime):
        d["created_at"] = d["created_at"].isoformat()
    return d


def _build_razorpay_notes(req: "CreateOrderRequest", order_id: int) -> dict:
    # Razorpay allows max 15 key-value pairs, max 256 chars per value
    return {
        "order_id": str(order_id),
        "customer_name": req.customer.full_name[:250],
        "customer_email": req.customer.email[:250],
        "customer_phone": req.customer.contact_number[:250],
        "arrival_airport": req.flight_details.arrival_airport[:250],
        "airline": req.flight_details.airline[:250],
        "flight_number": req.flight_details.flight_number[:250],
        "arrival_datetime": f"{req.flight_details.arrival_date} {req.flight_details.expected_arrival_time}"[:250],
        "shipment_mode": req.shipment_details.mode[:250],
        "weight_and_pieces": f"{req.shipment_details.weight_kg}kg / {req.shipment_details.pieces_count} pc(s)"[:250],
        "recipient_name": req.delivery.recipient_name[:250],
        "recipient_phone": req.delivery.recipient_phone[:250],
        "delivery_address": req.delivery.address[:250],
        "delivery_pincode": req.delivery.pin_code[:250],
    }


def _send_smtp_sync(to_email: str, subject: str, html_body: str, text_body: str, reply_to: str | None = None):
    msg = EmailMessage()
    msg["From"] = EMAIL_FROM
    msg["To"] = to_email
    msg["Subject"] = subject
    if reply_to:
        msg["Reply-To"] = reply_to
    msg.set_content(text_body)
    msg.add_alternative(html_body, subtype="html")

    if SMTP_PORT == 465:
        context = ssl.create_default_context()
        with smtplib.SMTP_SSL(SMTP_HOST, SMTP_PORT, context=context, timeout=15) as server:
            server.login(SMTP_USER, SMTP_PASS)
            server.send_message(msg)
    else:
        with smtplib.SMTP(SMTP_HOST, SMTP_PORT, timeout=15) as server:
            server.starttls(context=ssl.create_default_context())
            server.login(SMTP_USER, SMTP_PASS)
            server.send_message(msg)


async def send_email(to_email: str, subject: str, html_body: str, text_body: str, reply_to: str | None = None) -> bool:
    if not to_email:
        return False

    if RESEND_API_KEY:
        try:
            payload: dict = {
                "from": EMAIL_FROM,
                "to": [to_email],
                "subject": subject,
                "html": html_body,
                "text": text_body,
            }
            if reply_to:
                payload["reply_to"] = reply_to
            async with httpx.AsyncClient(timeout=15.0) as client:
                resp = await client.post(
                    "https://api.resend.com/emails",
                    headers={
                        "Authorization": f"Bearer {RESEND_API_KEY}",
                        "Content-Type": "application/json",
                    },
                    json=payload,
                )
                if resp.status_code in (200, 201):
                    return True
                print(f"Resend email failed ({resp.status_code}): {resp.text}")
        except Exception as e:
            print(f"Resend email error: {e}")

    if SMTP_HOST and SMTP_USER and SMTP_PASS:
        try:
            await asyncio.to_thread(_send_smtp_sync, to_email, subject, html_body, text_body, reply_to)
            return True
        except Exception as e:
            print(f"SMTP email error: {e}")

    return False


def _format_order_emails(order: dict, status_override: str | None = None, failure_reason: str | None = None) -> tuple[str, str, str, str]:
    order_id = order.get("id")
    raw_status = (status_override or order.get("payment_status") or "pending").lower()
    is_paid = raw_status in ("success", "paid", "completed")
    status_label = "COMPLETED (PAID)" if is_paid else ("CANCELLED" if raw_status == "cancelled" else ("FAILED" if raw_status == "failed" else raw_status.upper()))
    status_color = "#10B981" if is_paid else "#EF4444"

    pay_id = order.get("razorpay_payment_id") or ("N/A" if not is_paid else "Verified")
    flight = order.get("flight_details") or {}
    ship = order.get("shipment_details") or {}
    delivery = order.get("delivery_address") or {}
    pricing = order.get("pricing") or {}

    mode_label = "Air Express" if ship.get("mode") == "air_express" else "Surface"
    esc = lambda v: html.escape(str(v if v not in (None, "") else "—"))

    reason_row = ""
    if failure_reason:
        reason_row = f'<tr><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;color:#64748b;">Failure Reason</td><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;color:#b91c1c;">{esc(failure_reason)}</td></tr>'

    rows_html = f"""
      <tr><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;color:#64748b;">Payment Status</td><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;"><span style="display:inline-block;padding:2px 10px;border-radius:12px;background:{status_color};color:#ffffff;font-weight:700;font-size:12px;">{esc(status_label)}</span></td></tr>
      {reason_row}
      <tr><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;color:#64748b;">Order Reference</td><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;font-weight:600;">#{esc(order_id)}</td></tr>
      <tr><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;color:#64748b;">Payment ID</td><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;">{esc(pay_id)}</td></tr>
      <tr><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;color:#64748b;">Customer Name</td><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;">{esc(order.get('customer_name'))}</td></tr>
      <tr><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;color:#64748b;">Customer Email</td><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;">{esc(order.get('customer_email'))}</td></tr>
      <tr><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;color:#64748b;">Customer Phone</td><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;">{esc(order.get('customer_phone'))}</td></tr>
      <tr><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;color:#64748b;">Arrival Airport</td><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;">{esc(flight.get('arrival_airport'))}</td></tr>
      <tr><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;color:#64748b;">Airline &amp; Flight</td><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;">{esc(flight.get('airline'))} · {esc(flight.get('flight_number'))}</td></tr>
      <tr><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;color:#64748b;">Arrival Date &amp; Time</td><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;">{esc(flight.get('arrival_date'))} at {esc(flight.get('expected_arrival_time'))}</td></tr>
      <tr><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;color:#64748b;">Shipment</td><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;">{esc(mode_label)} · {esc(ship.get('weight_kg'))} kg · {esc(ship.get('pieces_count'))} piece(s)</td></tr>
      <tr><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;color:#64748b;">Recipient</td><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;">{esc(delivery.get('recipient_name'))} ({esc(delivery.get('recipient_phone'))})</td></tr>
      <tr><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;color:#64748b;">Delivery Address</td><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;">{esc(delivery.get('address'))}, {esc(delivery.get('pin_code'))}, {esc(delivery.get('country') or 'India')}</td></tr>
      <tr><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;color:#64748b;">Pricing Breakdown</td><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;">Base: INR {esc(pricing.get('base_fare'))} · GST: INR {esc(pricing.get('gst_amount'))} · Platform: INR {esc(pricing.get('platform_fee'))}</td></tr>
      <tr><td style="padding:6px 12px;color:#0f172a;font-weight:700;">Total Amount</td><td style="padding:6px 12px;color:#0f172a;font-weight:700;">INR {esc(pricing.get('total_amount'))}</td></tr>
    """

    headline = f"Booking Confirmed · Order #{esc(order_id)}" if is_paid else f"Payment {esc(status_label)} · Order #{esc(order_id)}"
    intro = (
        "Thank you for booking with ParcelGo Global. Your payment has been verified and our airport operations team has received your arrival handoff details."
        if is_paid
        else "We received your booking details, but the payment did not complete. Our team has been notified and can assist you with completing your booking."
    )
    extra_box = (
        f"""<div style="background:#f8fafc;border-left:4px solid #E5B95C;padding:12px 16px;margin:16px 0;font-size:13px;">
          <strong>Arrival Handoff Instructions:</strong><br/>
          Our uniformed ParcelGo representative will meet you at the <strong>arrival hall entrance</strong> of {esc(flight.get('arrival_airport'))}. If your flight is delayed or you need immediate assistance, call or WhatsApp <strong>+91 89763-23555</strong> or reply to this email.
        </div>"""
        if is_paid
        else f"""<div style="background:#fef2f2;border-left:4px solid #EF4444;padding:12px 16px;margin:16px 0;font-size:13px;">
          <strong>Need help completing payment?</strong><br/>
          Call or WhatsApp <strong>+91 89763-23555</strong> or reply to this email and our desk will share a direct payment link.
        </div>"""
    )

    customer_html = f"""
    <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;color:#0f172a;line-height:1.5;">
      <div style="background:#0B1A2E;padding:24px;color:#F8FAFC;">
        <h2 style="margin:0;color:#E5B95C;">ParcelGo — Carry no Baggage.</h2>
        <p style="margin:6px 0 0;font-size:14px;color:#CBD5E1;">{headline}</p>
      </div>
      <div style="padding:24px;border:1px solid #e5e7eb;border-top:none;">
        <p>Hi {esc(order.get('customer_name'))},</p>
        <p>{intro}</p>
        <table style="width:100%;border-collapse:collapse;margin:16px 0;font-size:14px;">{rows_html}</table>
        {extra_box}
        <p style="font-size:13px;color:#64748b;">ParcelGo Global · parcelgoglobal@gmail.com · +91 89763-23555</p>
      </div>
    </div>
    """

    customer_text = (
        f"ParcelGo — Carry no Baggage.\n"
        f"Payment Status: {status_label} (Order #{order_id})\n"
        f"{f'Reason: {failure_reason}' + chr(10) if failure_reason else ''}"
        f"Payment ID: {pay_id}\n\n"
        f"Customer: {order.get('customer_name')} | {order.get('customer_email')} | {order.get('customer_phone')}\n"
        f"Arrival Airport: {flight.get('arrival_airport')}\n"
        f"Flight: {flight.get('airline')} {flight.get('flight_number')}\n"
        f"Arrival: {flight.get('arrival_date')} at {flight.get('expected_arrival_time')}\n"
        f"Shipment: {mode_label}, {ship.get('weight_kg')} kg, {ship.get('pieces_count')} piece(s)\n"
        f"Delivery: {delivery.get('recipient_name')} ({delivery.get('recipient_phone')}) - {delivery.get('address')}, {delivery.get('pin_code')}\n"
        f"Total Amount: INR {pricing.get('total_amount')}\n\n"
        f"Need help? Call/WhatsApp +91 89763-23555 or reply to parcelgoglobal@gmail.com."
    )

    ops_html = f"""
    <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;color:#0f172a;">
      <h2 style="color:#0B1A2E;">NoBag Order #{esc(order_id)} — Payment {esc(status_label)}</h2>
      <p>{"Payment verified. Reach out to the customer to confirm arrival coordination." if is_paid else "Payment failed or was cancelled. Follow up with the customer using the details below."}</p>
      <table style="width:100%;border-collapse:collapse;margin:16px 0;font-size:14px;">{rows_html}</table>
    </div>
    """

    ops_text = (
        f"NoBag Order #{order_id} — Payment {status_label}\n"
        f"{f'Reason: {failure_reason}' + chr(10) if failure_reason else ''}"
        f"Customer: {order.get('customer_name')} | {order.get('customer_email')} | {order.get('customer_phone')}\n"
        f"Airport: {flight.get('arrival_airport')} | Flight: {flight.get('airline')} {flight.get('flight_number')}\n"
        f"Arrival: {flight.get('arrival_date')} {flight.get('expected_arrival_time')}\n"
        f"Shipment: {mode_label}, {ship.get('weight_kg')} kg, {ship.get('pieces_count')} pc(s)\n"
        f"Delivery: {delivery.get('recipient_name')} ({delivery.get('recipient_phone')}) — {delivery.get('address')}, {delivery.get('pin_code')}\n"
        f"Total Amount: INR {pricing.get('total_amount')} | Payment ID: {pay_id}"
    )

    return customer_html, customer_text, ops_html, ops_text


async def dispatch_order_emails(order_id: int, status_override: str | None = None, failure_reason: str | None = None, force: bool = False) -> bool:
    if not is_email_configured():
        print(f"Email not configured; skipping email dispatch for order {order_id}.")
        return False

    query = orders_table.select().where(orders_table.c.id == order_id)
    row = await database.fetch_one(query)
    if not row:
        return False

    order = _serialize_order(row)
    if order.get("confirmation_email_sent") and not force:
        return True

    raw_status = (status_override or order.get("payment_status") or "pending").lower()
    is_paid = raw_status in ("success", "paid", "completed")
    status_tag = "Confirmed" if is_paid else f"Payment {raw_status.upper()}"

    customer_html, customer_text, ops_html, ops_text = _format_order_emails(order, status_override=raw_status, failure_reason=failure_reason)
    customer_email = order.get("customer_email")
    flight = order.get("flight_details") or {}

    cust_ok = await send_email(
        to_email=customer_email,
        subject=f"ParcelGo {status_tag} (#{order_id}) — {flight.get('arrival_airport', 'Airport Handoff')}",
        html_body=customer_html,
        text_body=customer_text,
        reply_to=OPS_NOTIFY_EMAIL,
    )
    ops_ok = await send_email(
        to_email=OPS_NOTIFY_EMAIL,
        subject=f"[NoBag #{order_id} · {status_tag}] {flight.get('arrival_airport', '')} · {flight.get('arrival_date', '')}",
        html_body=ops_html,
        text_body=ops_text,
        reply_to=customer_email,
    )

    if (cust_ok or ops_ok) and is_paid:
        try:
            await database.execute(
                orders_table.update()
                .where(orders_table.c.id == order_id)
                .values(confirmation_email_sent=True)
            )
        except Exception as e:
            print(f"Failed to mark confirmation_email_sent for order {order_id}: {e}")
    return bool(cust_ok or ops_ok)

# --- Pydantic Models based on the exact JSON payload agreed upon ---
class Customer(BaseModel):
    full_name: str
    email: str
    contact_number: str

class FlightDetails(BaseModel):
    arrival_airport: str
    airline: str
    flight_number: str
    arrival_date: str
    expected_arrival_time: str

class ShipmentDetails(BaseModel):
    mode: str
    weight_kg: int
    pieces_count: int

class Delivery(BaseModel):
    address: str
    pin_code: str
    country: str
    recipient_name: str
    recipient_phone: str

class Pricing(BaseModel):
    currency: str
    base_fare: float
    gst_amount: float
    platform_fee: float
    total_amount: float

class CreateOrderRequest(BaseModel):
    customer: Customer
    flight_details: FlightDetails
    shipment_details: ShipmentDetails
    delivery: Delivery
    pricing: Pricing

class OrderDetailsRequest(BaseModel):
    order_id: str

class VerifyPaymentRequest(BaseModel):
    order_id: str
    razorpay_order_id: str
    razorpay_payment_id: str
    razorpay_signature: str

class PaymentFailedRequest(BaseModel):
    order_id: str
    status: str = "failed"
    reason: str | None = None
    razorpay_payment_id: str | None = None

# --- API Endpoints ---

@app.post("/api/v1/nobag/create-order", tags=["Orders"], summary="Create NoBag order & Razorpay order")
async def create_order(request: CreateOrderRequest):
    # Insert order into database with "pending" status
    query = orders_table.insert().values(
        customer_name=request.customer.full_name,
        customer_email=request.customer.email,
        customer_phone=request.customer.contact_number,
        flight_details=request.flight_details.dict(),
        shipment_details=request.shipment_details.dict(),
        delivery_address=request.delivery.dict(),
        pricing=request.pricing.dict(),
        payment_status="pending",
        created_at=datetime.utcnow()
    )
    
    try:
        order_id = await database.execute(query)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Database error: {str(e)}")

    # Generate the Razorpay order using the total amount and full form notes
    amount_paise = int(request.pricing.total_amount * 100)
    try:
        rzp_order = razorpay_client.order.create({
            "amount": amount_paise,
            "currency": request.pricing.currency,
            "receipt": f"receipt_{order_id}",
            "notes": _build_razorpay_notes(request, order_id),
        })
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Razorpay integration error: {str(e)}")

    # Update the row with the razorpay order id
    update_query = orders_table.update().where(orders_table.c.id == order_id).values(
        razorpay_order_id=rzp_order["id"]
    )
    await database.execute(update_query)

    return {
        "order_id": str(order_id),
        "razorpay_order_id": rzp_order["id"]
    }

@app.post("/api/v1/nobag/verify-payment", tags=["Payments"], summary="Verify Razorpay payment & dispatch emails")
async def verify_payment(req: VerifyPaymentRequest, background_tasks: BackgroundTasks):
    # Verify the signature generated by Razorpay
    try:
        razorpay_client.utility.verify_payment_signature({
            'razorpay_order_id': req.razorpay_order_id,
            'razorpay_payment_id': req.razorpay_payment_id,
            'razorpay_signature': req.razorpay_signature
        })
    except razorpay.errors.SignatureVerificationError:
        raise HTTPException(status_code=400, detail="Invalid payment signature")
    
    # Update the database order status to paid
    try:
        update_query = orders_table.update().where(orders_table.c.id == int(req.order_id)).values(
            payment_status="success",
            razorpay_payment_id=req.razorpay_payment_id
        )
        await database.execute(update_query)
    except Exception as e:
        print(f"DB update error on verify-payment for order {req.order_id}: {e}")

    order_data = None
    try:
        row = await database.fetch_one(orders_table.select().where(orders_table.c.id == int(req.order_id)))
        if row:
            order_data = _serialize_order(row)
    except Exception as e:
        print(f"DB fetch error on verify-payment for order {req.order_id}: {e}")

    email_queued = is_email_configured()
    if email_queued:
        background_tasks.add_task(dispatch_order_emails, int(req.order_id))

    return {
        "status": "success", 
        "message": "Payment verified successfully", 
        "order_id": req.order_id,
        "email_queued": email_queued,
        "order": order_data,
    }

@app.post("/api/v1/nobag/webhook", tags=["Payments"], summary="Razorpay webhook handler (payment.captured / order.paid)")
async def razorpay_webhook(request: Request, background_tasks: BackgroundTasks):
    if not RAZORPAY_WEBHOOK_SECRET:
        raise HTTPException(status_code=503, detail="Webhook secret not configured")

    body_bytes = await request.body()
    signature = request.headers.get("X-Razorpay-Signature", "")
    try:
        razorpay_client.utility.verify_webhook_signature(
            body_bytes.decode("utf-8"),
            signature,
            RAZORPAY_WEBHOOK_SECRET,
        )
    except razorpay.errors.SignatureVerificationError:
        raise HTTPException(status_code=400, detail="Invalid webhook signature")

    payload = json.loads(body_bytes.decode("utf-8"))
    event = payload.get("event")
    if event in ("payment.captured", "order.paid"):
        payment_entity = payload.get("payload", {}).get("payment", {}).get("entity", {})
        rzp_order_id = payment_entity.get("order_id")
        rzp_payment_id = payment_entity.get("id")
        if rzp_order_id:
            row = await database.fetch_one(
                orders_table.select().where(orders_table.c.razorpay_order_id == rzp_order_id)
            )
            if row:
                await database.execute(
                    orders_table.update()
                    .where(orders_table.c.id == row["id"])
                    .values(payment_status="success", razorpay_payment_id=rzp_payment_id)
                )
                if is_email_configured():
                    background_tasks.add_task(dispatch_order_emails, row["id"])

    return {"status": "ok"}

@app.post("/api/v1/nobag/payment-failed", tags=["Payments"], summary="Record failed/cancelled payment & notify customer + ops")
async def payment_failed(req: PaymentFailedRequest, background_tasks: BackgroundTasks):
    normalized_status = "cancelled" if req.status.lower() == "cancelled" else "failed"
    try:
        values: dict = {"payment_status": normalized_status}
        if req.razorpay_payment_id:
            values["razorpay_payment_id"] = req.razorpay_payment_id
        await database.execute(
            orders_table.update().where(orders_table.c.id == int(req.order_id)).values(**values)
        )
    except Exception as e:
        print(f"DB update error on payment-failed for order {req.order_id}: {e}")

    email_queued = is_email_configured()
    if email_queued:
        background_tasks.add_task(
            dispatch_order_emails,
            int(req.order_id),
            status_override=normalized_status,
            failure_reason=req.reason,
            force=True,
        )

    return {
        "status": normalized_status,
        "order_id": req.order_id,
        "email_queued": email_queued,
    }

@app.post("/api/v1/nobag/orders/details", tags=["Orders"], summary="Fetch NoBag order details by ID")
async def order_details(req: OrderDetailsRequest):
    # Fetch details from database
    try:
        query = orders_table.select().where(orders_table.c.id == int(req.order_id))
        order = await database.fetch_one(query)
        if not order:
            raise HTTPException(status_code=404, detail="Order not found")
        return _serialize_order(order)
    except HTTPException:
        raise
    except Exception:
        raise HTTPException(status_code=404, detail="Order not found or database unreachable")
