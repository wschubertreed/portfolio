import { Navigation } from '@/components/Navigation'
import { HeroSection } from '@/components/sections/HeroSection'
import { MusicSection } from '@/components/sections/MusicSection'
import { MammothSection } from '@/components/sections/MammothSection'
import { VideoSection } from '@/components/sections/VideoSection'
import { WritingSection } from '@/components/sections/WritingSection'
import { Footer } from '@/components/sections/Footer'
import { client } from '@/sanity/lib/client'
import {
  albumsQuery,
  filmScoresQuery,
  videoProjectsQuery,
  siteSettingsQuery,
  mammothQuery,
  writingQuery,
} from '@/sanity/lib/queries'

// Static generation with on-demand revalidation via Sanity webhook.
// The route segment config must be a literal, so it's pinned to the prod
// behavior (cache indefinitely until the webhook triggers revalidation).
// In dev, the per-fetch options below revalidate every 10s for quick iteration.
export const revalidate = false

// Route-segment `revalidate` can't be branched on env, but individual fetches can.
const fetchOptions =
  process.env.NODE_ENV === 'development' ? { next: { revalidate: 10 } } : undefined

async function getData() {
  const [albums, filmScores, videoProjects, siteSettings, mammoth, writing] = await Promise.all([
    client.fetch(albumsQuery, {}, fetchOptions),
    client.fetch(filmScoresQuery, {}, fetchOptions),
    client.fetch(videoProjectsQuery, {}, fetchOptions),
    client.fetch(siteSettingsQuery, {}, fetchOptions),
    client.fetch(mammothQuery, {}, fetchOptions),
    client.fetch(writingQuery, {}, fetchOptions),
  ])

  return {
    albums: albums || [],
    filmScores: filmScores || [],
    videoProjects: videoProjects || [],
    siteSettings: siteSettings || {},
    mammoth: mammoth || null,
    writing: writing || [],
  }
}

export default async function Home() {
  const { albums, filmScores, videoProjects, siteSettings, mammoth, writing } = await getData()

  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection
        artistName={siteSettings.artistName}
        bio={siteSettings.bio}
      />
      {/* Music section with Wiley Beckett and Film Scoring */}
      {(albums.length > 0 || filmScores.length > 0) && (
        <MusicSection albums={albums} filmScores={filmScores} />
      )}
      {/* Video section */}
      {videoProjects.length > 0 && <VideoSection videoProjects={videoProjects} />}
      {/* Writing section */}
      {writing.length > 0 && <WritingSection writing={writing} />}
      {/* Mammoth section */}
      <MammothSection mammoth={mammoth} />
      <Footer
        email={siteSettings.email}
        socialLinks={siteSettings.socialLinks}
      />
    </main>
  )
}
