import { NextRequest, NextResponse } from 'next/server'

const TARGET_BASE = process.env.NB_API_BASE_URL || 'https://nbapi.parcelgoglobal.com'

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  try {
    const { path } = await context.params
    const subPath = path.join('/')
    const targetUrl = `${TARGET_BASE}/api/v1/nobag/${subPath}`
    const body = await req.text()

    const upstream = await fetch(targetUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
    })

    const text = await upstream.text()
    return new NextResponse(text, {
      status: upstream.status,
      headers: {
        'Content-Type': upstream.headers.get('content-type') || 'application/json',
      },
    })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Upstream request failed'
    return NextResponse.json({ detail: message }, { status: 502 })
  }
}

