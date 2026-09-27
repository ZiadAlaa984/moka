import { Hero14Example } from "@/components/flx/blocks/hero/hero-14/hero-14-example"
import BlogSection from "@/components/sections/blog-section"
import DessertsMenu from "@/components/sections/DessertsMenu"
import StoryCarousel from "@/components/sections/story-carousel"
import VisitSection from "@/components/sections/visitSection"
import Testimonials01 from "@/components/testimonials-01"
import { FAQSection } from "@/components/uitripled/faq-section-shadcnui"
import { FadeIn } from "@/components/fade-in";
import Navbar01 from "./navbar-01/page"
import FooterPage from "./footer-01/page"

// Add or remove sections here — each "key" must match an entry under
// messages/{locale}.json -> menuSections.{key}
const MENU_SECTIONS = [
  { key: "starters", imagePosition: "left" },
  { key: "mains", imagePosition: "right" },
  { key: "sides", imagePosition: "left" },
  { key: "desserts", imagePosition: "right" },
  { key: "drinks", imagePosition: "left" },
] as const

export default function Page() {
  return (
    <>
    
            <Navbar01 />

      <Hero14Example />

      {MENU_SECTIONS.map((section, index) => (
        <FadeIn key={section.key} delay={index * 0.05}>
          <DessertsMenu sectionKey={section.key} imagePosition={section.imagePosition} />
        </FadeIn>
      ))}

      <FadeIn>
        <StoryCarousel />
      </FadeIn>

      <FadeIn>
        <Testimonials01 />
      </FadeIn>

      <FadeIn>
        <BlogSection />
      </FadeIn>

      <FadeIn>
        <FAQSection />
      </FadeIn>

      <FadeIn>
        <VisitSection />
      </FadeIn>
                              <FooterPage />

    </>
  )
}