"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardSixteen from '@/components/sections/feature/FeatureCardSixteen';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroSplitDoubleCarousel from '@/components/sections/hero/HeroSplitDoubleCarousel';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import TextAbout from '@/components/sections/about/TextAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
        contentWidth="smallMedium"
        sizing="largeSmallSizeMediumTitles"
        background="fluid"
        cardStyle="soft-shadow"
        primaryButtonStyle="flat"
        secondaryButtonStyle="layered"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Home",
          id: "#hero",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Services",
          id: "#services",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="Dr. Widad Awad"
      button={{
        text: "Book on WhatsApp",
        href: "https://wa.me/yournumber",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDoubleCarousel
      background={{
        variant: "plain",
      }}
      title="Expert Dental Care, Trusted by Fujairah"
      description="Modern treatments and compassionate care in your language. Book your appointment instantly via WhatsApp or visit us today."
      leftCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/empty-orthodontist-stomatology-hospital-office-room-prepared-medical-healthcare-treatment-after-dental-diagnosis-orthodontic-cabinet-equipped-with-tooth-instruments-oral-care_482257-9417.jpg",
          imageAlt: "Dental clinic modern bright",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/waiting-room-clinic-with-nobody-it-front-office-with-new-normal-having-sign-chair-social-distance-coronavirus-pandemic_482257-4808.jpg",
          imageAlt: "Dental clinic modern bright",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/african-american-medic-with-patient-provides-recommendation-treatment_482257-131638.jpg",
          imageAlt: "Dental clinic modern bright",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/nobody-architectural-office-with-building-model-maquette-design-property-real-estate-empty-space-plan-construction-layout-structure-with-blueprints-urban-sketch_482257-38861.jpg",
          imageAlt: "Dental clinic modern bright",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/patient-checking-her-teeth-mirror_107420-74171.jpg",
          imageAlt: "Dental clinic modern bright",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/full-equiped-medical-cabinet_1303-23917.jpg",
          imageAlt: "Dental clinic modern bright",
        },
      ]}
      rightCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/mature-couple-receiving-professional-advice-retirement-planning_482257-115658.jpg",
          imageAlt: "Dental clinic modern bright",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/female-nurse-patients-reviewing-diagnostic-results-medical-office_482257-122801.jpg",
          imageAlt: "Dental clinic modern bright",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/medical-crutches-couch-used-by-person-with-physical-disability-empty-living-room-with-walking-support-sticks-wheelchair-give-aid-accessibility-transportation_482257-39028.jpg",
          imageAlt: "Dental clinic modern bright",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-woman-sits-chair-dentist-office-while-doctor-shows-her-something_8353-1654.jpg",
          imageAlt: "Dental clinic modern bright",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/indian-male-medic-reviews-test-results-with-female-patient-medical-cabinet_482257-118489.jpg",
          imageAlt: "Dental clinic modern bright",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/beuatiful-female-dentist-posing-smiling-with-her-lovely-patient-laying-dental-chair-redviolet-dress_627829-9746.jpg",
          imageAlt: "Dental clinic modern bright",
        },
      ]}
      buttons={[
        {
          text: "Book on WhatsApp",
          href: "https://wa.me/yournumber",
        },
      ]}
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/beautiful-girl-dentist_1157-18574.jpg",
          alt: "Happy Patient 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/professional-dentist-tools-dental-office_1204-395.jpg",
          alt: "Happy Patient 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/climbing-wall-lighted-room-with-soft-floor_259150-60406.jpg",
          alt: "Happy Patient 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/retail-assistant-examines-apparel-racks-trendy-boutique_482257-118131.jpg",
          alt: "Happy Patient 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/african-american-medic-talking-elderly-woman-with-disability-chekcup-visit-appointment-senior-patient-with-impairment-wheelchair-husband-receiving-medical-disease-treatment_482257-49399.jpg",
          alt: "Happy Patient 5",
        },
      ]}
      avatarText="Trusted by 500+ happy patients"
      marqueeItems={[
        {
          type: "text",
          text: "Multilingual Care",
        },
        {
          type: "text",
          text: "State-of-the-Art Tech",
        },
        {
          type: "text",
          text: "WhatsApp Booking",
        },
        {
          type: "text",
          text: "Expert Professionals",
        },
        {
          type: "text",
          text: "Transparent Pricing",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={false}
      title="Compassionate Care for Every Smile"
      buttons={[
        {
          text: "Learn More",
          href: "#contact",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardSixteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      negativeCard={{
        items: [
          "Limited language support",
          "Long wait times for booking",
          "Outdated technology",
        ],
      }}
      positiveCard={{
        items: [
          "Multilingual care (Arabic, English, Hindi, Urdu)",
          "Instant WhatsApp appointment booking",
          "State-of-the-art modern clinic",
          "Transparent, professional pricing",
        ],
      }}
      title="Why Choose Our Practice?"
      description="We combine advanced dental technology with personal care to ensure your visit is comfortable and effective."
    />
  </div>

  <div id="services" data-section="services">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          name: "General Dentistry",
          price: "From $50",
          imageSrc: "http://img.b2bpic.net/free-photo/assistant-using-horizontal-green-screen-computer_482257-26743.jpg",
        },
        {
          id: "2",
          name: "Cosmetic Dentistry",
          price: "From $150",
          imageSrc: "http://img.b2bpic.net/free-photo/dental-tools-equipment_1232-4447.jpg",
        },
        {
          id: "3",
          name: "Orthodontics",
          price: "From $500",
          imageSrc: "http://img.b2bpic.net/free-photo/selective-focus-x-ray-picture-teeth-tablet_651396-1403.jpg",
        },
        {
          id: "4",
          name: "Pediatric Care",
          price: "From $60",
          imageSrc: "http://img.b2bpic.net/free-photo/equipment-dental-instruments-dentist-s-office-tools-close-up_8353-1675.jpg",
        },
        {
          id: "5",
          name: "Oral Surgery",
          price: "Custom Quote",
          imageSrc: "http://img.b2bpic.net/free-photo/male-dentist-explaining-teeth-x-ray-screen-female-patient-lying-dentist-chair_23-2147879120.jpg",
        },
        {
          id: "6",
          name: "Dental Implants",
          price: "Custom Quote",
          imageSrc: "http://img.b2bpic.net/free-photo/young-female-dentist-showing-patient-dental-xray-dentistry-concept_169016-67306.jpg",
        },
      ]}
      title="Our Dental Services"
      description="Comprehensive care for your family's oral health needs."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          title: "Great Experience",
          quote: "Dr. Widad is so professional and kind.",
          name: "Sarah Ahmed",
          role: "Patient",
          imageSrc: "http://img.b2bpic.net/free-photo/female-patient-looking-mirror-dentist-s-office_23-2148985783.jpg",
        },
        {
          id: "2",
          title: "Highly Recommend",
          quote: "The booking process is so easy.",
          name: "John Doe",
          role: "Patient",
          imageSrc: "http://img.b2bpic.net/free-photo/female-patient-opening-her-mouth-doctor-look-her-throat-otolaryngologist-examines-sore-throat-patient_657921-196.jpg",
        },
        {
          id: "3",
          title: "Language Support",
          quote: "Finally, a dentist who speaks my language.",
          name: "Ananya Kumar",
          role: "Patient",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-smiley-doctor-checking-patient_23-2149726926.jpg",
        },
        {
          id: "4",
          title: "Excellent Service",
          quote: "Great service every time.",
          name: "Mohamed Ali",
          role: "Patient",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiling-man-sitting-chair-while-female-dentist-working-clinic_662251-2551.jpg",
        },
        {
          id: "5",
          title: "Professionalism",
          quote: "The best in Fujairah.",
          name: "Fatima Zahra",
          role: "Patient",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-beautiful-afro-american-woman_23-2148332136.jpg",
        },
      ]}
      title="Patient Success Stories"
      description="Trusted by hundreds in Fujairah."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "What languages are spoken?",
          content: "Arabic, English, Hindi, and Urdu.",
        },
        {
          id: "2",
          title: "How do I book?",
          content: "Book via our WhatsApp link.",
        },
        {
          id: "3",
          title: "Where are you located?",
          content: "Centrally in Fujairah.",
        },
      ]}
      title="Common Questions"
      description="Everything you need to know before your visit."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Get in touch"
      title="Visit Us Today"
      description="Ready to improve your oral health? Book an appointment now."
      imageSrc="http://img.b2bpic.net/free-photo/empty-hallway-background_23-2149408810.jpg"
      mediaAnimation="slide-up"
      buttonText="Book Now"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Dr. Widad Awad Dentistry",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Services",
              href: "#services",
            },
          ],
        },
        {
          title: "Contact",
          items: [
            {
              label: "Fujairah, UAE",
              href: "#",
            },
            {
              label: "WhatsApp",
              href: "https://wa.me/yournumber",
            },
          ],
        },
      ]}
      bottomLeftText="© 2024 Dr. Widad Awad."
      bottomRightText="Multilingual Dentistry"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
