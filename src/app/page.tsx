"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardTwentySeven from '@/components/sections/feature/FeatureCardTwentySeven';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import MediaAbout from '@/components/sections/about/MediaAbout';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import PricingCardNine from '@/components/sections/pricing/PricingCardNine';
import { Bell, MapPin, ShieldCheck, Smartphone, Waves } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="mediumSmall"
        sizing="large"
        background="none"
        cardStyle="soft-shadow"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="layered"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Hero",
          id: "#hero",
        },
        {
          name: "Features",
          id: "#features",
        },
        {
          name: "Amenities",
          id: "#amenities",
        },
        {
          name: "FAQ",
          id: "#faq",
        },
      ]}
      brandName="Luxury Villa Riyadh"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplit
      background={{
        variant: "plain",
      }}
      title="The Epitome of Luxury Living in Northern Riyadh."
      description="A bespoke modern villa designed for those who seek privacy, elegance, and unparalleled comfort. Ready for immediate move-in with full warranties."
      buttons={[
        {
          text: "Book a Private Viewing",
          href: "https://wa.me/966500000000",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/luxury-architecture-exterior-design_23-2151920917.jpg?_wi=1"
      imageAlt="luxury villa exterior modern architecture riyadh"
      mediaAnimation="opacity"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/luxury-architecture-exterior-design_23-2151920955.jpg",
          alt: "Luxury architecture exterior design",
        },
        {
          src: "http://img.b2bpic.net/free-photo/luxury-holiday-home_23-2151918219.jpg",
          alt: "Luxury holiday home",
        },
        {
          src: "http://img.b2bpic.net/free-photo/modern-villa-with-multiple-lights-sun-loungers-asprovalta-greece_1268-16093.jpg",
          alt: "Modern villa with multiple lights and sun loungers in Asprovalta,Greece",
        },
        {
          src: "http://img.b2bpic.net/free-photo/luxury-architecture-exterior-design_23-2151920952.jpg",
          alt: "Luxury architecture exterior design",
        },
        {
          src: "http://img.b2bpic.net/free-photo/modern-lounge-room-interior-office-building_1262-12374.jpg",
          alt: "Modern lounge room interior in office building. ",
        },
      ]}
      avatarText="Join 50+ elite families residing in North Riyadh."
      marqueeItems={[
        {
          type: "text-icon",
          text: "Prime Location",
          icon: MapPin,
        },
        {
          type: "text-icon",
          text: "Smart Home Ready",
          icon: Smartphone,
        },
        {
          type: "text-icon",
          text: "24/7 Security",
          icon: ShieldCheck,
        },
        {
          type: "text-icon",
          text: "Private Infinity Pool",
          icon: Waves,
        },
        {
          type: "text-icon",
          text: "Concierge Service",
          icon: Bell,
        },
      ]}
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardEleven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "1",
          value: "450 sqm",
          title: "Plot Area",
          description: "Expansive outdoor and landscape area.",
          imageSrc: "http://img.b2bpic.net/free-photo/modern-spacious-room-with-large-panoramic-window_7502-7289.jpg",
        },
        {
          id: "2",
          value: "680 sqm",
          title: "Building Area",
          description: "Thoughtfully designed interior footprint.",
          imageSrc: "http://img.b2bpic.net/free-photo/hotel-receptionist-work_23-2149661583.jpg",
        },
        {
          id: "3",
          value: "5+",
          title: "Master Suites",
          description: "Privacy for family and guests.",
          imageSrc: "http://img.b2bpic.net/free-photo/neon-robot-vacuum-cleaner_23-2151349205.jpg",
        },
      ]}
      title="Key Specifications"
      description="Premium living space defined by generous proportions."
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={true}
      title="Architectural Excellence."
      description="Every corner of this villa is crafted with premium Italian marble and natural wood, allowing natural light to flow through panoramic glass walls. It's not just a home; it's a statement of lifestyle."
      imageSrc="http://img.b2bpic.net/free-photo/photorealistic-wooden-house-interior-with-timber-decor-furnishings_23-2151263542.jpg"
      imageAlt="luxury italian marble interior living room"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentySeven
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          id: "1",
          title: "Smart Home Automation",
          descriptions: [
            "Integrated lighting, AC, and security systems controlled from your device.",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/smart-home-tablet-wall_23-2149036907.jpg",
        },
        {
          id: "2",
          title: "Chef’s Kitchen",
          descriptions: [
            "High-end layout with professional integrated appliances.",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/luxurious-modern-bedroom-with-comfortable-bedding-elegant-decor-generated-by-ai_188544-29870.jpg",
        },
        {
          id: "3",
          title: "Infinity Pool & Gardens",
          descriptions: [
            "Landscaped outdoor retreat with serene water features.",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-tropical-beach-front-hotel-resort-with-swimming-pool-paradise-destination-vacations-ge_1258-150766.jpg",
        },
      ]}
      title="Unrivaled Amenities"
      description="Every detail engineered for your comfort and convenience."
    />
  </div>

  <div id="warranty" data-section="warranty">
      <PricingCardNine
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      plans={[
        {
          id: "1",
          title: "Structural Guarantee",
          period: "10 Years",
          price: "Included",
          features: [
            "Full structural coverage",
            "SBC compliant",
          ],
          button: {
            text: "View Documents",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/contemporary-living-room_1150-12613.jpg",
          imageAlt: "contemporary living room",
        },
        {
          id: "2",
          title: "MEP Warranty",
          period: "25 Years",
          price: "Included",
          features: [
            "Plumbing & Electrical",
            "Priority maintenance",
          ],
          button: {
            text: "View Documents",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/luxury-architecture-exterior-design_23-2151920917.jpg?_wi=2",
          imageAlt: "contemporary living room",
        },
      ]}
      title="Commitment to Quality"
      description="Full compliance and long-term protection for your investment."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "Does it support bank financing?",
          content: "Yes, all legal documents are complete, verified, and bank-ready for mortgage applications.",
        },
        {
          id: "2",
          title: "Where is the property located?",
          content: "Located in the heart of North Riyadh's most prestigious neighborhood.",
        },
        {
          id: "3",
          title: "Is the property ready for move-in?",
          content: "Yes, the villa is fully completed and ready for immediate occupation.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/smiling-couple-having-consultations-with-their-financial-advisor-office_637285-6880.jpg"
      title="Frequently Asked Questions"
      description="Everything you need to know about your future home."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="cta" data-section="cta">
      <ContactSplitForm
      useInvertedBackground={true}
      title="Secure Your Future Home Today."
      description="Ready to own the pinnacle of Riyadh living? Reach out to our sales team."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Full Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Email Address",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "How can we assist you?",
        required: true,
      }}
      buttonText="Contact Sales Representative"
      imageSrc="http://img.b2bpic.net/free-photo/luxury-architecture-exterior-design_23-2151920917.jpg?_wi=3"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="Luxury Villa Riyadh"
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Contact",
              href: "#cta",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "Warranty",
              href: "#warranty",
            },
            {
              label: "FAQ",
              href: "#faq",
            },
          ],
        },
      ]}
      copyrightText="© 2024 Luxury Villa Riyadh. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
