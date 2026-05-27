// ── Home Page ─────────────────────────────────────────────────
// Assembles every section top-to-bottom, matching the design.
// Each section is a separate component for maintainability.

import Header        from '@/components/layout/Header'
import HeroBanner    from '@/components/sections/HeroBanner'
import QuickLinks    from '@/components/sections/QuickLinks'
import ModelShowroom from '@/components/sections/ModelShowroom'
import AboutSection  from '@/components/sections/AboutSection'
import NewsEvents    from '@/components/sections/NewsEvents'
import Footer        from '@/components/layout/Footer'

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroBanner />
        <QuickLinks />
        <ModelShowroom />
        <AboutSection />
        <NewsEvents />
      </main>
      <Footer />
    </>
  )
}
