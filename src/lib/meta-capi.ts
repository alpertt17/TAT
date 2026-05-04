import crypto from 'crypto'

function sha256(value: string): string {
  return crypto.createHash('sha256').update(value.trim().toLowerCase()).digest('hex')
}

export interface CAPIEventPayload {
  name: string
  phone: string
  sourceUrl: string
}

export async function sendMetaCAPIEvent(payload: CAPIEventPayload): Promise<void> {
  const pixelId = process.env.META_PIXEL_ID
  const token = process.env.META_CAPI_TOKEN

  if (!pixelId || !token) return

  const eventTime = Math.floor(Date.now() / 1000)

  const body = {
    data: [
      {
        event_name: 'Lead',
        event_time: eventTime,
        action_source: 'website',
        event_source_url: payload.sourceUrl,
        user_data: {
          ph: [sha256(payload.phone)],
          fn: [sha256(payload.name.split(' ')[0])],
          ln: [sha256(payload.name.split(' ').slice(1).join(' ') || '')],
        },
      },
    ],
  }

  await fetch(
    `https://graph.facebook.com/v19.0/${pixelId}/events?access_token=${token}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    }
  )
}
