import React, { useState, useEffect } from 'react';
import { Menu, X, Download, Camera } from 'lucide-react';
import { usePhoto } from '../context/PhotoContext';

interface NavbarProps {
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { openPhotoPicker } = usePhoto();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#intro', active: true },
    { label: 'About', href: '#about' },
    { label: 'Education', href: '#education' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Certifications', href: '#certifications' },
    { label: 'Achievements', href: '#achievements' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#060919]/90 backdrop-blur-md border-b border-indigo-900/40 shadow-xl py-3'
          : 'bg-transparent py-4 sm:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Left: BV Logo Badge */}
        <a
          href="#intro"
          className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-600 to-indigo-700 text-white font-extrabold text-lg shadow-lg shadow-purple-600/30 hover:scale-105 transition-transform"
        >
          BV
        </a>

        {/* Center: Nav links with rounded pills */}
        <nav className="hidden lg:flex items-center gap-1.5 text-xs font-medium text-slate-300">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`px-3 py-1.5 rounded-full transition-all ${
                link.active
                  ? 'bg-slate-900/90 text-white border border-slate-700/80 shadow-inner font-semibold'
                  : 'text-slate-300 hover:text-white hover:bg-slate-900/50'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Action Buttons */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={openPhotoPicker}
            title="Change background photo"
            className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-purple-200 bg-purple-950/70 hover:bg-purple-900 border border-purple-500/50 hover:border-purple-300 rounded-full transition-all cursor-pointer shadow-md"
          >
            <Camera size={13} className="text-purple-300" />
            <span>Change BG Photo</span>
          </button>

          <button
            onClick={onOpenResume}
            className="px-4 py-2 text-xs font-semibold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 rounded-full shadow-lg shadow-indigo-600/30 hover:shadow-indigo-500/50 transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <span>Download Resume</span>
            <Download size={14} />
          </button>

          {/* Mobile hamburger menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-slate-300 hover:text-white bg-slate-900/80 border border-slate-800"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-2 px-4 pt-3 pb-5 bg-[#080d24]/95 backdrop-blur-2xl border-b border-indigo-900/40 shadow-2xl">
          <div className="mb-3 pb-3 border-b border-slate-800 flex items-center justify-between">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openPhotoPicker();
              }}
              className="w-full py-2 px-3 rounded-lg text-xs font-semibold text-purple-200 bg-purple-950/70 border border-purple-500/40 flex items-center justify-center gap-2"
            >
              <Camera size={14} className="text-purple-300" />
              <span>Change Background Photo</span>
            </button>
          </div>
          <nav className="flex flex-col gap-2 text-sm font-medium text-slate-300">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 px-3 rounded-lg hover:bg-indigo-950/60 hover:text-purple-300 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
