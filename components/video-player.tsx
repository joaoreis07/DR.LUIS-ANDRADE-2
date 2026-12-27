'use client'

import type { Video } from '@/lib/site-data'

export function VideoPlayer({ video, forceMuted }: { video: Video; forceMuted: boolean }) {
  const muted = forceMuted || video.muted === true

  return (
    <video
      controls
      playsInline
      preload="none"
      muted={muted}
      onVolumeChange={(event) => {
        if (forceMuted && !event.currentTarget.muted) event.currentTarget.muted = true
      }}
      controlsList={forceMuted ? 'nodownload noplaybackrate novolume' : 'nodownload'}
      poster={video.poster}
      className="aspect-[9/16] w-full bg-card object-cover"
    >
      <source src={video.src} />
    </video>
  )
}
