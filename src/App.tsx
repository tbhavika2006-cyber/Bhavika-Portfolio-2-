/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { PhotoProvider } from './context/PhotoContext';
import { Navbar } from './components/Navbar';
import { GlobalBackgroundPhoto } from './components/GlobalBackgroundPhoto';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { EducationSection } from './components/EducationSection';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { ResumeModal } from './components/ResumeModal';
import { PhotoCustomizerModal } from './components/PhotoCustomizerModal';
import { ProjectDemoModal } from './components/ProjectDemoModal';
import { Project } from './types';

export default function App() {
  const [resumeModalOpen, setResumeModalOpen] = useState<boolean>(false);
  const [photoSettingsOpen, setPhotoSettingsOpen] = useState<boolean>(false);
  const [activeDemoProject, setActiveDemoProject] = useState<Project | null>(null);

  const handleSelectSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <PhotoProvider>
      <div className="relative min-h-screen bg-[#050716] text-slate-100 selection:bg-purple-600 selection:text-white font-sans antialiased">
        {/* Full-Page Background Photo with Parallax & Scrims */}
        <GlobalBackgroundPhoto />

        {/* Navigation Bar */}
        <Navbar onOpenResume={() => setResumeModalOpen(true)} />

        {/* Main Content Sections with Framer Motion scroll animations */}
        <main className="relative z-10 w-full">
          {/* Hero Section with Bhavika's Glowing Portrait & Cursive AI Ideas Code Impact */}
          <HeroSection
            onOpenResume={() => setResumeModalOpen(true)}
            onExploreClick={() => handleSelectSection('projects')}
            onContactClick={() => handleSelectSection('contact')}
          />

          {/* About Me Section */}
          <AboutSection />

          {/* Education Horizontal Connected Timeline */}
          <EducationSection />

          {/* Technical Skills 2-Column Section */}
          <SkillsSection />

          {/* Internships Section */}
          <ExperienceSection />

          {/* Featured Projects 4-Card Grid */}
          <ProjectsSection onOpenProjectDemo={(p) => setActiveDemoProject(p)} />

          {/* Certifications & Achievements / Leadership Section */}
          <CertificationsSection />

          {/* Contact Section Banner */}
          <ContactSection />
        </main>

        {/* Interactive Modals */}
        <ResumeModal
          isOpen={resumeModalOpen}
          onClose={() => setResumeModalOpen(false)}
        />

        <PhotoCustomizerModal
          isOpen={photoSettingsOpen}
          onClose={() => setPhotoSettingsOpen(false)}
        />

        <ProjectDemoModal
          project={activeDemoProject}
          onClose={() => setActiveDemoProject(null)}
        />
      </div>
    </PhotoProvider>
  );
}
