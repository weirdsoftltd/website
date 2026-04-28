import { Ratelimit } from "@upstash/ratelimit"
import { Redis } from "@upstash/redis"
import { env } from "@/env"

const redis = new Redis({
  url: env.UPSTASH_REDIS_REST_URL,
  token: env.UPSTASH_REDIS_REST_TOKEN,
})

const hourly = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(2, "1 h"),
  analytics: true,
  prefix: "contact:hourly",
})

const daily = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(3, "1 d"),
  analytics: true,
  prefix: "contact:daily",
})

const weekly = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(5, "7 d"),
  analytics: true,
  prefix: "contact:weekly",
})

type RateLimitResult = {
  allowed: boolean
  remaining: number
  resetAt: number
}

export async function rateLimit(identifier: string): Promise<RateLimitResult> {
  const [hour, day, week] = await Promise.all([
    hourly.limit(identifier),
    daily.limit(identifier),
    weekly.limit(identifier),
  ])

  if (!hour.success) {
    return { allowed: false, remaining: 0, resetAt: hour.reset }
  }
  if (!day.success) {
    return { allowed: false, remaining: 0, resetAt: day.reset }
  }
  if (!week.success) {
    return { allowed: false, remaining: 0, resetAt: week.reset }
  }

  return { allowed: true, remaining: day.remaining, resetAt: day.reset }
}
