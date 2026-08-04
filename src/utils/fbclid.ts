/**
 * Captura fbclid, UTMs, _fbc y _fbp para atribución completa de Meta Ads.
 *
 * fbclid           → generado por Meta al hacer click en un anuncio (ej. ?fbclid=IwAR...)
 * fbc              → cookie estándar Meta: fb.1.{ts}.{fbclid}
 * fbp              → cookie de browser ID de Meta (generada por el Pixel)
 * utm_source       → ej. "facebook", "meta", "instagram"
 * utm_medium       → ej. "cpc", "paid_ad"
 * utm_campaign     → nombre de la campaña
 * utm_content      → ID o nombre del anuncio
 * utm_term         → conjunto de anuncios / adset
 * utm_id           → ID numérico de la campaña
 */

const STORAGE_KEY = 'os_fb'

export interface FbParams {
  fbclid: string
  fb_clid: string
  facebook_click_id: string
  fbc: string
  fbp: string
  utm_source: string
  utm_medium: string
  utm_campaign: string
  utm_content: string
  utm_term: string
  utm_id: string
}

function getCookie(name: string): string {
  if (typeof document === 'undefined') return ''
  const match = document.cookie.match(new RegExp('(?:^|;\\s*)' + name + '=([^;]*)'))
  return match ? decodeURIComponent(match[1]) : ''
}

function buildFbc(fbclid: string): string {
  return `fb.1.${Date.now()}.${fbclid}`
}

function parseUrlParams(): Map<string, string> {
  const map = new Map<string, string>()
  if (typeof window === 'undefined') return map

  const searchParams = new URLSearchParams(window.location.search)
  searchParams.forEach((val, key) => map.set(key, val))

  // Analizar hash por si la URL viene formateada como /#/?fbclid=...
  if (window.location.hash.includes('?')) {
    const hashQuery = window.location.hash.split('?')[1]
    const hashParams = new URLSearchParams(hashQuery)
    hashParams.forEach((val, key) => {
      if (!map.has(key)) map.set(key, val)
    })
  }

  return map
}

/**
 * Captura fbclid + UTMs de la URL y los persiste en localStorage y sessionStorage.
 */
export function captureFbParams(): void {
  if (typeof window === 'undefined') return

  const urlParams = parseUrlParams()
  const fbclidInUrl = urlParams.get('fbclid') ?? urlParams.get('fb_clid') ?? ''

  const existing = getStoredFbParams()

  // Si no hay fbclid en la URL actual, conservar los datos previos existentes
  const activeFbclid = fbclidInUrl || existing.fbclid

  const referrer = typeof document !== 'undefined' ? document.referrer.toLowerCase() : ''
  const isFromMeta =
    referrer.includes('facebook.com') ||
    referrer.includes('instagram.com') ||
    referrer.includes('fb.com')

  const fbcFromCookie = getCookie('_fbc')
  const fbpFromCookie = getCookie('_fbp')

  const fbcValue = fbclidInUrl
    ? buildFbc(fbclidInUrl)
    : existing.fbc || fbcFromCookie || (activeFbclid ? buildFbc(activeFbclid) : '')

  const fbpValue = fbpFromCookie || existing.fbp || ''

  const data: FbParams = {
    fbclid: activeFbclid,
    fb_clid: activeFbclid,
    facebook_click_id: activeFbclid,
    fbc: fbcValue,
    fbp: fbpValue,
    utm_source:
      urlParams.get('utm_source') ||
      existing.utm_source ||
      (activeFbclid ? 'facebook_ads' : isFromMeta ? 'facebook_organic' : ''),
    utm_medium:
      urlParams.get('utm_medium') ||
      existing.utm_medium ||
      (activeFbclid ? 'cpc' : isFromMeta ? 'social' : ''),
    utm_campaign: urlParams.get('utm_campaign') || existing.utm_campaign || '',
    utm_content: urlParams.get('utm_content') || existing.utm_content || '',
    utm_term: urlParams.get('utm_term') || existing.utm_term || '',
    utm_id: urlParams.get('utm_id') || existing.utm_id || '',
  }

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch {
    /* ignorar */
  }
}

/**
 * Retorna todos los parámetros de atribución almacenados para enviarlos al CRM.
 */
export function getStoredFbParams(): FbParams {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || sessionStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      const fbclid = parsed.fbclid || parsed.fb_clid || parsed.facebook_click_id || ''
      return {
        fbclid,
        fb_clid: fbclid,
        facebook_click_id: fbclid,
        fbc: parsed.fbc || (fbclid ? buildFbc(fbclid) : getCookie('_fbc')),
        fbp: parsed.fbp || getCookie('_fbp'),
        utm_source: parsed.utm_source || (fbclid ? 'facebook_ads' : ''),
        utm_medium: parsed.utm_medium || (fbclid ? 'cpc' : ''),
        utm_campaign: parsed.utm_campaign || '',
        utm_content: parsed.utm_content || '',
        utm_term: parsed.utm_term || '',
        utm_id: parsed.utm_id || '',
      }
    }
  } catch {
    /* ignorar */
  }

  const fbcFromCookie = getCookie('_fbc')
  const fbpFromCookie = getCookie('_fbp')
  return {
    fbclid: '',
    fb_clid: '',
    facebook_click_id: '',
    fbc: fbcFromCookie,
    fbp: fbpFromCookie,
    utm_source: '',
    utm_medium: '',
    utm_campaign: '',
    utm_content: '',
    utm_term: '',
    utm_id: '',
  }
}

// Ejecutar automáticamente la captura en cuanto se cargue el módulo en el cliente
if (typeof window !== 'undefined') {
  captureFbParams()
}
