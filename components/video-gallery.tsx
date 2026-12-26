import type { Video } from '@/lib/site-data'
import { Reveal } from '@/components/reveal'

export function VideoGallery({ videos }: { videos: Video[] }) {
  if (videos.length === 0) return null
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {videos.map((video, i) => (
        <Reveal as="li" key={video.id} delay={i * 90} className="flex flex-col gap-3">
          <div className="overflow-hidden border border-border bg-card p-2">
            <video
              controls
              playsInline
              preload="none"
              poster={video.poster}
              className="aspect-[9/16] w-full bg-card object-cover"
            >
              <source src={video.src} />
            </video>
          </div>
          <p className="font-serif text-xl">{video.title}</p>
        </Reveal>
      ))}
    </ul>
  )
}
