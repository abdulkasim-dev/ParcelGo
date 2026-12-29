import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

function escapeHtml(val: unknown): string {
  return String(val ?? '—')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

async function sendEmail(params: {
  to: string | string[]
  replyTo?: string
  subject: string
  html: string
  text: string
}): Promise<boolean> {
  const from = process.env.EMAIL_FROM || process.env.SMTP_USER || 'ParcelGo Global <parcelgoglobal@gmail.com>'

  const smtpHost = process.env.SMTP_HOST
  const smtpPort = Number(process.env.SMTP_PORT || '587')
  const smtpUser = process.env.SMTP_USER
  const smtpPass = process.env.SMTP_PASSWORD || process.env.SMTP_PASS

  if (smtpHost && smtpUser && smtpPass) {
    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: { user: smtpUser, pass: smtpPass },
      })
      await transporter.sendMail({
        from,
        to: params.to,
        replyTo: params.replyTo,
        subject: params.subject,
        html: params.html,
        text: params.text,
      })
      return true
    } catch (err) {
      console.error('SMTP sendMail error:', err)
    }
  }

  const apiKey = process.env.RESEND_API_KEY
  if (apiKey) {
    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from,
          to: Array.isArray(params.to) ? params.to : [params.to],
          reply_to: params.replyTo,
          subject: params.subject,
          html: params.html,
          text: params.text,
        }),
      })
      return res.ok
    } catch (err) {
      console.error('Resend send error:', err)
    }
  }

  return false
}

