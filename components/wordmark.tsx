import Image from 'next/image'

import { cn } from '@/lib/utils'

/*
  /devizion-logo.png is 1024×1024.
  Artwork lives in a 566×101 band (measured by pixel bbox).
  We clip the white padding using a CSS viewport span.
*/
const SRC    = 1024
const ART    = { x: 219, y: 426, w: 586, h: 121 }
const H      = 36
const SCALE  = H / ART.h
const W      = Math.round(ART.w * SCALE)
const RENDER = Math.round(SRC * SCALE)
const OX     = Math.round(-ART.x * SCALE)
const OY     = Math.round(-ART.y * SCALE)

export function Wordmark({
  className,
  priority = false,
}: {
  className?: string
  priority?: boolean
}) {
  return (
    <span
      className={cn('relative inline-block overflow-hidden', className)}
      style={{ width: W, height: H }}
    >
      <Image
        src="/devizion-logo.png"
        alt="Devizion"
        width={SRC}
        height={SRC}
        priority={priority}
        sizes={`${W}px`}
        className="absolute max-w-none"
        style={{ width: RENDER, height: RENDER, left: OX, top: OY }}
      />
    </span>
  )
}
