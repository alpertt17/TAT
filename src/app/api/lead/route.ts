import { NextRequest, NextResponse } from 'next/server'
import twilio from 'twilio'
import { createAdminClient } from '@/lib/supabase'
import { sendMetaCAPIEvent } from '@/lib/meta-capi'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, clinic, phone, service, message } = body

    if (!name || !clinic || !phone || !service) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // 1. Insert lead into Supabase
    const supabase = createAdminClient()
    const { error: dbError } = await supabase.from('leads').insert({
      name,
      clinic,
      phone,
      service,
      message: message ?? null,
      created_at: new Date().toISOString(),
    })

    if (dbError) {
      console.error('Supabase insert error:', dbError)
      return NextResponse.json({ error: 'Database error' }, { status: 500 })
    }

    // 2. Send WhatsApp notification via Twilio (non-blocking — log errors only)
    try {
      const client = twilio(process.env.TWILIO_SID, process.env.TWILIO_TOKEN)
      await client.messages.create({
        from: 'whatsapp:+14155238886', // Twilio sandbox number — replace with approved sender
        to: `whatsapp:${process.env.OWNER_WHATSAPP}`,
        body: [
          `🔔 New Lead — TAT.digital`,
          `Name: ${name}`,
          `Clinic: ${clinic}`,
          `Phone: ${phone}`,
          `Service: ${service}`,
          message ? `Message: ${message}` : '',
        ]
          .filter(Boolean)
          .join('\n'),
      })
    } catch (twilioErr) {
      console.error('Twilio error (non-fatal):', twilioErr)
    }

    // 3. Fire Meta CAPI Lead event (non-blocking)
    const siteUrl = process.env.SITE_URL ?? req.headers.get('origin') ?? 'https://tat.digital'
    sendMetaCAPIEvent({ name, phone, sourceUrl: siteUrl }).catch((err) =>
      console.error('Meta CAPI error (non-fatal):', err)
    )

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('Lead API error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
