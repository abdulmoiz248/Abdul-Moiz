'use client'

// NOTE: this page must stay a client component because several sections it
// renders (ExperienceSection, DeveloperSection, etc.) use hooks directly
// without their own "use client" directive. Metadata for "/" therefore comes
// from the root layout (src/app/layout.tsx), which now has full title,
// description, Open Graph, Twitter, and JSON-LD coverage. The previous
// next/head block here was removed: next/head is the Pages Router API and
// doesn't merge with the App Router's metadata system, so it was producing
// duplicate/conflicting <title> and <meta> tags instead of controlling SEO.

import CertificateSection from '@/components/Certifications/Certification'
import DeveloperSection from '@/components/Contribution/ContributionsDisplay'
import  ExperienceSection  from '@/components/Experience/ExperienceSection'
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

export default function Page() {
  
 
 return (
    <>
      <Hero />  
      <AboutSection/>
      <ExperienceSection/>
      <SkillsMarquee />
      <Projects/>
      <HygieiaCTA/>
      <CTASection/>
      <EducationSection/>
      <DeveloperSection/>
      <CertificateSection/>
      <BookCallSection/>
      <TestimonialsSection/>
      <SocialBeamSection/>
     
    </>
  )
}

