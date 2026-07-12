import { PageContainer } from '../components/layout/PageContainer'
import { HeroSection } from '../components/home/HeroSection'
import { HowItWorksSection } from '../components/home/HowItWorksSection'
import { SampleProfileSection } from '../components/home/SampleProfileSection'
import { ResearchBlurbSection } from '../components/home/ResearchBlurbSection'
import { ExtensionCtaSection } from '../components/home/ExtensionCtaSection'

export function HomePage() {
  return (
    <PageContainer>
      <HeroSection />
      <HowItWorksSection />
      <SampleProfileSection />
      <ResearchBlurbSection />
      <ExtensionCtaSection />
    </PageContainer>
  )
}
