function hash(str: string): string {
  let h = 0
  for (let i = 0; i < str.length; i++) {
    h = ((h << 5) - h) + str.charCodeAt(i)
    h |= 0
  }
  return `fp-${Math.abs(h)}`
}

export function getClientId(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for")
  if (forwarded) {
    const ip = forwarded.split(",")[0]?.trim()
    if (ip) return ip
  }

  const realIp = req.headers.get("x-real-ip")
  if (realIp) return realIp

  const cfIp = req.headers.get("cf-connecting-ip")
  if (cfIp) return cfIp

  const clientIp = req.headers.get("x-client-ip")
  if (clientIp) return clientIp

  // No IP available — fingerprint via headers
  const ua = req.headers.get("user-agent") || ""
  const lang = req.headers.get("accept-language") || ""
  return hash(`${ua}:${lang}`)
}
