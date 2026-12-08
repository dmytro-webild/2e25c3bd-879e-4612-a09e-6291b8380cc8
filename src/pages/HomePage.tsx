import HeroDrift from "@/components/sections/hero/HeroDrift";
import AboutParticleShape from "@/components/sections/about/AboutParticleShape";
import ServicesTiltCards from "@/components/sections/features/ServicesTiltCards";
import StatementStarPassage from "@/components/sections/statement/StatementStarPassage";
import PricingGlassTiers from "@/components/sections/pricing/PricingGlassTiers";
import ProcessFillSteps from "@/components/sections/features/ProcessFillSteps";
import TestimonialPaperCarousel from "@/components/sections/testimonial/TestimonialPaperCarousel";
import FaqPaperAccordion from "@/components/sections/faq/FaqPaperAccordion";
import ContactInlineField from "@/components/sections/contact/ContactInlineField";
import ParticleDriftStage from "@/components/kit/ParticleDriftStage";
import LoaderParticleCount from "@/components/loaders/LoaderParticleCount";

export default function HomePage() {
  return (
    <>
      <ParticleDriftStage
        variant="drift"
      />

      <LoaderParticleCount
        brand="Avelino Digital"
        label="Elevating your digital presence"
        introDelay={1.4}
      />

      <div id="home" data-webild-section="HeroDrift" data-webild-section-id="HeroDrift-1" data-section="home">
        <HeroDrift
          title="Built to Elevate Your Business"
          description="Professional custom websites starting at $495. High performance, zero recurring agency fees, and fast launch."
          tags={[
            "Custom Design",
            "One-Time Fee",
            "Fast Delivery"
          ]}
          primaryButton={{
            text: "Get Free Demo",
            href: "/free-demo"
          }}
          introDelay={1.4}
        />
      </div>

      <div id="model" data-webild-section="AboutParticleShape" data-webild-section-id="AboutParticleShape-1" data-section="model">
        <AboutParticleShape
          title="Expand your custom site"
          description="Tailor your project with optional add-ons including logo design, booking tools, and e-commerce features."
          note="One-time pricing with zero hidden fees."
          hint="Move across shape"
          touchHint="Drag across shape"
          primaryButton={{
            text: "View Pricing",
            href: "#pricing"
          }}
        />
      </div>

      <div id="services" data-webild-section="ServicesTiltCards" data-webild-section-id="ServicesTiltCards-1" data-section="services">
        <ServicesTiltCards
          tag="Our expertise"
          title="Built for speed and clear results"
          items={[
            {
              title: "Custom design",
              description: "Distinct typography and dark aesthetics tailored strictly to your business identity.",
              imageSrc: "https://img.b2bpic.net/free-photo/modern-laptop-with-blank-white-screen-isolated-black-background-close-up_169016-62684.jpg",
              imageAlt: "Modern laptop with blank white screen isolated on black background Close up",
              href: "#pricing"
            },
            {
              title: "Mobile optimization",
              description: "Responsive layout and smooth motion performance across every screen size.",
              imageSrc: "https://img.b2bpic.net/free-photo/representations-user-experience-interface-design_23-2150104509.jpg",
              imageAlt: "Representations of user experience and interface design",
              href: "#pricing"
            },
            {
              title: "Performance & SEO",
              description: "Fast loading times and basic search optimization to attract local clients.",
              imageSrc: "https://img.b2bpic.net/free-photo/multicultural-team-women-leaders-hold-online-conference-call_482257-123708.jpg",
              imageAlt: "Multicultural team of women leaders hold an online conference call",
              href: "#pricing"
            }
          ]}
          linkText="Learn more"
        />
      </div>

      <div id="stars" data-webild-section="StatementStarPassage" data-webild-section-id="StatementStarPassage-1" data-section="stars">
        <StatementStarPassage
          label="High-impact design"
          title="We turn small business sites into premium digital platforms."
        />
      </div>

      <div id="pricing" data-webild-section="PricingGlassTiers" data-webild-section-id="PricingGlassTiers-1" data-section="pricing">
        <PricingGlassTiers
          tag="One-Time Rates"
          title="Clear tiers, no recurring agency fees"
          items={[
            {
              title: "Starter",
              price: "$495",
              period: "one-time",
              description: "Perfect for small businesses.",
              features: [
                "1–2 website pages",
                "Custom website design",
                "Mobile optimization",
                "Contact form & social links",
                "1 revision"
              ],
              button: {
                text: "Book Starter",
                href: "/book-appointment?package=starter"
              }
            },
            {
              title: "Professional",
              price: "$995",
              period: "one-time",
              description: "Perfect for growing businesses.",
              features: [
                "Up to 5 custom pages",
                "Custom design with animations",
                "Online appointment booking",
                "Basic Google SEO setup",
                "3 revisions"
              ],
              button: {
                text: "Book Professional",
                href: "/book-appointment?package=professional"
              }
            },
            {
              title: "Premium",
              price: "$1,995",
              period: "one-time",
              description: "Perfect for a luxury online presence.",
              features: [
                "Up to 10 luxury pages",
                "Advanced animations & SEO",
                "English & Spanish options",
                "5 revisions",
                "30 days post-launch support"
              ],
              button: {
                text: "Book Premium",
                href: "/book-appointment?package=premium"
              }
            }
          ]}
        />
      </div>

      <div id="process" data-webild-section="ProcessFillSteps" data-webild-section-id="ProcessFillSteps-1" data-section="process">
        <ProcessFillSteps
          tag="The Process"
          title="Four steps to launch"
          items={[
            {
              title: "Request Demo",
              description: "Submit your project details to receive a custom website preview with zero obligation or upfront payment."
            },
            {
              title: "Preview Website",
              description: "Review a personalized custom layout tailored to your business, featuring real content instead of generic placeholders."
            },
            {
              title: "Choose Package",
              description: "Select your preferred tier, Starter, Pro, or Premium, and add any optional custom integrations for your build."
            },
            {
              title: "Approve & Launch",
              description: "Give final approval to launch your custom site with full code ownership transferred directly to you."
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPaperCarousel" data-webild-section-id="TestimonialPaperCarousel-1" data-section="testimonial">
        <TestimonialPaperCarousel
          tag="Client Feedback"
          title="Built for real businesses"
          items={[
            {
              quote: "Avelino Digital delivered a custom site in record time. The design quality is exceptional.",
              name: "Molly Graham",
              role: "Boutique Owner",
              imageSrc: "https://img.b2bpic.net/free-photo/businesswoman-city_1157-16548.jpg",
              imageAlt: "businesswoman in a city"
            },
            {
              quote: "The free demo made the decision easy. Fast loading speeds and impressive motion work.",
              name: "Kevin Hayes",
              role: "Consultant",
              imageSrc: "https://img.b2bpic.net/free-photo/young-handsome-businessman-black-shirt-black-suit_158595-4787.jpg",
              imageAlt: "Young handsome businessman in black shirt and black suit"
            },
            {
              quote: "No monthly agency fees, clear communication, and exact pricing as listed upfront.",
              name: "Leah Murphy",
              role: "Local Business Owner",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-woman-her-office_329181-13376.jpg",
              imageAlt: "Beautiful woman in her office"
            },
            {
              quote: "Our new website looks like it cost $10,000. Worth every penny for our agency.",
              name: "Liam Shaw",
              role: "Studio Founder",
              imageSrc: "https://img.b2bpic.net/free-photo/guy-blue-high-neck-sweater-say-everything-alright-showing-okay-acceptance-agree-gesture-smiling-nod-approval_176420-41983.jpg",
              imageAlt: "guy in blue high neck sweater, say everything alright, showing okay, acceptance or agree gesture, smiling nod in approval"
            },
            {
              quote: "Clean, reliable process from start to finish. High performance and seamless launch.",
              name: "Holly Walsh",
              role: "Service Provider",
              imageSrc: "https://img.b2bpic.net/free-photo/young-smart-light-haired-girl-with-bob-hairstyle-casual-clothes-sitting-chair-modern-library-reading-favourite-book-relaxing-after-long-day-study_176420-8324.jpg",
              imageAlt: "Young smart light-haired girl with bob hairstyle in casual clothes sitting on chair in modern library, reading favourite book, relaxing after long day on study"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqPaperAccordion" data-webild-section-id="FaqPaperAccordion-1" data-section="faq">
        <FaqPaperAccordion
          title="Before you get started"
          items={[
            {
              title: "What is the payment structure?",
              description: "We require 50% upfront and 50% upon completion. Starter payments are $247.50 each, Professional $497.50 each, and Premium $997.50 each. Free demos require zero deposit."
            },
            {
              title: "Do I own my completed website?",
              description: "Yes. Upon final payment, you hold 100% full ownership of your custom website design, assets, and content without long-term agency lock-in."
            },
            {
              title: "Are there any recurring agency fees?",
              description: "No. We only charge one-time development fees. Hosting, domains, and external third-party subscriptions are managed and paid separately by you."
            },
            {
              title: "What if I need future updates?",
              description: "Future content updates or technical changes beyond initial revisions are available at a transparent rate of $75 per hour whenever you need them."
            },
            {
              title: "How does the free demo work?",
              description: "Request a personalized website preview for your business with no payment, obligation, or commitment. See your design in action before paying."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactInlineField" data-webild-section-id="ContactInlineField-1" data-section="contact">
        <ContactInlineField
          title="Contact Us & Request Your Free Demo"
          subtitle="Have questions or want a custom preview? Call, email, or request your free demo below."
          namePlaceholder="Your name"
          emailPlaceholder="Your email"
          buttonText="Request demo"
          phone="(305) 434-2127"
          email="avelinodigitalcompany@gmail.com"
          successText="Thank you! We will send your free custom website demo shortly."
          errorText="Please enter a valid email address to request your free demo."
          sendingText="Sending..."
          sendErrorText="Something went wrong. Please try again or call (305) 434-2127."
        />
      </div>
    </>
  );
}
