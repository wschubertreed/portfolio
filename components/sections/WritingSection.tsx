'use client'

import { urlFor } from '@/sanity/lib/image'
import Image from 'next/image'

interface WritingItem {
  _id: string
  title: string
  externalUrl: string
  publication?: string
  excerpt?: string
  coverImage?: any
  publishDate?: string
  order?: number
}

interface WritingSectionProps {
  writing: WritingItem[]
}

export function WritingSection({ writing }: WritingSectionProps) {
  return (
    <section id="writing" className="min-h-screen py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-[clamp(40px,8vw,80px)] font-extrabold leading-none tracking-tight text-black mb-12">
          Writing
        </h2>

        <div className="space-y-16">
          {writing.map((item) => (
            <a
              key={item._id}
              href={item.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
            >
              {/* Image on the left */}
              {item.coverImage && (
                <div className="relative w-full overflow-hidden rounded-xl border-2 border-black">
                  <Image
                    src={urlFor(item.coverImage).width(800).url()}
                    alt={item.title}
                    width={800}
                    height={1200}
                    className="w-full h-auto"
                  />
                </div>
              )}

              {/* Text on the right */}
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-bold font-mono uppercase text-black text-2xl leading-tight group-hover:opacity-70 transition-opacity">
                    {item.title}
                  </h3>
                  {item.publishDate && (
                    <span className="font-mono text-sm text-black opacity-60 whitespace-nowrap">
                      {item.publishDate.slice(0, 4)}
                    </span>
                  )}
                </div>
                {item.publication && (
                  <p className="font-mono text-sm text-black opacity-60">
                    {item.publication}
                  </p>
                )}
                {item.excerpt && (
                  <p className="font-mono text-base text-black opacity-80 whitespace-pre-wrap">
                    {item.excerpt}
                  </p>
                )}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
