import Navbar from '../components/Navbar.jsx'
import Hero from '../components/Hero.jsx'
import ContentSection from '../components/ContentSection.jsx'
import TopicsGrid from '../components/TopicsGrid.jsx'
import Footer from '../components/Footer.jsx'

import WhoGrid from '../components/WhoGrid.jsx'
import ScrollToTop from '../components/ScrollToTop.jsx'
import WhyAttend from '../components/WhyAttend.jsx'
import EventOverview from '../components/EventOverview.jsx'
import SponsorsCarousel from '../components/SponsorsCarousel.jsx'

import { overview, who, topics } from '../data/eventData.js'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">

        <Hero />

        <ContentSection title="What to Expect?">
          <EventOverview overview={overview} />
        </ContentSection>

        <ContentSection title="Who Will You Meet?">
          <WhoGrid items={who} />
        </ContentSection>

        <TopicsGrid topics={topics} />

        <WhyAttend />

        <SponsorsCarousel
          items={[
            '/logo.png',
            '/logo.png',
            '/logo.png',
            '/logo.png',
            '/logo.png',
          ]}
        />
      </main>

      <Footer />
      <ScrollToTop />
    </div>
  )
}
