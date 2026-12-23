'use client'

import { useState, useEffect } from 'react'
import Script from 'next/script'
import Link from 'next/link'

const SLABS_SURFACE = [{ max: 10, price: 6500 }, { max: 23, price: 7600 }, { max: 46, price: 14200 }]
const SLABS_AIR = [{ max: 10, price: 10000 }, { max: 23, price: 14200 }, { max: 46, price: 22200 }]

// Set to true to preview the rolling bill & "Check Your Mail" popup before payment; false triggers after payment completes
const SHOW_BILL_ROLL_BEFORE_PAYMENT = false

const AIRPORTS = [
  "Delhi (DEL)",
  "Mumbai (BOM)",
  "Bengaluru (BLR)",
  "Hyderabad (HYD)",
  "Chennai (MAA)",
  "Kolkata (CCU)",
  "Kochi (COK)",
  "Thiruvananthapuram (TRV)",
  "Kozhikode / Calicut (CCJ)",
  "Amritsar (ATQ)",
  "Ahmedabad (AMD)",
  "Goa — Dabolim (GOI)",
  "Goa — Mopa (GOX)",
  "Lucknow (LKO)",
  "Jaipur (JAI)",
  "Coimbatore (CJB)",
  "Varanasi (VNS)",
  "Guwahati (GAU)",
  "Mangaluru (IXE)",
  "Madurai (IXM)",
  "Tiruchirapalli (TRZ)",
  "Nagpur (NAG)",
  "Visakhapatnam (VTZ)",
  "Chandigarh (IXC)",
  "Indore (IDR)",
]

function getSlab(weight: number, mode: 'surface' | 'air') {
  const slabs = mode === 'air' ? SLABS_AIR : SLABS_SURFACE
  for (const s of slabs) {
    if (weight <= s.max) return s
  }
  return null
}

function fmt(n: number) {
  return n.toLocaleString('en-IN')
}

