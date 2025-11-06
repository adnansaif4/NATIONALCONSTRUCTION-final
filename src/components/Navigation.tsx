
import { Button } from "@/components/ui/button";
import { useState } from "react";

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-transparent backdrop-blur-sm border-b border-border/20">
      <div className="max-w-container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo - Updated with new image and professional sizing */}
          <div className="flex items-center gap-2">
            <img 
              src="/lovable-uploads/a7f70c0b-a925-4ab3-aa02-fb8a30195e99.png" 
              alt="National Construction Logo" 
              className="h-8 w-8 md:h-10 md:w-10"
              loading="lazy"
            />
            <span className="text-lg md:text-xl font-bold text-golden">National Construction</span>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="/" className="text-foreground hover:text-golden transition-colors">Home</a>
            <a href="/about" className="text-foreground hover:text-golden transition-colors">About</a>
            <a href="/services" className="text-foreground hover:text-golden transition-colors">Services</a>
            <a href="/projects" className="text-foreground hover:text-golden transition-colors">Projects</a>
            <a href="/why-choose-us" className="text-foreground hover:text-golden transition-colors">Why Choose Us</a>
            <a href="/contact" className="text-foreground hover:text-golden transition-colors">Contact</a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-foreground hover:text-golden transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>

          {/* CTA Button - Desktop */}
          <div className="hidden md:block">
            <Button variant="default" size="sm" asChild>
              <a href="/contact">Get a Quote</a>
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-border/20">
            <div className="flex flex-col space-y-4 pt-4">
              <a href="/" className="text-foreground hover:text-golden transition-colors">Home</a>
              <a href="/about" className="text-foreground hover:text-golden transition-colors">About</a>
              <a href="/services" className="text-foreground hover:text-golden transition-colors">Services</a>
              <a href="/projects" className="text-foreground hover:text-golden transition-colors">Projects</a>
              <a href="/why-choose-us" className="text-foreground hover:text-golden transition-colors">Why Choose Us</a>
              <a href="/contact" className="text-foreground hover:text-golden transition-colors">Contact</a>
              <Button variant="default" size="sm" asChild className="self-start">
                <a href="/contact">Get a Quote</a>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
