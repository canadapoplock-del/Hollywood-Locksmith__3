import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Menu, X } from 'lucide-react';

export const LocksmithNavbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/#services' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <nav className="bg-white shadow-md fixed top-0 left-0 right-0 z-50">
        <div className="container-locksmith">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center">
              <span className="text-xl lg:text-2xl font-bold text-primary">
                Hollywood Locks & Unlock Service
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.path}
                  href={link.path}
                  className="text-foreground hover:text-primary font-medium transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Call Button - Desktop */}
            <a
              href="tel:+19545263310"
              className="hidden lg:flex items-center gap-2 btn-call"
            >
              <Phone className="w-5 h-5" />
              (954) 526-3310
            </a>

            {/* Mobile: Call Button + Menu */}
            <div className="flex items-center gap-3 lg:hidden">
              <a
                href="tel:+19545263310"
                className="inline-flex items-center justify-center w-12 h-12 bg-accent text-white rounded-lg"
                aria-label="Call us now"
              >
                <Phone className="w-5 h-5" />
              </a>
              <button
                onClick={toggleMenu}
                className="inline-flex items-center justify-center w-12 h-12 text-foreground"
                aria-label="Toggle menu"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white border-t border-border">
            <div className="container-locksmith py-4">
              {navLinks.map((link) => (
                <a
                  key={link.path}
                  href={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className="block py-3 text-lg font-medium text-foreground hover:text-primary transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>
      {/* Spacer for fixed nav */}
      <div className="h-16 lg:h-20" />
    </>
  );
};