export default function NobagPage() {
  // Calculator States
  const [calcMode, setCalcMode] = useState<'surface' | 'air'>('surface')
  const [calcWeight, setCalcWeight] = useState<number>(10)

  // Order Form States
  const [airport, setAirport] = useState<string>('')
  const [flightNo, setFlightNo] = useState<string>('')
  const [airline, setAirline] = useState<string>('')
  const [pickupDate, setPickupDate] = useState<string>('')
  const [pickupTime, setPickupTime] = useState<string>('')
  const [ordMode, setOrdMode] = useState<'surface' | 'air'>('surface')
  const [ordWeight, setOrdWeight] = useState<number>(10)
  const [pieces, setPieces] = useState<number>(1)
  const [toAddr, setToAddr] = useState<string>('')
  const [toPin, setToPin] = useState<string>('')
  const [recipientName, setRecipientName] = useState<string>('')
  const [recipientPhone, setRecipientPhone] = useState<string>('')
  const [email, setEmail] = useState<string>('')
  const [phone, setPhone] = useState<string>('')

  // Form Validation & Status
  const [minDateString, setMinDateString] = useState<string>('')
  const [formStatus, setFormStatus] = useState<string>('')
  const [formStatusColor, setFormStatusColor] = useState<string>('')
  const [isSuccess, setIsSuccess] = useState<boolean>(false)
  const [orderRef, setOrderRef] = useState<string>('')
  const [prePayCountdown, setPrePayCountdown] = useState<number | null>(null)
  const [showMailPopup, setShowMailPopup] = useState<boolean>(false)
  const [mailPopupEmail, setMailPopupEmail] = useState<string>('')
  const [prePaymentReview, setPrePaymentReview] = useState<{
    orderId: string
    razorpayOrderId: string
    internalRef: string
    orderPayload: any
    options: any
    notifyFailure: (status: 'failed' | 'cancelled', opts?: { paymentId?: string; reason?: string }) => Promise<void>
    baseFare: number
    gstAmount: number
    platformFee: number
    totalAmount: number
  } | null>(null)
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderId: string
    paymentId: string
    airport: string
    airline: string
    flightNo: string
    pickupDate: string
    pickupTime: string
    mode: 'surface' | 'air'
    weightKg: number
    pieces: number
    recipientName: string
    recipientPhone: string
    address: string
    pincode: string
    email: string
    phone: string
    baseFare: number
    gstAmount: number
    platformFee: number
    totalAmount: number
    paidAt: string
  } | null>(null)
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)
  const [spinnerText, setSpinnerText] = useState<string>('')
  const [backToTopVisible, setBackToTopVisible] = useState<boolean>(false)

  useEffect(() => {
    const minDate = new Date(Date.now() + 24 * 60 * 60 * 1000)
    setMinDateString(minDate.toISOString().split('T')[0])

    const handleScroll = () => {
      if (window.scrollY > 500) setBackToTopVisible(true)
      else setBackToTopVisible(false)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const launchRazorpayCheckout = (review: NonNullable<typeof prePaymentReview>) => {
    setPrePaymentReview(null)
    setPrePayCountdown(null)

    if (typeof (window as any).Razorpay === 'undefined') {
      console.warn('Razorpay SDK is not loaded. Simulating mock payment in dev mode.')
      setIsSubmitting(true)
      setSpinnerText('Simulating mock payment...')
      setTimeout(async () => {
        const mockPaymentId = 'pay_dev_' + Date.now().toString().slice(-8)
        await fetch('/api/nobag/notify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            order_id: review.orderId,
            internal_ref: review.internalRef,
            payment_id: mockPaymentId,
            payment_status: 'completed',
            ...review.orderPayload,
          }),
        }).catch(err => console.warn('Dev notify failed:', err))

        setConfirmedOrder({
          orderId: review.orderId,
          paymentId: mockPaymentId,
          airport: review.orderPayload.flight_details.arrival_airport,
          airline: review.orderPayload.flight_details.airline,
          flightNo: review.orderPayload.flight_details.flight_number,
          pickupDate: review.orderPayload.flight_details.arrival_date,
          pickupTime: review.orderPayload.flight_details.expected_arrival_time,
          mode: review.orderPayload.shipment_details.mode === 'air_express' ? 'air' : 'surface',
          weightKg: review.orderPayload.shipment_details.weight_kg,
          pieces: review.orderPayload.shipment_details.pieces_count,
          recipientName: review.orderPayload.delivery.recipient_name,
          recipientPhone: review.orderPayload.delivery.recipient_phone,
          address: review.orderPayload.delivery.address,
          pincode: review.orderPayload.delivery.pin_code,
          email: review.orderPayload.customer.email,
          phone: review.orderPayload.customer.contact_number,
          baseFare: review.baseFare,
          gstAmount: review.gstAmount,
          platformFee: review.platformFee,
          totalAmount: review.totalAmount,
          paidAt: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
        })
        setIsSubmitting(false)
        setOrderRef(review.internalRef)
        setIsSuccess(true)
      }, 1500)
      return
    }

    const rzpInstance = new (window as any).Razorpay(review.options)
    rzpInstance.on('payment.failed', function (resp: any) {
      setIsSubmitting(false)
      setFormStatusColor('var(--gold-bright)')
      setFormStatus(`Payment failed: ${resp?.error?.description || 'Please try again.'}`)
      void review.notifyFailure('failed', {
        paymentId: resp?.error?.metadata?.payment_id,
        reason: resp?.error?.description || resp?.error?.reason,
      })
      alert(`Payment failed: ${resp?.error?.description || 'Unknown error'}`)
    })
    rzpInstance.open()
  }

  useEffect(() => {
    if (!prePaymentReview) return
    if (prePayCountdown === null) {
      setPrePayCountdown(5)
      return
    }
    if (prePayCountdown <= 0) {
      launchRazorpayCheckout(prePaymentReview)
      return
    }
    const timer = setTimeout(() => {
      setPrePayCountdown((prev) => (prev !== null ? prev - 1 : 0))
    }, 1000)
    return () => clearTimeout(timer)
  }, [prePaymentReview, prePayCountdown])

  // Live Calculator rendering
  const calcSlab = getSlab(calcWeight, calcMode)
  const calcAmount = calcSlab ? '₹' + fmt(calcSlab.price) : '—'

  // Live Order Summary rendering
  const ordSlab = getSlab(ordWeight, ordMode)
  const ordBaseFare = ordSlab ? ordSlab.price : 0
  const ordGst = ordSlab ? Math.round(ordBaseFare * 0.18) : 0
  const ordPlatformFee = ordSlab ? Math.round(ordBaseFare * 0.04) : 0
  const ordTotalAmount = ordSlab ? ordBaseFare + ordGst + ordPlatformFee : 0
  const ordAmount = ordSlab ? '₹' + fmt(ordTotalAmount) : '—'
  const isCustomQuote = !ordSlab

  const handleCalculatorModeChange = (mode: 'surface' | 'air') => {
    setCalcMode(mode)
  }

  const handleOrderModeChange = (mode: 'surface' | 'air') => {
    setOrdMode(mode)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const orderForm = document.getElementById('orderForm') as HTMLFormElement
    if (!orderForm || !orderForm.checkValidity()) {
      orderForm?.reportValidity()
      return
    }

    const minDate = new Date(Date.now() + 24 * 60 * 60 * 1000)
    const chosen = new Date(pickupDate + 'T' + (pickupTime || '00:00'))
    if (chosen < minDate) {
      setFormStatusColor('var(--gold-bright)')
      setFormStatus('Arrival must be at least 24 hours out. For sooner, call the help desk.')
      return
    }

    if (isCustomQuote) {
      setFormStatusColor('var(--gold-bright)')
      setFormStatus('Shipments over 46kg need a custom quote — please call the help desk.')
      return
    }

    const totalFare = ordSlab ? ordSlab.price : 0
    const totalWithGSTAndPlatform = totalFare + Math.round(totalFare * 0.18) + Math.round(totalFare * 0.04)

    setFormStatusColor('var(--emerald)')
    setFormStatus('Details captured — redirecting to secure payment…')
    setIsSubmitting(true)
    setSpinnerText('Submitting order details...')

    const nameStr = recipientName.trim()
    const internalRef = 'PGG-' + new Date().getFullYear() + '-' + Date.now().toString().slice(-6)
    const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL as string
    const rzpKey = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID as string

    try {
      const nbApiBase = '/api/nbapi'
      const orderPayload = {
        customer: {
          full_name: nameStr,
          email: email.trim(),
          contact_number: phone.trim()
        },
        flight_details: {
          arrival_airport: airport,
          airline: airline,
          flight_number: flightNo,
          arrival_date: pickupDate,
          expected_arrival_time: pickupTime
        },
        shipment_details: {
          mode: ordMode === 'air' ? 'air_express' : 'surface',
          weight_kg: ordWeight,
          pieces_count: pieces
        },
        delivery: {
          address: toAddr.trim(),
          pin_code: toPin.trim(),
          country: 'India',
          recipient_name: nameStr,
          recipient_phone: recipientPhone.trim()
        },
        pricing: {
          currency: 'INR',
          base_fare: totalFare,
          gst_amount: Math.round(totalFare * 0.18),
          platform_fee: Math.round(totalFare * 0.04),
          total_amount: totalWithGSTAndPlatform
        }
      }

      const orderRes = await fetch(`${nbApiBase}/create-order`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload)
      })

      if (!orderRes.ok) throw new Error(`Failed to create order. Status: ${orderRes.status}`)
      const { order_id, razorpay_order_id } = await orderRes.json()

      setIsSubmitting(false)

      let paymentAttemptEnded = false
      const notifyFailure = async (status: 'failed' | 'cancelled', opts?: { paymentId?: string; reason?: string }) => {
        if (paymentAttemptEnded) return
        paymentAttemptEnded = true
        try {
          const failRes = await fetch(`${nbApiBase}/payment-failed`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              order_id: String(order_id),
              status,
              reason: opts?.reason,
              razorpay_payment_id: opts?.paymentId,
            }),
          }).catch(() => null)
          const failData = failRes && failRes.ok ? await failRes.json().catch(() => ({})) : {}
          if (!failData.email_queued) {
            await fetch('/api/nobag/notify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                order_id: String(order_id),
                internal_ref: internalRef,
                payment_id: opts?.paymentId,
                payment_status: status,
                failure_reason: opts?.reason,
                ...orderPayload,
              }),
            }).catch(err => console.warn('Failure email notify failed:', err))
          }
        } catch (err) {
          console.warn('Failure notification error:', err)
        }
      }

      const options = {
        key: rzpKey,
        amount: totalWithGSTAndPlatform * 100,
        currency: 'INR',
        name: 'ParcelGo Global',
        description: `Carry no Baggage Forwarding — ${airport}`,
        image: 'https://www.parcelgoglobal.com/assets/logo-razorpay.png',
        order_id: razorpay_order_id,
        prefill: {
          name: nameStr,
          email: email.trim(),
          contact: phone.trim()
        },
        notes: {
          internal_ref: internalRef,
          case_id: String(order_id),
          origin_airport: airport.slice(0, 250),
          airline: airline.trim().slice(0, 250),
          flight_number: flightNo.trim().slice(0, 250),
          arrival_datetime: `${pickupDate} ${pickupTime}`.slice(0, 250),
          shipment_type: ordMode,
          chargeable_weight: `${ordWeight}kg`,
          pieces_count: String(pieces),
          recipient_name: nameStr.slice(0, 250),
          recipient_phone: recipientPhone.trim().slice(0, 250),
          delivery_address: toAddr.trim().slice(0, 250),
          dest_zip: toPin.trim().slice(0, 250),
          customer_email: email.trim().slice(0, 250),
        },
        theme: {
          color: '#0B1A2E'
        },
        modal: {
          ondismiss: function () {
            setFormStatusColor('var(--gold-bright)')
            setFormStatus('Payment cancelled by user. Please try again.')
            void notifyFailure('cancelled', { reason: 'Payment modal dismissed by user' })
          }
        },
        handler: async function (response: any) {
          paymentAttemptEnded = true
          setIsSubmitting(true)
          setSpinnerText('Verifying secure payment...')
          try {
            const verifyRes = await fetch(`${nbApiBase}/verify-payment`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                order_id: String(order_id),
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature
              })
            })

            if (!verifyRes.ok) throw new Error(`Verification failed. Status: ${verifyRes.status}`)
            const verifyData = await verifyRes.json().catch(() => ({}))

            if (!verifyData.email_queued) {
              await fetch('/api/nobag/notify', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  order_id: String(order_id),
                  internal_ref: internalRef,
                  payment_id: response.razorpay_payment_id,
                  payment_status: 'completed',
                  ...orderPayload,
                })
              }).catch(err => console.warn('Fallback email notify failed:', err))
            }

            if (apiBase) {
              await fetch(`${apiBase}/cases/${order_id}/notes`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  note: `[nobag booking] Corporate Notified: Ref ${internalRef}, Total: INR ${totalWithGSTAndPlatform}`
                })
              }).catch(err => console.warn('Corporate note update failed:', err))
            }

            setConfirmedOrder({
              orderId: String(order_id),
              paymentId: response.razorpay_payment_id,
              airport,
              airline: airline.trim(),
              flightNo: flightNo.trim(),
              pickupDate,
              pickupTime,
              mode: ordMode,
              weightKg: ordWeight,
              pieces,
              recipientName: nameStr,
              recipientPhone: recipientPhone.trim(),
              address: toAddr.trim(),
              pincode: toPin.trim(),
              email: email.trim(),
              phone: phone.trim(),
              baseFare: totalFare,
              gstAmount: Math.round(totalFare * 0.18),
              platformFee: Math.round(totalFare * 0.04),
              totalAmount: totalWithGSTAndPlatform,
              paidAt: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
            })
            setOrderRef(internalRef)
            setIsSuccess(true)
            if (!SHOW_BILL_ROLL_BEFORE_PAYMENT) {
              setMailPopupEmail(email.trim())
              setTimeout(() => setShowMailPopup(true), 1200)
            }
          } catch (verifyError: any) {
            alert(`Payment completed, but verification failed: ${verifyError.message}. Our team will manually reconcile this booking. Please contact support.`)
          } finally {
            setIsSubmitting(false)
          }
        }
      }

      if (!SHOW_BILL_ROLL_BEFORE_PAYMENT) {
        launchRazorpayCheckout({
          orderId: String(order_id),
          razorpayOrderId: razorpay_order_id,
          internalRef,
          orderPayload,
          options,
          notifyFailure,
          baseFare: totalFare,
          gstAmount: Math.round(totalFare * 0.18),
          platformFee: Math.round(totalFare * 0.04),
          totalAmount: totalWithGSTAndPlatform,
        })
        return
      }

      // Send pre-payment summary email (Payment Status: PENDING) before opening Razorpay
      fetch('/api/nobag/notify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          order_id: String(order_id),
          internal_ref: internalRef,
          payment_status: 'pending',
          ...orderPayload,
        }),
      })
        .then((r) => {
          if (r.ok) {
            setMailPopupEmail(email.trim())
            setTimeout(() => setShowMailPopup(true), 1300)
          }
        })
        .catch(err => console.warn('Pre-payment email notify failed:', err))

      setPrePaymentReview({
        orderId: String(order_id),
        razorpayOrderId: razorpay_order_id,
        internalRef,
        orderPayload,
        options,
        notifyFailure,
        baseFare: totalFare,
        gstAmount: Math.round(totalFare * 0.18),
        platformFee: Math.round(totalFare * 0.04),
        totalAmount: totalWithGSTAndPlatform,
      })
      setPrePayCountdown(5)
      setFormStatus('')
      setTimeout(() => {
        document.getElementById('prePaymentBillingSummary')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 100)

    } catch (err: any) {
      setIsSubmitting(false)
      alert(`System Error: ${err.message}. Please check connection or contact support.`)
    }
  }

  const handleResetForm = () => {
    setAirport('')
    setFlightNo('')
    setAirline('')
    setPickupDate('')
    setPickupTime('')
    setOrdMode('surface')
    setOrdWeight(10)
    setPieces(1)
    setToAddr('')
    setToPin('')
    setRecipientName('')
    setRecipientPhone('')
    setEmail('')
    setPhone('')
    setFormStatus('')
    setConfirmedOrder(null)
    setPrePaymentReview(null)
    setPrePayCountdown(null)
    setShowMailPopup(false)
    setIsSuccess(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-white text-[#04214d] font-['Inter'] overflow-x-hidden">
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" />
      <style>{`
        @keyframes receiptRollOut {
          0% { transform: translateY(-100%); opacity: 0.25; }
          15% { opacity: 1; }
          100% { transform: translateY(0); opacity: 1; }
        }
        @keyframes mailPopIn {
          0% { transform: scale(0.9) translateY(14px); opacity: 0; }
          100% { transform: scale(1) translateY(0); opacity: 1; }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        .bill-printer-slot { max-width: 760px; margin: 0 auto; position: relative; }
        .bill-slot-bar {
          height: 14px;
          background: linear-gradient(180deg, #1b2a42 0%, #091220 100%);
          border: 1px solid #ffd60a;
          border-radius: 999px;
          box-shadow: 0 6px 18px rgba(0, 0, 0, 0.25);
          position: relative;
          z-index: 2;
        }
        .bill-roll-wrapper { overflow: hidden; margin: -6px 12px 0; padding-top: 6px; }
        .bill-roll-paper {
          animation: receiptRollOut 1.35s cubic-bezier(0.22, 1, 0.36, 1) forwards;
          transform-origin: top center;
          box-shadow: 0 20px 50px rgba(4, 33, 77, 0.22);
          position: relative;
        }
        .bill-perforated-edge {
          height: 12px;
          background-image: radial-gradient(circle at 10px 12px, transparent 6px, #04214d 6.5px);
          background-size: 20px 12px;
          background-repeat: repeat-x;
        }
        .mail-popup-card {
          animation: mailPopIn 0.35s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
      `}</style>

      {/* CHECK YOUR MAIL POPUP */}
      {showMailPopup && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Check your email notification"
          className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs z-[10000] flex items-center justify-center p-5"
          onClick={() => setShowMailPopup(false)}
        >
          <div
            className="mail-popup-card max-w-md w-full bg-[#04214d] border border-[#ffd60a] rounded-2xl p-8 text-center shadow-2xl text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-14 h-14 rounded-full bg-[#ffd60a]/15 border border-[#ffd60a] inline-flex items-center justify-center text-2xl mb-4">
              ✉️
            </div>
            <h3 className="font-['Poppins'] text-xl font-bold text-[#ffd60a] mb-2">Check Your Mail!</h3>
            <p className="text-slate-300 text-sm leading-relaxed mb-6">
              Your digital bill &amp; booking summary has been sent to{' '}
              <strong className="text-white">{mailPopupEmail || 'your email'}</strong> and{' '}
              <strong className="text-white">parcelgoglobal@gmail.com</strong>.
            </p>
            <button
              type="button"
              className="w-full bg-[#ffd60a] hover:bg-[#f5cb00] text-[#04214d] font-bold text-sm py-3 rounded-lg transition-colors"
              onClick={() => setShowMailPopup(false)}
            >
              Got it
            </button>
          </div>
        </div>
      )}

      {/* SPINNER OVERLAY */}
      {isSubmitting && (
        <div className="fixed inset-0 bg-[#04214d]/90 z-[9999] flex flex-col items-center justify-center gap-4">
          <div
            className="w-12 h-12 rounded-full border-4 border-white/20 border-t-[#ffd60a]"
            style={{ animation: 'spin 1s linear infinite' }}
          />
          <p className="font-mono text-sm text-[#ffd60a]">{spinnerText}</p>
        </div>
      )}

      {/* ── HEADER (matching PDF) ── */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-xs">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <Link href="/" className="flex items-center flex-shrink-0">
              <img src="/logo.svg" alt="ParcelGo Global" className="h-12 sm:h-14 w-auto max-w-[180px]" />
            </Link>
            <span className="hidden sm:inline-block text-[11px] font-bold tracking-[0.14em] uppercase text-slate-500 border-l border-slate-200 pl-3 whitespace-nowrap">
              CARRY NO BAGGAGE.
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-7 text-xs sm:text-sm font-medium text-slate-600">
            <a href="#usecases" className="hover:text-[#0044cc] transition-colors">Who it&apos;s for</a>
            <a href="#pricing" className="hover:text-[#0044cc] transition-colors">Pricing</a>
            <a href="#book" className="hover:text-[#0044cc] transition-colors">Book</a>
            <Link href="/membership" className="hover:text-[#0044cc] transition-colors">Membership</Link>
            <a href="#cities" className="hover:text-[#0044cc] transition-colors">Coverage</a>
          </nav>

          <a
            href="#book"
            className="bg-[#ffd60a] hover:bg-[#f5cb00] text-[#04214d] font-bold text-xs sm:text-sm px-5 py-2.5 rounded-md transition-colors shadow-xs whitespace-nowrap"
          >
            Reserve booking
          </a>
        </div>
      </header>

      <main>
        {/* ── HERO ── */}
        <section className="relative min-h-[500px] sm:min-h-[560px] flex items-center overflow-hidden bg-[#04214d] text-white">
          <img
            src="/Freighter Loading at Sunset.png"
            alt="Freighter aircraft loading luggage and cargo at sunset"
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover object-right"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, #04214d 0%, rgba(4, 33, 77, 0.96) 34%, rgba(4, 33, 77, 0.7) 54%, rgba(4, 33, 77, 0.25) 78%, rgba(4, 33, 77, 0.12) 100%)',
            }}
          />

          <div className="w-full px-5 sm:px-10 lg:px-16 relative z-10 py-14 sm:py-16">
            <div className="grid lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#ffd60a] mb-3">
                  NOBAG BY PARCELGO · AIRPORT-TO-DESTINATION
                </p>
                <h1 className="font-['Poppins'] text-4xl sm:text-5xl lg:text-[54px] font-bold leading-[1.08] tracking-tight mb-4">
                  You fly to India. <span className="text-[#ffd60a]">Your bags take the road ahead.</span>
                </h1>
                <div className="w-14 h-[3px] bg-[#ffd60a] rounded-full mb-5" />
                <p className="text-slate-200 text-sm sm:text-base max-w-lg leading-relaxed mb-7">
                  Arriving at Mumbai, Delhi, Bengaluru, or another approved Indian gateway and travelling onward to another city? After you collect your luggage and complete customs formalities, hand eligible bags to authorised ParcelGo staff for onward delivery.
                </p>
                <div className="flex flex-wrap gap-3 mb-6">
                  <a
                    href="#book"
                    className="bg-[#ffd60a] hover:bg-[#f5cb00] text-[#04214d] font-bold text-sm px-6 py-3 rounded-md transition-colors shadow-xs"
                  >
                    Reserve your booking
                  </a>
                  <a
                    href="#pricing"
                    className="border border-white/40 hover:border-white text-white font-semibold text-sm px-6 py-3 rounded-md transition-colors bg-white/5"
                  >
                    See pricing
                  </a>
                </div>
                <p className="text-xs text-slate-300 max-w-md leading-relaxed">
                  Bookings require a minimum <span className="text-[#ffd60a] font-semibold">24-hour</span> advance window. Arriving sooner?{' '}
                  <a href="tel:+918976323555" className="text-[#ffd60a] font-semibold hover:underline">
                    Call our help desk
                  </a>{' '}
                  for emergency movements — +91 89763-23555.
                </p>
              </div>

              {/* Boarding Pass Card */}
              <div className="lg:col-span-5 lg:col-start-7" aria-hidden="true">
                <div className="w-full max-w-[460px] lg:mx-auto text-[#04214d] drop-shadow-2xl">
                  {/* Top Ticket Half */}
                  <div className="bg-white rounded-t-2xl px-6 pt-6 pb-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="font-['Poppins'] font-bold text-xl flex items-center gap-2 text-[#04214d]">
                          <span>HYD</span>
                          <span className="text-slate-400 text-base">→</span>
                          <span>Karimnagar</span>
                        </div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mt-1">
                          AIR MODE · 1 PIECE · 23 KG
                        </p>
                      </div>
                      <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                        Confirmed
                      </span>
                    </div>
                  </div>

                  {/* Perforated Ticket Cutout Divider */}
                  <div className="relative h-6 flex items-center">
                    <div
                      className="w-1/2 h-full"
                      style={{
                        background: 'radial-gradient(circle 12px at 0 50%, transparent 11.5px, #ffffff 12px)',
                      }}
                    />
                    <div
                      className="w-1/2 h-full"
                      style={{
                        background: 'radial-gradient(circle 12px at 100% 50%, transparent 11.5px, #ffffff 12px)',
                      }}
                    />
                    <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 border-t-2 border-dashed border-slate-300" />
                  </div>

                  {/* Bottom Ticket Half */}
                  <div className="bg-white rounded-b-2xl px-6 pt-3 pb-6">
                    <div className="grid grid-cols-3 gap-4 pb-4">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Handoff</p>
                        <p className="font-bold text-sm text-[#04214d] mt-0.5">Arrivals</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Weight</p>
                        <p className="font-bold text-sm text-[#04214d] mt-0.5">23 kg</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Fare</p>
                        <p className="font-bold text-sm text-[#04214d] mt-0.5">₹14,200</p>
                      </div>
                    </div>

                    <div
                      className="h-7 rounded-xs opacity-90"
                      style={{
                        backgroundImage:
                          'repeating-linear-gradient(90deg, #04214d 0 3px, transparent 3px 6px, #04214d 6px 8px, transparent 8px 13px, #04214d 13px 17px, transparent 17px 21px)',
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── STATEMENT ── */}
        <section className="py-14 sm:py-16 bg-white border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7">
                <h2 className="font-['Poppins'] text-2xl sm:text-3xl font-bold text-[#04214d] leading-snug mb-4">
                  If you&apos;re driving to the airport in your own car, you don&apos;t need us.
                </h2>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-2">
                  But if you&apos;ve just landed from another country with a connecting flight, a stricter weight allowance, and a bag that needs to go somewhere you&apos;re not —
                </p>
                <p className="font-['Poppins'] font-bold text-base text-[#04214d] inline-block border-b-[3px] border-[#ffd60a] pb-0.5">
                  that&apos;s exactly what we&apos;re for.
                </p>
              </div>
              <div className="lg:col-span-5">
                <div className="max-w-sm mx-auto lg:ml-auto rounded-2xl overflow-hidden shadow-md border border-slate-100">
                  <img
                    src="/ParcelGo_Airport_Lost_Item_Recovery_8K.jpg.jpeg"
                    alt="Suitcases at airport terminal gate"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto block"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── WHO THIS IS FOR ── */}
        <section className="py-16 sm:py-20 bg-white border-b border-slate-100" id="usecases">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0044cc] mb-2">WHO THIS IS FOR</p>
                <h2 className="font-['Poppins'] text-2xl sm:text-3xl font-bold text-[#04214d] leading-tight mb-3">
                  The problem we actually solve
                </h2>
                <div className="w-10 h-[3px] bg-[#ffd60a] rounded-full mb-4" />
                <p className="text-slate-500 text-sm">Two situations we hear from travelers every week.</p>
              </div>

              <div className="lg:col-span-8 space-y-5">
                <div className="bg-[#eff4fb] rounded-2xl p-6 sm:p-7 border border-blue-100">
                  <div className="flex items-start gap-3 mb-2">
                    <i className="fas fa-suitcase-rolling text-[#0044cc] mt-1" />
                    <h3 className="font-['Poppins'] font-bold text-base sm:text-lg text-[#04214d]">
                      Your connecting flight allows less than your international one
                    </h3>
                  </div>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-4">
                    You flew in with 30kg on your international sector. Your connecting domestic flight only allows 15kg. Rather than pay a steep excess-baggage fee or leave something behind, hand the extra bag to us at arrivals — we&apos;ll get it to you separately.
                  </p>
                  <p className="text-xs font-bold text-[#0044cc] pt-3 border-t border-blue-200/70">
                    JFK → BOM → connecting onward
                  </p>
                </div>

                <div className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200 shadow-xs">
                  <div className="flex items-start gap-3 mb-2">
                    <i className="fas fa-map-marker-alt text-[#04214d] mt-1" />
                    <h3 className="font-['Poppins'] font-bold text-base sm:text-lg text-[#04214d]">
                      You&apos;re carrying a bag that isn&apos;t for you
                    </h3>
                  </div>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-4">
                    You land, and you&apos;re continuing on to one city — but there&apos;s a bag in your trolley meant for a friend or family member somewhere else entirely. You don&apos;t need to make a detour. Hand it to us; we deliver it to them directly.
                  </p>
                  <p className="text-xs font-bold text-[#0044cc] pt-3 border-t border-slate-100">
                    DXB → HYD → pax continues to BLR, bag goes to Karimnagar
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── HOW IT WORKS ── */}
        <section className="py-16 sm:py-20 bg-white border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="text-center mb-12">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0044cc] mb-2">HOW IT WORKS</p>
              <h2 className="font-['Poppins'] text-2xl sm:text-3xl font-bold text-[#04214d] mb-3">
                Three steps, once you land
              </h2>
              <div className="w-12 h-[3px] bg-[#ffd60a] rounded-full mx-auto" />
            </div>

            <div className="relative">
              <div className="hidden md:block absolute top-6 left-[16%] right-[16%] h-0.5 bg-[#04214d] z-0" />
              <div className="grid md:grid-cols-3 gap-6 relative z-10">
                {[
                  {
                    num: '01',
                    highlight: false,
                    title: 'Hand off at arrivals',
                    desc: 'Our team meets you at the arrival hall entrance in Mumbai, Delhi, Bengaluru or Hyderabad and takes the bag off your hands.',
                  },
                  {
                    num: '02',
                    highlight: true,
                    title: 'Choose surface or air',
                    desc: 'Air for speed, surface for cost — priced by weight, not by promises.',
                  },
                  {
                    num: '03',
                    highlight: false,
                    title: 'Delivered anywhere in India',
                    desc: 'To your own address once you reach home, or straight to whoever the bag was really for.',
                  },
                ].map(step => (
                  <div key={step.num} className="flex flex-col items-center">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center font-['Poppins'] font-bold text-sm mb-5 shadow-md ${
                        step.highlight
                          ? 'bg-[#ffd60a] text-[#04214d]'
                          : 'bg-[#04214d] text-white'
                      }`}
                    >
                      {step.num}
                    </div>
                    <div className="w-full bg-[#eff4fb] rounded-2xl p-6 border border-blue-100/70 flex-1">
                      <h3 className="font-['Poppins'] font-bold text-base text-[#04214d] mb-2">{step.title}</h3>
                      <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── PRICING CALCULATOR ── */}
        <section className="py-16 sm:py-20 bg-[#f8fafc] border-b border-slate-100" id="pricing">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="mb-8">
              <div className="w-8 h-[3px] bg-[#ffd60a] rounded-full mb-2" />
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0044cc] mb-2">ESTIMATE</p>
              <h2 className="font-['Poppins'] text-2xl sm:text-3xl font-bold text-[#04214d] mb-2">Pricing calculator</h2>
              <p className="text-slate-500 text-sm">Priced by total weight of your shipment, not per bag. Choose surface or air mode.</p>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden grid lg:grid-cols-12">
              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-center">
                <div className="mb-5">
                  <label className="block text-xs font-bold text-[#04214d] mb-2">Mode</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => handleCalculatorModeChange('surface')}
                      className={`flex items-center gap-2.5 px-4 py-2.5 rounded-lg border text-sm font-semibold transition-all ${
                        calcMode === 'surface'
                          ? 'border-[#0044cc] bg-blue-50/50 text-[#04214d]'
                          : 'border-slate-200 text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      <span
                        className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                          calcMode === 'surface' ? 'border-[#0044cc]' : 'border-slate-300'
                        }`}
                      >
                        {calcMode === 'surface' && <span className="w-2 h-2 rounded-full bg-[#0044cc]" />}
                      </span>
                      Surface
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCalculatorModeChange('air')}
                      className={`flex items-center gap-2.5 px-4 py-2.5 rounded-lg border text-sm font-semibold transition-all ${
                        calcMode === 'air'
                          ? 'border-[#0044cc] bg-blue-50/50 text-[#04214d]'
                          : 'border-slate-200 text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      <span
                        className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                          calcMode === 'air' ? 'border-[#0044cc]' : 'border-slate-300'
                        }`}
                      >
                        {calcMode === 'air' && <span className="w-2 h-2 rounded-full bg-[#0044cc]" />}
                      </span>
                      Air
                    </button>
                  </div>
                </div>

                <div>
                  <label htmlFor="calcWeight" className="block text-xs font-bold text-[#04214d] mb-2">
                    Total weight (kg)
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      id="calcWeight"
                      min="1"
                      max="100"
                      value={calcWeight}
                      onChange={(e) => setCalcWeight(Math.max(1, parseFloat(e.target.value) || 1))}
                      className="w-full px-4 py-2.5 pr-12 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0044cc] text-sm font-semibold text-[#04214d]"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400">kg</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-2">
                    Typical bag: 10kg (small) or 23kg (large, standard checked-bag size).
                  </p>
                </div>
              </div>

              <div className="lg:col-span-2 bg-[#04214d] text-white p-5 sm:p-6 flex flex-col justify-center">
                <p className="text-xs font-medium text-slate-300 mb-2">Estimated fare</p>
                <p className="font-['Poppins'] text-3xl font-bold text-white mb-3">{calcAmount}</p>
                <div className="w-10 h-[3px] bg-[#ffd60a] rounded-full mb-3" />
                <p className="text-xs text-slate-300 leading-snug">
                  {calcSlab
                    ? `Slab: up to ${calcSlab.max} kg · ${calcMode === 'air' ? 'Air' : 'Surface'}`
                    : 'Above 46 kg — call help desk'}
                </p>
              </div>

              <div className="lg:col-span-5 min-h-[200px]">
                <img
                  src="/Airport Terminal Panorama with Navy Suitcase.png"
                  alt="Luggage at airport gate"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ── ORDER FORM / REVIEW / SUCCESS ── */}
        <section className="py-16 sm:py-20 bg-white border-b border-slate-100" id="book">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="mb-10">
              <div className="w-8 h-[3px] bg-[#ffd60a] rounded-full mb-2" />
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0044cc] mb-2">RESERVE</p>
              <h2 className="font-['Poppins'] text-2xl sm:text-3xl font-bold text-[#04214d] mb-2">Order form</h2>
              <p className="text-slate-500 text-sm">
                Minimum 24-hour advance booking. For anything sooner, call the help desk instead of booking online.
              </p>
            </div>

            {prePaymentReview && !isSuccess ? (
              <div id="prePaymentBillingSummary" className="bill-printer-slot">
                <div className="bill-slot-bar" />
                <div className="bill-roll-wrapper">
                  <div className="bill-roll-paper bg-[#04214d] border-x border-t border-[#ffd60a] p-6 sm:p-9 text-white rounded-b-lg">
                    <div className="flex justify-between items-start flex-wrap gap-3 border-b border-white/15 pb-4 mb-6">
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#ffd60a]">Pre-Payment Billing Summary</p>
                        <h3 className="font-['Poppins'] text-xl sm:text-2xl font-bold text-white mt-1">
                          Review Your Order — {prePaymentReview.internalRef}
                        </h3>
                        <p className="text-slate-300 text-xs mt-1">
                          Summary sent to <strong className="text-white">{prePaymentReview.orderPayload.customer.email}</strong> &amp;{' '}
                          <strong className="text-white">parcelgoglobal@gmail.com</strong>
                        </p>
                      </div>
                      <span className="bg-[#ffd60a] text-[#04214d] font-bold text-xs px-3.5 py-1.5 rounded-full">
                        PAYMENT IN {prePayCountdown ?? 5}S
                      </span>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4 mb-5 text-sm">
                      <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#ffd60a] mb-1.5">Billed To</p>
                        <p className="font-bold text-white">{prePaymentReview.orderPayload.customer.full_name}</p>
                        <p className="text-slate-300 text-xs">{prePaymentReview.orderPayload.customer.email}</p>
                        <p className="text-slate-300 text-xs">{prePaymentReview.orderPayload.customer.contact_number}</p>
                      </div>
                      <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#ffd60a] mb-1.5">Order Reference</p>
                        <p className="text-xs text-slate-200"><strong className="text-white">Order ID:</strong> #{prePaymentReview.orderId}</p>
                        <p className="text-xs text-slate-200 mt-1"><strong className="text-white">Payment Status:</strong> Pending Payment</p>
                      </div>
                    </div>

                    <div className="bg-white/5 border border-white/10 rounded-xl p-4 mb-5 text-xs sm:text-sm space-y-1.5 text-slate-200">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#ffd60a] mb-1">Flight &amp; Delivery Details</p>
                      <p><strong className="text-white">Arrival Airport:</strong> {prePaymentReview.orderPayload.flight_details.arrival_airport}</p>
                      <p><strong className="text-white">Airline &amp; Flight:</strong> {prePaymentReview.orderPayload.flight_details.airline} · {prePaymentReview.orderPayload.flight_details.flight_number} ({prePaymentReview.orderPayload.flight_details.arrival_date} at {prePaymentReview.orderPayload.flight_details.expected_arrival_time})</p>
                      <p><strong className="text-white">Shipment:</strong> {prePaymentReview.orderPayload.shipment_details.mode === 'air_express' ? 'Air Express' : 'Surface'} · {prePaymentReview.orderPayload.shipment_details.weight_kg} kg · {prePaymentReview.orderPayload.shipment_details.pieces_count} piece(s)</p>
                      <p><strong className="text-white">Delivery:</strong> {prePaymentReview.orderPayload.delivery.recipient_name} ({prePaymentReview.orderPayload.delivery.recipient_phone}) — {prePaymentReview.orderPayload.delivery.address}, {prePaymentReview.orderPayload.delivery.pin_code}</p>
                    </div>

                    <div className="border border-white/15 rounded-xl p-4 mb-6 text-sm space-y-2">
                      <div className="flex justify-between text-slate-300">
                        <span>Base Fare ({prePaymentReview.orderPayload.shipment_details.mode === 'air_express' ? 'Air' : 'Surface'} · {prePaymentReview.orderPayload.shipment_details.weight_kg} kg)</span>
                        <span>₹{fmt(prePaymentReview.baseFare)}</span>
                      </div>
                      <div className="flex justify-between text-slate-300">
                        <span>GST (18%)</span>
                        <span>₹{fmt(prePaymentReview.gstAmount)}</span>
                      </div>
                      <div className="flex justify-between text-slate-300">
                        <span>Platform Fee (4%)</span>
                        <span>₹{fmt(prePaymentReview.platformFee)}</span>
                      </div>
                      <div className="flex justify-between pt-2 border-t border-white/15 text-[#ffd60a] font-bold text-base">
                        <span>Total Payable</span>
                        <span>₹{fmt(prePaymentReview.totalAmount)}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3 justify-between items-center">
                      <p className="font-mono text-xs text-[#ffd60a]">
                        Opening Razorpay checkout in {prePayCountdown ?? 5}s…
                      </p>
                      <div className="flex gap-3">
                        <button
                          type="button"
                          className="border border-white/30 text-slate-200 hover:text-white text-xs font-semibold px-4 py-2.5 rounded-lg"
                          onClick={() => {
                            setPrePaymentReview(null)
                            setPrePayCountdown(null)
                          }}
                        >
                          Edit Details
                        </button>
                        <button
                          type="button"
                          className="bg-[#ffd60a] hover:bg-[#f5cb00] text-[#04214d] font-bold text-xs px-5 py-2.5 rounded-lg"
                          onClick={() => launchRazorpayCheckout(prePaymentReview)}
                        >
                          Proceed to Pay Now
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="bill-perforated-edge" />
                </div>
              </div>
            ) : isSuccess ? (
              <div className="max-w-3xl mx-auto space-y-6">
                <div className="bg-[#04214d] border border-[#ffd60a] rounded-2xl p-8 text-center text-white">
                  <div className="text-5xl text-emerald-400 mb-3">✓</div>
                  <h3 className="font-['Poppins'] text-2xl font-bold text-[#ffd60a] mb-2">Payment Successful — Booking Confirmed</h3>
                  <p className="text-slate-300 text-sm">
                    Reference <strong className="text-white">{orderRef}</strong> · An email receipt has been sent to{' '}
                    <strong className="text-white">{confirmedOrder?.email || 'your email'}</strong> and{' '}
                    <strong className="text-white">parcelgoglobal@gmail.com</strong>.
                  </p>
                </div>

                {confirmedOrder && (
                  <div id="billingSummaryForm" className="bill-printer-slot">
                    <div className="bill-slot-bar" />
                    <div className="bill-roll-wrapper">
                      <div className="bill-roll-paper bg-[#04214d] border-x border-t border-white/15 p-6 sm:p-9 text-white">
                        <div className="flex justify-between items-start flex-wrap gap-3 border-b border-white/15 pb-4 mb-6">
                          <div>
                            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#ffd60a]">Billing &amp; Tax Receipt</p>
                            <h3 className="font-['Poppins'] text-xl sm:text-2xl font-bold text-white mt-1">Invoice Summary — {orderRef}</h3>
                            <p className="text-slate-300 text-xs mt-1">Paid on {confirmedOrder.paidAt}</p>
                          </div>
                          <span className="bg-emerald-500 text-[#04214d] font-bold text-xs px-3.5 py-1.5 rounded-full">
                            PAYMENT COMPLETED
                          </span>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4 mb-5 text-sm">
                          <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                            <p className="text-[11px] font-bold uppercase tracking-wider text-[#ffd60a] mb-1.5">Billed To</p>
                            <p className="font-bold text-white">{confirmedOrder.recipientName}</p>
                            <p className="text-slate-300 text-xs">{confirmedOrder.email}</p>
                            <p className="text-slate-300 text-xs">{confirmedOrder.phone}</p>
                          </div>
                          <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                            <p className="text-[11px] font-bold uppercase tracking-wider text-[#ffd60a] mb-1.5">Payment &amp; Order</p>
                            <p className="text-xs text-slate-200"><strong className="text-white">Order ID:</strong> #{confirmedOrder.orderId}</p>
                            <p className="text-xs text-slate-200 mt-1"><strong className="text-white">Payment ID:</strong> {confirmedOrder.paymentId}</p>
                            <p className="text-xs text-slate-200 mt-1"><strong className="text-white">Status:</strong> Paid (Verified)</p>
                          </div>
                        </div>

                        <div className="bg-white/5 border border-white/10 rounded-xl p-4 mb-5 text-xs sm:text-sm space-y-1.5 text-slate-200">
                          <p className="text-[11px] font-bold uppercase tracking-wider text-[#ffd60a] mb-1">Service &amp; Delivery Details</p>
                          <p><strong className="text-white">Arrival Airport:</strong> {confirmedOrder.airport}</p>
                          <p><strong className="text-white">Airline &amp; Flight:</strong> {confirmedOrder.airline} · {confirmedOrder.flightNo} ({confirmedOrder.pickupDate} at {confirmedOrder.pickupTime})</p>
                          <p><strong className="text-white">Shipment:</strong> {confirmedOrder.mode === 'air' ? 'Air Express' : 'Surface'} · {confirmedOrder.weightKg} kg · {confirmedOrder.pieces} piece(s)</p>
                          <p><strong className="text-white">Recipient &amp; Address:</strong> {confirmedOrder.recipientName} ({confirmedOrder.recipientPhone}) — {confirmedOrder.address}, {confirmedOrder.pincode}</p>
                        </div>

                        <div className="border border-white/15 rounded-xl p-4 mb-6 text-sm space-y-2">
                          <div className="flex justify-between text-slate-300">
                            <span>Base Fare ({confirmedOrder.mode === 'air' ? 'Air' : 'Surface'} · {confirmedOrder.weightKg} kg)</span>
                            <span>₹{fmt(confirmedOrder.baseFare)}</span>
                          </div>
                          <div className="flex justify-between text-slate-300">
                            <span>GST (18%)</span>
                            <span>₹{fmt(confirmedOrder.gstAmount)}</span>
                          </div>
                          <div className="flex justify-between text-slate-300">
                            <span>Platform Fee (4%)</span>
                            <span>₹{fmt(confirmedOrder.platformFee)}</span>
                          </div>
                          <div className="flex justify-between pt-2 border-t border-white/15 text-[#ffd60a] font-bold text-base">
                            <span>Total Paid</span>
                            <span>₹{fmt(confirmedOrder.totalAmount)}</span>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-3 justify-between items-center">
                          <span className="text-xs text-emerald-400">
                            ✓ Sent to {confirmedOrder.email} &amp; parcelgoglobal@gmail.com
                          </span>
                          <div className="flex gap-3">
                            <button
                              type="button"
                              className="border border-[#ffd60a] text-[#ffd60a] text-xs font-semibold px-4 py-2.5 rounded-lg"
                              onClick={() => window.print()}
                            >
                              Print / Save Receipt
                            </button>
                            <button
                              type="button"
                              className="bg-[#ffd60a] hover:bg-[#f5cb00] text-[#04214d] font-bold text-xs px-5 py-2.5 rounded-lg"
                              onClick={handleResetForm}
                            >
                              Book another shipment
                            </button>
                          </div>
                        </div>
                      </div>
                      <div className="bill-perforated-edge" />
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <form id="orderForm" onSubmit={handleSubmit} noValidate className="grid lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-8 space-y-6">
                  {/* Handoff details */}
                  <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 sm:p-8">
                    <h3 className="font-['Poppins'] font-bold text-lg text-[#04214d] mb-2">Handoff details</h3>
                    <div className="w-8 h-[3px] bg-[#ffd60a] rounded-full mb-6" />

                    <div className="grid sm:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label htmlFor="airport" className="block text-xs font-bold text-[#04214d] mb-1.5">
                          Arrival airport <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          id="airport"
                          list="airportList"
                          required
                          placeholder="Start typing your arrival airport"
                          value={airport}
                          onChange={(e) => setAirport(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0044cc] text-sm"
                        />
                        <datalist id="airportList">
                          {AIRPORTS.map((ap) => (
                            <option key={ap} value={ap} />
                          ))}
                        </datalist>
                        <p className="text-[11px] text-slate-400 mt-1">Any major airport in India — type to search, or enter yours if not listed.</p>
                      </div>
                      <div>
                        <label htmlFor="flightNo" className="block text-xs font-bold text-[#04214d] mb-1.5">
                          Incoming flight number <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          id="flightNo"
                          required
                          placeholder="e.g. EK 524"
                          value={flightNo}
                          onChange={(e) => setFlightNo(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0044cc] text-sm"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label htmlFor="airline" className="block text-xs font-bold text-[#04214d] mb-1.5">
                          Airline <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          id="airline"
                          required
                          placeholder="e.g. Emirates"
                          value={airline}
                          onChange={(e) => setAirline(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0044cc] text-sm"
                        />
                      </div>
                      <div>
                        <label htmlFor="pickupDate" className="block text-xs font-bold text-[#04214d] mb-1.5">
                          Arrival date <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="date"
                          id="pickupDate"
                          required
                          min={minDateString}
                          value={pickupDate}
                          onChange={(e) => setPickupDate(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0044cc] text-sm"
                        />
                        <p className="text-[11px] text-slate-400 mt-1">Must be at least 24 hours from now.</p>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="pickupTime" className="block text-xs font-bold text-[#04214d] mb-1.5">
                        Expected arrival time <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="time"
                        id="pickupTime"
                        required
                        value={pickupTime}
                        onChange={(e) => setPickupTime(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0044cc] text-sm"
                      />
                    </div>
                  </div>

                  {/* Shipment */}
                  <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 sm:p-8">
                    <h3 className="font-['Poppins'] font-bold text-lg text-[#04214d] mb-2">Shipment</h3>
                    <div className="w-8 h-[3px] bg-[#ffd60a] rounded-full mb-6" />

                    <div className="grid sm:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="block text-xs font-bold text-[#04214d] mb-1.5">Mode</label>
                        <div className="grid grid-cols-2 gap-2.5">
                          <button
                            type="button"
                            onClick={() => handleOrderModeChange('surface')}
                            className={`py-2.5 rounded-lg text-xs font-bold border transition-colors ${
                              ordMode === 'surface'
                                ? 'bg-[#0044cc] border-[#0044cc] text-white'
                                : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                            }`}
                          >
                            Surface
                          </button>
                          <button
                            type="button"
                            onClick={() => handleOrderModeChange('air')}
                            className={`py-2.5 rounded-lg text-xs font-bold border transition-colors ${
                              ordMode === 'air'
                                ? 'bg-[#0044cc] border-[#0044cc] text-white'
                                : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                            }`}
                          >
                            Air
                          </button>
                        </div>
                      </div>
                      <div>
                        <label htmlFor="ordWeight" className="block text-xs font-bold text-[#04214d] mb-1.5">
                          Total weight (kg)
                        </label>
                        <input
                          type="number"
                          id="ordWeight"
                          min="1"
                          max="100"
                          value={ordWeight}
                          onChange={(e) => setOrdWeight(Math.max(1, parseFloat(e.target.value) || 1))}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0044cc] text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="pieces" className="block text-xs font-bold text-[#04214d] mb-1.5">
                        Number of pieces
                      </label>
                      <input
                        type="number"
                        id="pieces"
                        min="1"
                        max="10"
                        value={pieces}
                        onChange={(e) => setPieces(Math.max(1, parseInt(e.target.value) || 1))}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0044cc] text-sm"
                      />
                    </div>
                  </div>

                  {/* Delivery */}
                  <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 sm:p-8">
                    <h3 className="font-['Poppins'] font-bold text-lg text-[#04214d] mb-2">Delivery — anywhere in India</h3>
                    <div className="w-8 h-[3px] bg-[#ffd60a] rounded-full mb-6" />

                    <div className="grid sm:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label htmlFor="toAddr" className="block text-xs font-bold text-[#04214d] mb-1.5">
                          Delivery address <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          id="toAddr"
                          required
                          placeholder="House / street / area / city"
                          value={toAddr}
                          onChange={(e) => setToAddr(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0044cc] text-sm"
                        />
                      </div>
                      <div>
                        <label htmlFor="toPin" className="block text-xs font-bold text-[#04214d] mb-1.5">
                          Pincode <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          id="toPin"
                          inputMode="numeric"
                          pattern="[0-9]{6}"
                          maxLength={6}
                          required
                          placeholder="505001"
                          value={toPin}
                          onChange={(e) => setToPin(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0044cc] text-sm"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="recipientName" className="block text-xs font-bold text-[#04214d] mb-1.5">
                          Recipient name <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          id="recipientName"
                          required
                          placeholder="Who the bag is going to"
                          value={recipientName}
                          onChange={(e) => setRecipientName(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0044cc] text-sm"
                        />
                      </div>
                      <div>
                        <label htmlFor="recipientPhone" className="block text-xs font-bold text-[#04214d] mb-1.5">
                          Recipient phone <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="tel"
                          id="recipientPhone"
                          required
                          placeholder="+91 98xxxxxxxx"
                          value={recipientPhone}
                          onChange={(e) => setRecipientPhone(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0044cc] text-sm"
                        />
                      </div>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-2">If the bag is for you, just enter your own name and number here.</p>
                  </div>

                  {/* Contact Details */}
                  <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 sm:p-8">
                    <h3 className="font-['Poppins'] font-bold text-lg text-[#04214d] mb-2">Your contact details</h3>
                    <div className="w-8 h-[3px] bg-[#ffd60a] rounded-full mb-6" />

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="email" className="block text-xs font-bold text-[#04214d] mb-1.5">
                          Email <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="email"
                          id="email"
                          required
                          placeholder="you@email.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0044cc] text-sm"
                        />
                      </div>
                      <div>
                        <label htmlFor="phone" className="block text-xs font-bold text-[#04214d] mb-1.5">
                          Phone <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          required
                          placeholder="+91 98xxxxxxxx"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0044cc] text-sm"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Sticky Order Summary Sidebar */}
                <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
                  <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
                    <div className="bg-[#04214d] text-white px-6 py-4 font-['Poppins'] font-bold text-sm">
                      {isCustomQuote
                        ? `${ordMode === 'air' ? 'Air' : 'Surface'} · over 46 kg`
                        : `${ordMode === 'air' ? 'Air' : 'Surface'} · up to ${ordSlab?.max} kg`}
                    </div>
                    <div className="p-6">
                      <div className="space-y-3 text-xs sm:text-sm border-b border-slate-100 pb-4 mb-4">
                        <div className="flex justify-between">
                          <span className="text-slate-500">Weight slab</span>
                          <span className="font-bold text-[#04214d]">
                            {isCustomQuote ? 'Custom quote required' : `Up to ${ordSlab?.max} kg`}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Mode</span>
                          <span className="font-bold text-[#04214d]">{ordMode === 'air' ? 'Air' : 'Surface'}</span>
                        </div>
                        {!isCustomQuote && (
                          <>
                            <div className="flex justify-between">
                              <span className="text-slate-500">Base fare</span>
                              <span className="font-bold text-[#04214d]">₹{fmt(ordBaseFare)}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-500">GST (18%)</span>
                              <span className="font-bold text-[#04214d]">₹{fmt(ordGst)}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-500">Platform fee (4%)</span>
                              <span className="font-bold text-[#04214d]">₹{fmt(ordPlatformFee)}</span>
                            </div>
                          </>
                        )}
                      </div>

                      <div className="flex items-baseline justify-between mb-5">
                        <span className="font-['Poppins'] font-bold text-sm text-[#04214d]">Total</span>
                        <span className="font-['Poppins'] font-bold text-2xl text-[#04214d]">{ordAmount}</span>
                      </div>

                      <button
                        type="submit"
                        id="payBtn"
                        className="w-full bg-[#ffd60a] hover:bg-[#f5cb00] text-[#04214d] font-bold text-sm py-3.5 rounded-lg transition-colors shadow-xs"
                      >
                        {isCustomQuote ? 'Call help desk for a quote' : 'Proceed to payment'}
                      </button>

                      {formStatus && (
                        <p className="text-xs font-semibold text-rose-600 mt-3 text-center">{formStatus}</p>
                      )}
                    </div>
                  </div>

                  <div className="bg-[#eff4fb] rounded-2xl border border-blue-100 p-5 text-xs text-slate-600 leading-relaxed">
                    <p className="font-bold text-[#04214d] mb-1">Shipment over 46kg, or arriving within 24 hours?</p>
                    <p>Call the ParcelGo help desk: +91 89763-23555</p>
                    <p>corporate@parcelgoglobal.com</p>
                  </div>
                </aside>
              </form>
            )}
          </div>
        </section>

        {/* ── MEMBERSHIP ── */}
        <section className="py-16 sm:py-20 bg-white border-b border-slate-100" id="membership">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0044cc] mb-2">MEMBERSHIP</p>
                <h2 className="font-['Poppins'] text-2xl sm:text-3xl font-bold text-[#04214d] mb-6">
                  Preferential rates for members
                </h2>

                <div className="grid sm:grid-cols-2 gap-4 mb-6">
                  <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
                    <h3 className="font-['Poppins'] font-bold text-base text-[#04214d] mb-2">Zenith</h3>
                    <div className="w-8 h-[3px] bg-[#ffd60a] rounded-full mb-3" />
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                      25% off every Carry no Baggage forwarding, for the life of your membership.
                    </p>
                  </div>
                  <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
                    <h3 className="font-['Poppins'] font-bold text-base text-[#04214d] mb-2">Sovereign</h3>
                    <div className="w-8 h-[3px] bg-[#ffd60a] rounded-full mb-3" />
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                      Priority handling and the best available member rate on every shipment.
                    </p>
                  </div>
                </div>

                <Link
                  href="/membership"
                  className="inline-flex items-center gap-2 bg-[#ffd60a] hover:bg-[#f5cb00] text-[#04214d] font-bold text-sm px-6 py-3 rounded-lg transition-colors shadow-xs"
                >
                  View membership plans <i className="fas fa-arrow-right text-xs" />
                </Link>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl overflow-hidden shadow-md border border-slate-100">
                  <img
                    src="/ParcelGo_Travel_Assure_8K.jpg.jpeg"
                    alt="ParcelGo Travel Assure member at airport lounge"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-64 sm:h-72 object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── COVERAGE & TRUST ── */}
        <section className="py-16 sm:py-20 bg-[#f8fafc]" id="cities">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-12">
              <div className="lg:col-span-7">
                <div className="w-8 h-[3px] bg-[#ffd60a] rounded-full mb-2" />
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0044cc] mb-2">COVERAGE</p>
                <h2 className="font-['Poppins'] text-2xl sm:text-3xl font-bold text-[#04214d] mb-6 leading-tight">
                  Pickup at any major airport. Delivery, anywhere in India.
                </h2>

                <div className="flex flex-wrap gap-2.5 mb-5">
                  {[
                    'DEL — Delhi',
                    'BOM — Mumbai',
                    'BLR — Bengaluru',
                    'HYD — Hyderabad',
                    'MAA — Chennai',
                    'CCU — Kolkata',
                    'COK — Kochi',
                    'TRV — Trivandrum',
                    'ATQ — Amritsar',
                    '+ more',
                  ].map(city => (
                    <span
                      key={city}
                      className="bg-white border border-slate-200 text-[#04214d] text-xs font-bold px-3.5 py-2 rounded-lg shadow-2xs"
                    >
                      {city}
                    </span>
                  ))}
                </div>

                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed max-w-xl">
                  We collect from arrivals at any major Indian airport — not limited to a fixed list. Delivery is available pan-India, and the bag doesn&apos;t need to stay in the same city it landed in.
                </p>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl overflow-hidden shadow-md border border-slate-100">
                  <img
                    src="/02_Customised_Express_Delivery_8K.jpg.jpeg"
                    alt="ParcelGo team collecting luggage at airport arrivals"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-64 sm:h-72 object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                {
                  icon: 'fas fa-users',
                  title: 'Our team',
                  desc: "Every handoff is staffed by ParcelGo's own team — never outsourced to a third party.",
                },
                {
                  icon: 'far fa-clock',
                  title: 'Booking window',
                  desc: "Online bookings require at least 24 hours' notice. For emergency movements, call the help desk directly.",
                },
                {
                  icon: 'fas fa-tag',
                  title: 'Pricing',
                  desc: 'Priced by total shipment weight, not per bag. Surface and air rates shown upfront, no hidden fees.',
                },
                {
                  icon: 'fas fa-map-marker-alt',
                  title: 'Scope',
                  desc: "We collect at the arrival hall entrance only — we don't enter check-in, security, or baggage claim.",
                },
              ].map(item => (
                <div key={item.title} className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs">
                  <h3 className="font-['Poppins'] font-bold text-sm text-[#04214d] mb-2.5 flex items-center gap-2">
                    <i className={`${item.icon} text-[#0044cc] text-xs`} />
                    <span>{item.title}</span>
                  </h3>
                  <p className="text-slate-600 text-xs leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ── FOOTER ── */}
      <footer className="bg-[#04214d] text-white py-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <img src="/logo.svg" alt="ParcelGo Global" className="h-9 w-auto brightness-0 invert" />
            <span className="text-[11px] font-bold tracking-[0.12em] uppercase text-slate-300 border-l border-white/15 pl-3">
              CARRY NO BAGGAGE.
            </span>
          </div>
          <p className="text-xs text-slate-300">
            Airport-to-anywhere-in-India baggage forwarding. A ParcelGo Global service. corporate@parcelgoglobal.com · +91 89763-23555
          </p>
        </div>
      </footer>

      {/* BACK TO TOP */}
      {backToTopVisible && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-24 right-6 z-40 w-11 h-11 rounded-full bg-[#04214d] hover:bg-[#0044cc] text-white shadow-lg flex items-center justify-center transition-colors"
        >
          <i className="fas fa-arrow-up text-sm" />
        </button>
      )}
    </div>
  )
}
