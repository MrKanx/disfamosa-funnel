import { getStoredFbParams } from './fbclid'

const GHL_WEBHOOK =
  import.meta.env.VITE_WEBHOOK_REGISTRO ??
  'https://services.leadconnectorhq.com/hooks/4XqSfm1KK7VoNl7vvnml/webhook-trigger/aYewbjwRqsC0Bnzm4s3Z'

const PENDING_LEADS_KEY = 'os_pending_leads'

export function generateEventId(prefix = 'evt'): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2)}`
}

export function enqueuePendingLead(url: string, payload: Record<string, any>): void {
  if (typeof window === 'undefined') return
  try {
    const raw = localStorage.getItem(PENDING_LEADS_KEY)
    const list: Array<{ url: string; payload: Record<string, any>; timestamp: number }> = raw
      ? JSON.parse(raw)
      : []
    list.push({ url, payload, timestamp: Date.now() })
    localStorage.setItem(PENDING_LEADS_KEY, JSON.stringify(list.slice(-10)))
  } catch {
    /* ignorar */
  }
}

export async function processPendingLeads(): Promise<void> {
  if (typeof window === 'undefined') return
  try {
    const raw = localStorage.getItem(PENDING_LEADS_KEY)
    if (!raw) return
    const list: Array<{ url: string; payload: Record<string, any>; timestamp: number }> =
      JSON.parse(raw)
    if (!list.length) return

    const remaining: typeof list = []
    for (const item of list) {
      try {
        const res = await fetch(item.url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(item.payload),
          keepalive: true,
        })
        if (!res.ok) {
          remaining.push(item)
        }
      } catch {
        remaining.push(item)
      }
    }

    if (remaining.length) {
      localStorage.setItem(PENDING_LEADS_KEY, JSON.stringify(remaining))
    } else {
      localStorage.removeItem(PENDING_LEADS_KEY)
    }
  } catch {
    /* ignorar */
  }
}

export async function sendLeadWebhook(
  url: string,
  payload: Record<string, any>,
): Promise<boolean> {
  const finalPayload = {
    ...getStoredFbParams(),
    ...payload,
  }

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(finalPayload),
      keepalive: true,
    })

    if (!res.ok) {
      enqueuePendingLead(url, finalPayload)
      return false
    }
    return true
  } catch {
    enqueuePendingLead(url, finalPayload)
    return false
  }
}

export async function trackStage(
  etapa: string,
  data: Record<string, string> & { event_id?: string },
) {
  const event_id = data.event_id ?? generateEventId('view')
  await sendLeadWebhook(GHL_WEBHOOK, {
    etapa,
    event_id,
    ...data,
  })
}

// Procesar leads pendientes al iniciar
if (typeof window !== 'undefined') {
  setTimeout(() => processPendingLeads(), 2000)
}
