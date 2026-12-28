'use client'

import type { Video } from '@/lib/site-data'

export function VideoPlayer({ video, forceMuted }: { video: Video; forceMuted: boolean }) {
  const muted = video.muted ?? forceMuted

  return (
    <video
      controls
      playsInline
      preload={video.poster ? 'none' : 'metadata'}
      muted={muted}
      onVolumeChange={(event) => {
        if (muted && !event.currentTarget.muted) event.currentTarget.muted = true
      }}
      onLoadedMetadata={(event) => {
        const player = event.currentTarget
        if (!video.poster && player.duration > 0) player.currentTime = Math.min(0.1, player.duration / 2)
      }}
      controlsList={muted ? 'nodownload noplaybackrate novolume' : 'nodownload'}
      poster={video.poster || undefined}
      className="aspect-[9/16] w-full bg-card object-cover"
    >
      <source src={video.src} />
    </video>
  )
}
