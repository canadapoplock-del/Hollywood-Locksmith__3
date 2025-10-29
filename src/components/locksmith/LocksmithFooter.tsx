import { Link } from 'react-router-dom';
import { Phone, MapPin, Mail } from 'lucide-react';

export const LocksmithFooter = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-white py-12 lg:py-16">
      <div className="container-locksmith">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">Hollywood Locks & Unlock Service</h3>
            <p className="text-white/80 mb-4">
              Hollywood's trusted locksmith providing 24/7 emergency services, lock installation, and security solutions.
            </p>
            <div className="space-y-2">
              <div className="flex items-start gap-2">
                <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <span className="text-sm text-white/80">
                  4901 Sheridan St<br />
                  Hollywood, FL 33021
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-accent flex-shrink-0" />
                <a href="tel:+19545263310" className="text-sm text-white/80 hover:text-accent transition-colors">
                  (954) 526-3310
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-white/80 hover:text-accent transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-white/80 hover:text-accent transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <a href="/#services" className="text-white/80 hover:text-accent transition-colors">
                  Services
                </a>
              </li>
              <li>
                <Link to="/contact" className="text-white/80 hover:text-accent transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-4">Our Services</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/emergency-locksmith-hollywood" className="text-white/80 hover:text-accent transition-colors">
                  Emergency Locksmith
                </Link>
              </li>
              <li>
                <Link to="/residential-locksmith-hollywood" className="text-white/80 hover:text-accent transition-colors">
                  Residential Locksmith
                </Link>
              </li>
              <li>
                <Link to="/commercial-locksmith-hollywood" className="text-white/80 hover:text-accent transition-colors">
                  Commercial Locksmith
                </Link>
              </li>
              <li>
                <Link to="/lock-rekey-hollywood" className="text-white/80 hover:text-accent transition-colors">
                  Lock Rekeying
                </Link>
              </li>
              <li>
                <Link to="/car-lockout-hollywood" className="text-white/80 hover:text-accent transition-colors">
                  Car Lockout
                </Link>
              </li>
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h4 className="text-lg font-bold mb-4">Service Areas</h4>
            <p className="text-white/80 mb-3">
              Serving Hollywood, FL and surrounding areas including:
            </p>
            <ul className="space-y-1 text-sm text-white/70">
              <li>Hallandale Beach, FL</li>
              <li>Dania Beach, FL</li>
              <li>Aventura, FL</li>
              <li>Ives Estates, FL</li>
              <li>Ojus, FL</li>
              <li>North Miami Beach, FL</li>
              <li>Norland, FL</li>
              <li>Lake Lucerne, FL</li>
              <li>Scott Lake, FL</li>
              <li>Golden Glades, FL</li>
              <li>Fort Lauderdale, FL</li>
              <li>Carol City, FL</li>
              <li>Davie, FL</li>
              <li>Cooper City, FL</li>
              <li>North Miami, FL</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-white/70">
              © {currentYear} Hollywood Locks & Unlock Service. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <Link to="/privacy-policy" className="text-white/70 hover:text-accent transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms-of-service" className="text-white/70 hover:text-accent transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
