import { Link } from 'react-router-dom';
import { LocksmithNavbar } from '@/components/locksmith/LocksmithNavbar';
import { LocksmithFooter } from '@/components/locksmith/LocksmithFooter';
import { Home, Phone, Search } from 'lucide-react';

const Locksmith404 = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <LocksmithNavbar />
      
      <main className="flex-grow flex items-center justify-center py-16 lg:py-20">
        <div className="container-locksmith text-center">
          <h1 className="text-6xl lg:text-8xl font-bold text-primary mb-4">404</h1>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Page Not Found
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
            Looks like you're locked out of this page. Don't worry — we can help you find what you're looking for.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link to="/" className="btn-primary">
              <Home className="w-5 h-5 mr-2" />
              Go to Homepage
            </Link>
            <a href="tel:+19545263310" className="btn-call">
              <Phone className="w-5 h-5" />
              Call (954) 526-3310
            </a>
          </div>

          <div className="max-w-md mx-auto">
            <h3 className="text-xl font-bold text-foreground mb-4">Quick Links</h3>
            <div className="grid grid-cols-2 gap-4 text-left">
              <Link to="/emergency-locksmith-hollywood" className="text-primary hover:underline">
                Emergency Locksmith
              </Link>
              <Link to="/residential-locksmith-hollywood" className="text-primary hover:underline">
                Residential Services
              </Link>
              <Link to="/commercial-locksmith-hollywood" className="text-primary hover:underline">
                Commercial Services
              </Link>
              <Link to="/contact" className="text-primary hover:underline">
                Contact Us
              </Link>
              <Link to="/about" className="text-primary hover:underline">
                About Us
              </Link>
              <a href="/#services" className="text-primary hover:underline">
                All Services
              </a>
            </div>
          </div>
        </div>
      </main>

      <LocksmithFooter />
    </div>
  );
};

export default Locksmith404;
