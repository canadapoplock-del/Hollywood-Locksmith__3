import { LocksmithNavbar } from '@/components/locksmith/LocksmithNavbar';
import { LocksmithFooter } from '@/components/locksmith/LocksmithFooter';
import { SEOHead } from '@/components/locksmith/SEOHead';
import { CTASection } from '@/components/locksmith/CTASection';
import { Phone, Clock, CheckCircle } from 'lucide-react';
import heroImage from '@/assets/hero-locksmith.jpg';

const EmergencyLocksmith = () => {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": window.location.origin },
      { "@type": "ListItem", "position": 2, "name": "Emergency Locksmith", "item": `${window.location.origin}/emergency-locksmith-hollywood` }
    ]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How fast can you get to me for an emergency lockout?",
        "acceptedAnswer": { "@type": "Answer", "text": "We typically arrive within 30 minutes for emergency lockout situations in Hollywood, FL. Our mobile technicians are strategically located throughout the area for the fastest possible response." }
      },
      {
        "@type": "Question",
        "name": "Do you charge extra for emergency service?",
        "acceptedAnswer": { "@type": "Answer", "text": "Our pricing is always transparent and upfront. While emergency after-hours service may have a small additional fee, we'll tell you the exact cost before we start work. No hidden fees or surprises." }
      },
      {
        "@type": "Question",
        "name": "What should I do if I'm locked out?",
        "acceptedAnswer": { "@type": "Answer", "text": "Call us immediately at (954) 526-3310. Stay in a safe location near your property. Don't attempt to force entry, which could damage your lock and door. We'll dispatch a technician right away." }
      }
    ]
  };

  return (
    <>
      <SEOHead
        title="Emergency Locksmith in Hollywood, FL | Hollywood Locks & Unlock Service"
        description="Emergency locksmith in Hollywood, FL. Licensed technicians, rapid response, upfront pricing. Call (954) 526-3310."
        canonical="/emergency-locksmith-hollywood"
        schema={[breadcrumbSchema, faqSchema]}
      />
      <div className="min-h-screen">
        <LocksmithNavbar />
        
        <main>
          {/* Hero */}
          <section className="bg-gradient-to-br from-primary/5 to-accent/5 py-12 lg:py-16">
            <div className="container-locksmith">
              <nav className="text-sm text-muted-foreground mb-6">
                <a href="/" className="hover:text-primary">Home</a> / <span className="text-foreground">Emergency Locksmith</span>
              </nav>
              
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="badge-trust">24/7 Available Now</span>
                    <span className="badge-trust">Fast Response</span>
                  </div>
                  
                  <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
                    Emergency Locksmith — Available 24/7
                  </h1>
                  
                  <p className="text-lg text-muted-foreground mb-6">
                    Locked out at home or work? Fast response 24/7 to get you back inside quickly and safely without damage.
                  </p>

                  <a href="tel:+19545263310" className="btn-call mb-6 inline-flex">
                    <Phone className="w-5 h-5" />
                    Call Now: (954) 526-3310
                  </a>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-accent" />
                      <span className="text-foreground">30-Minute Average Response Time</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-accent" />
                      <span className="text-foreground">No-Damage Lock Opening</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-accent" />
                      <span className="text-foreground">Upfront Pricing</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <img src={heroImage} alt="Emergency locksmith service in Hollywood, FL — professional technician unlocking residential door" className="rounded-xl shadow-lg" />
                </div>
              </div>
            </div>
          </section>

          {/* Service Details */}
          <section className="py-16 lg:py-20">
            <div className="container-locksmith">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold text-foreground mb-6">Emergency Lockout Service in Hollywood, FL</h2>
                <div className="prose prose-lg max-w-none">
                  <p className="text-muted-foreground mb-4">
                    Locked out at home or work is stressful. Our technicians arrive fast and unlock without damage, so you're back inside safely within minutes. We serve Hollywood Beach Broadwalk, ArtsPark at Young Circle, and all surrounding neighborhoods.
                  </p>
                  
                  <h3 className="text-2xl font-bold text-foreground mt-8 mb-4">What We Do</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-accent mt-1">•</span>
                      <span>Residential lockout service — homes, apartments, condos</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-accent mt-1">•</span>
                      <span>Commercial lockout service — offices, retail, warehouses</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-accent mt-1">•</span>
                      <span>Automotive lockout service — car key locked inside</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-accent mt-1">•</span>
                      <span>Gate and fence lockouts</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-accent mt-1">•</span>
                      <span>Safe lockouts and opening</span>
                    </li>
                  </ul>

                  <h3 className="text-2xl font-bold text-foreground mt-8 mb-4">Why Choose Us for Emergency Lockouts</h3>
                  <p className="text-muted-foreground">
                    We understand that being locked out can happen at the worst possible time. That's why we maintain 24/7 availability with technicians throughout Hollywood. Our mobile units carry the latest tools to handle any lock type, from traditional deadbolts to smart locks, without causing damage.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section className="py-16 lg:py-20 bg-secondary/30">
            <div className="container-locksmith">
              <div className="max-w-3xl mx-auto">
                <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Common Questions</h2>
                <div className="space-y-6">
                  <div className="bg-white rounded-xl p-6">
                    <h3 className="text-xl font-bold text-foreground mb-2">How fast can you get to me for an emergency lockout?</h3>
                    <p className="text-muted-foreground">We typically arrive within 30 minutes for emergency lockout situations in Hollywood, FL. Our mobile technicians are strategically located throughout the area for the fastest possible response.</p>
                  </div>
                  
                  <div className="bg-white rounded-xl p-6">
                    <h3 className="text-xl font-bold text-foreground mb-2">Do you charge extra for emergency service?</h3>
                    <p className="text-muted-foreground">Our pricing is always transparent and upfront. While emergency after-hours service may have a small additional fee, we'll tell you the exact cost before we start work. No hidden fees or surprises.</p>
                  </div>
                  
                  <div className="bg-white rounded-xl p-6">
                    <h3 className="text-xl font-bold text-foreground mb-2">What should I do if I'm locked out?</h3>
                    <p className="text-muted-foreground">Call us immediately at (954) 526-3310. Stay in a safe location near your property. Don't attempt to force entry, which could damage your lock and door. We'll dispatch a technician right away.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <CTASection />
        </main>

        <LocksmithFooter />
      </div>
    </>
  );
};

export default EmergencyLocksmith;
