'use client'

import CertificateSection from '@/components/Certifications/Certification'
import DeveloperSection from '@/components/Contribution/ContributionsDisplay'
import ExperienceSection from '@/components/Experience/ExperienceSection'
import Hero from '@/components/Hero/Hero'
import Projects from '@/components/Projects/Projects'
import SkillsMarquee from '@/components/Skills/SkillIcon'
import React from 'react'
import EducationSection from '@/components/Education/Education'
import AboutSection from '@/components/About/About'
import BookCallSection from '@/components/BookCall/BookCall'
import TestimonialsSection from '@/components/Testimonials/Testimonials'
import SocialBeamSection from '@/components/socials/social'
import CTASection from '@/components/Gallery/GalleryCTA'
import HygieiaCTA from '@/components/Hygieia/HygieiaCTA'

/**
 * Client boundary for the landing page. Kept separate from `page.tsx` so the route
 * can stay a server component and export real `metadata` — `next/head` is a no-op
 * in the App Router, so metadata cannot live inside a client component.
 */
export default function HomeClient() {
  return (
    <>
      <Hero />
      <AboutSection />
      <ExperienceSection />
      <SkillsMarquee />
      <Projects />
      <HygieiaCTA />
      <CTASection />
      <EducationSection />
      <DeveloperSection />
      <CertificateSection />
      <BookCallSection />
      <TestimonialsSection />
      <SocialBeamSection />
    </>
  )
}
