import AboutSection from '@/components/sections/AboutSection'
import AiAutomationSection from '@/components/sections/AiAutomationSection'
import CapabilityStrip from '@/components/sections/CapabilityStrip'
import ContactSection from '@/components/sections/ContactSection'
import EngagementSection from '@/components/sections/EngagementSection'
import Hero from '@/components/sections/Hero'
import ProcessSection from '@/components/sections/ProcessSection'
import ServicesSection from '@/components/sections/ServicesSection'
import TechnologySection from '@/components/sections/TechnologySection'
import WorkSection from '@/components/sections/WorkSection'
import WhySection from '@/components/sections/WhySection'

export default function HomePage() {
  return (
    <>
      <Hero />
      <CapabilityStrip />
      <AboutSection />
      <ServicesSection />
      <WorkSection />
      <WhySection />
      <ProcessSection />
      <AiAutomationSection />
      <TechnologySection />
      <EngagementSection />
      <ContactSection />
    </>
  )
}