export async function POST(req: NextRequest) {
  const hasSmtp = Boolean(
    process.env.SMTP_HOST && process.env.SMTP_USER && (process.env.SMTP_PASSWORD || process.env.SMTP_PASS)
  )
  if (!hasSmtp && !process.env.RESEND_API_KEY) {
    return NextResponse.json(
      { ok: false, skipped: true, reason: 'No SMTP or RESEND_API_KEY configured on Next.js server' },
      { status: 200 }
    )
  }

  try {
    const body = await req.json()
    const {
      order_id,
      internal_ref,
      payment_id,
      payment_status = 'completed',
      failure_reason,
      customer,
      flight_details,
      shipment_details,
      delivery,
      pricing,
    } = body

    const primaryOpsEmails = (process.env.OPS_NOTIFY_EMAIL || process.env.SMTP_USER || 'parcelgoglobal@gmail.com')
      .split(',')
      .map((e) => e.trim())
      .filter(Boolean)
    const opsRecipients = Array.from(
      new Map(
        [
          ...primaryOpsEmails,
          'parcelgoindia@gmail.com',
          'corporate@parcelgoglobal.com',
          'parashar@parcelgoglobal.com',
          'Neelam@parcelgoglobal.com',
        ].map((e) => [e.toLowerCase(), e])
      ).values()
    )
    const opsReplyTo = primaryOpsEmails[0] || 'parcelgoglobal@gmail.com'
    const rawStatus = String(payment_status).toLowerCase()
    const isPaid = rawStatus === 'completed' || rawStatus === 'success' || rawStatus === 'paid'
    const statusLabel = isPaid
      ? 'COMPLETED (PAID)'
      : rawStatus === 'cancelled'
        ? 'CANCELLED'
        : rawStatus === 'failed'
          ? 'FAILED'
          : rawStatus.toUpperCase()
    const statusColor = isPaid ? '#10B981' : '#EF4444'
    const modeLabel = shipment_details?.mode === 'air_express' ? 'Air Express' : 'Surface'

    const reasonRow = failure_reason
      ? `<tr><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;color:#64748b;">Failure Reason</td><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;color:#b91c1c;">${escapeHtml(failure_reason)}</td></tr>`
      : ''

    const rowsHtml = `
      <tr><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;color:#64748b;">Payment Status</td><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;"><span style="display:inline-block;padding:2px 10px;border-radius:12px;background:${statusColor};color:#ffffff;font-weight:700;font-size:12px;">${escapeHtml(statusLabel)}</span></td></tr>
      ${reasonRow}
      <tr><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;color:#64748b;">Reference</td><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;font-weight:600;">${escapeHtml(internal_ref)} (#${escapeHtml(order_id)})</td></tr>
      <tr><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;color:#64748b;">Payment ID</td><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;">${escapeHtml(payment_id || (isPaid ? 'Verified' : 'N/A'))}</td></tr>
      <tr><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;color:#64748b;">Customer Name</td><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;">${escapeHtml(customer?.full_name)}</td></tr>
      <tr><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;color:#64748b;">Customer Email</td><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;">${escapeHtml(customer?.email)}</td></tr>
      <tr><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;color:#64748b;">Customer Phone</td><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;">${escapeHtml(customer?.contact_number)}</td></tr>
      <tr><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;color:#64748b;">Arrival Airport</td><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;">${escapeHtml(flight_details?.arrival_airport)}</td></tr>
      <tr><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;color:#64748b;">Airline &amp; Flight</td><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;">${escapeHtml(flight_details?.airline)} · ${escapeHtml(flight_details?.flight_number)}</td></tr>
      <tr><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;color:#64748b;">Arrival Date &amp; Time</td><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;">${escapeHtml(flight_details?.arrival_date)} at ${escapeHtml(flight_details?.expected_arrival_time)}</td></tr>
      <tr><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;color:#64748b;">Shipment</td><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;">${escapeHtml(modeLabel)} · ${escapeHtml(shipment_details?.weight_kg)} kg · ${escapeHtml(shipment_details?.pieces_count)} piece(s)</td></tr>
      <tr><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;color:#64748b;">Recipient</td><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;">${escapeHtml(delivery?.recipient_name)} (${escapeHtml(delivery?.recipient_phone)})</td></tr>
      <tr><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;color:#64748b;">Delivery Address</td><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;">${escapeHtml(delivery?.address)}, ${escapeHtml(delivery?.pin_code)}, ${escapeHtml(delivery?.country || 'India')}</td></tr>
      <tr><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;color:#64748b;">Pricing Breakdown</td><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;">Base: INR ${escapeHtml(pricing?.base_fare)} · GST: INR ${escapeHtml(pricing?.gst_amount)} · Platform: INR ${escapeHtml(pricing?.platform_fee)}</td></tr>
      <tr><td style="padding:6px 12px;color:#0f172a;font-weight:700;">Total Amount</td><td style="padding:6px 12px;color:#0f172a;font-weight:700;">INR ${escapeHtml(pricing?.total_amount)}</td></tr>
    `

    const headline = isPaid
      ? `Booking Confirmed · ${escapeHtml(internal_ref)}`
      : `Payment ${escapeHtml(statusLabel)} · ${escapeHtml(internal_ref)}`

    const intro = isPaid
      ? 'Thank you for booking with ParcelGo Global. Your payment has been verified and our airport operations team has received your arrival handoff details.'
      : 'We received your booking details, but the payment did not complete. Our team has been notified and can assist you with completing your booking.'

    const customerHtml = `
      <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;color:#0f172a;line-height:1.5;">
        <div style="background:#0B1A2E;padding:24px;color:#F8FAFC;">
          <h2 style="margin:0;color:#E5B95C;">ParcelGo — Carry no Baggage.</h2>
          <p style="margin:6px 0 0;font-size:14px;color:#CBD5E1;">${headline}</p>
        </div>
        <div style="padding:24px;border:1px solid #e5e7eb;border-top:none;">
          <p>Hi ${escapeHtml(customer?.full_name)},</p>
          <p>${intro}</p>
          <table style="width:100%;border-collapse:collapse;margin:16px 0;font-size:14px;">${rowsHtml}</table>
          <p style="font-size:13px;color:#64748b;">Need help? Call/WhatsApp +91 89763-23555 or reply to parcelgoglobal@gmail.com.</p>
        </div>
      </div>
    `

    const opsHtml = `
      <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;color:#0f172a;">
        <h2 style="color:#0B1A2E;">NoBag Order ${escapeHtml(internal_ref)} (#${escapeHtml(order_id)}) — Payment ${escapeHtml(statusLabel)}</h2>
        <p>${isPaid ? 'Payment verified. Reach out to the customer to confirm arrival coordination.' : 'Payment failed or was cancelled. Follow up with the customer using the details below.'}</p>
        <table style="width:100%;border-collapse:collapse;margin:16px 0;font-size:14px;">${rowsHtml}</table>
      </div>
    `

    const textSummary = [
      `Payment Status: ${statusLabel}`,
      failure_reason ? `Reason: ${failure_reason}` : null,
      `Ref: ${internal_ref} (#${order_id}) | Payment ID: ${payment_id || 'N/A'}`,
      `Customer: ${customer?.full_name} | ${customer?.email} | ${customer?.contact_number}`,
      `Airport: ${flight_details?.arrival_airport} | Flight: ${flight_details?.airline} ${flight_details?.flight_number} (${flight_details?.arrival_date} ${flight_details?.expected_arrival_time})`,
      `Shipment: ${modeLabel}, ${shipment_details?.weight_kg}kg, ${shipment_details?.pieces_count} pc(s)`,
      `Delivery: ${delivery?.recipient_name} (${delivery?.recipient_phone}) - ${delivery?.address}, ${delivery?.pin_code}`,
      `Total: INR ${pricing?.total_amount}`,
    ]
      .filter(Boolean)
      .join('\n')

    const statusTag = isPaid ? 'Confirmed' : `Payment ${statusLabel}`
    const [custOk, opsOk] = await Promise.all([
      customer?.email
        ? sendEmail({
            to: customer.email,
            replyTo: opsReplyTo,
            subject: `ParcelGo ${statusTag} (${internal_ref}) — ${flight_details?.arrival_airport || 'Airport Handoff'}`,
            html: customerHtml,
            text: textSummary,
          })
        : Promise.resolve(false),
      sendEmail({
        to: opsRecipients,
        replyTo: customer?.email,
        subject: `[NoBag ${internal_ref} · ${statusTag}] ${flight_details?.arrival_airport || ''} · ${flight_details?.arrival_date || ''}`,
        html: opsHtml,
        text: textSummary,
      }),
    ])

    return NextResponse.json({ ok: custOk || opsOk, customer_sent: custOk, ops_sent: opsOk })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    return NextResponse.json({ ok: false, error: message }, { status: 500 })
  }
}
