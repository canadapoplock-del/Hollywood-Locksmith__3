import { Phone, CheckCircle } from 'lucide-react';
import heroImage from '@/assets/hero-locksmith.jpg';

export const LocksmithHero = () => {
  return (
    <section className="relative bg-gradient-to-br from-primary/5 to-accent/5 py-12 lg:py-20">
      <div className="container-locksmith">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Content */}
          <div className="order-2 lg:order-1">
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="badge-trust">24/7 Available</span>
              <span className="badge-trust">Licensed & Insured</span>
            </div>
            
            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground mb-4">
              Fast Emergency Locksmith —{' '}
              <span className="text-primary">Available 24/7</span>
            </h1>
            
            <p className="text-lg lg:text-xl text-muted-foreground mb-6">
              Hollywood, FL's trusted locksmith service. Rapid response for lockouts, 
              rekeying, repairs, and security upgrades. Upfront pricing, no hidden fees.
            </p>

            <div className="space-y-3 mb-8">
              <div className="flex items-center gap-2 text-foreground">
                <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                <span>Same-Day Service Available</span>
              </div>
              <div className="flex items-center gap-2 text-foreground">
                <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                <span>Free Estimates & Transparent Pricing</span>
              </div>
              <div className="flex items-center gap-2 text-foreground">
                <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                <span>Expert Technicians with Years of Experience</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a href="tel:+19545263310" className="btn-call">
                <Phone className="w-5 h-5" />
                Call Now: (954) 526-3310
              </a>
              <a href="/contact" className="btn-secondary">
                Get Free Estimate
              </a>
            </div>

            <p className="mt-6 text-sm text-muted-foreground">
              Serving Hollywood Beach Broadwalk, ArtsPark at Young Circle, and surrounding areas
            </p>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2">
            <img
              src={heroImage}
              alt="Professional locksmith technician unlocking residential door in Hollywood, FL"
              className="rounded-2xl shadow-2xl w-full h-auto"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
