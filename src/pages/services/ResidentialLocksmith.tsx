import { LocksmithNavbar } from '@/components/locksmith/LocksmithNavbar';
import { LocksmithFooter } from '@/components/locksmith/LocksmithFooter';
import { SEOHead } from '@/components/locksmith/SEOHead';
import { CTASection } from '@/components/locksmith/CTASection';
import { Phone, CheckCircle } from 'lucide-react';
import rekeyImage from '@/assets/residential-rekey.jpg';

const ResidentialLocksmith = () => {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": window.location.origin },
      { "@type": "ListItem", "position": 2, "name": "Residential Locksmith", "item": `${window.location.origin}/residential-locksmith-hollywood` }
    ]
  };

  return (
    <>
      <SEOHead
        title="Residential Locksmith in Hollywood, FL | Hollywood Locks & Unlock Service"
        description="Residential locksmith in Hollywood, FL. Licensed techs, same-day, transparent pricing. Call (954) 526-3310."
        canonical="/residential-locksmith-hollywood"
        schema={breadcrumbSchema}
      />
      <div className="min-h-screen">
        <LocksmithNavbar />
        
        <main>
          <section className="bg-gradient-to-br from-primary/5 to-accent/5 py-12 lg:py-16">
            <div className="container-locksmith">
              <nav className="text-sm text-muted-foreground mb-6">
                <a href="/" className="hover:text-primary">Home</a> / <span className="text-foreground">Residential Locksmith</span>
              </nav>
              
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div>
                  <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
                    Residential Locksmith Services
                  </h1>
                  
                  <p className="text-lg text-muted-foreground mb-6">
                    Complete home security solutions including lock installation, repair, rekeying, and upgrades. Protect your family with expert locksmith services.
                  </p>

                  <a href="tel:+19545263310" className="btn-call mb-6 inline-flex">
                    <Phone className="w-5 h-5" />
                    Call (954) 526-3310
                  </a>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-accent" />
                      <span className="text-foreground">Lock Installation & Repair</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-accent" />
                      <span className="text-foreground">Rekey Service</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-accent" />
                      <span className="text-foreground">High-Security Locks</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <img src={rekeyImage} alt="Residential locksmith service in Hollywood, FL — lock rekeying in progress" className="rounded-xl shadow-lg" />
                </div>
              </div>
            </div>
          </section>

          <section className="py-16 lg:py-20">
            <div className="container-locksmith">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold text-foreground mb-6">Home Locksmith Services in Hollywood, FL</h2>
                <p className="text-muted-foreground mb-6">
                  Your home security matters. We install, repair, and upgrade locks to protect your family and property. From traditional deadbolts to modern smart locks, we handle all residential security needs.
                </p>
                
                <h3 className="text-2xl font-bold text-foreground mt-8 mb-4">Our Residential Services</h3>
                <ul className="space-y-3 text-muted-foreground mb-8">
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span>Lock installation — deadbolts, handle sets, keypad locks</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span>Lock repair — fix broken, stuck, or damaged locks</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span>Rekey service — change locks without replacement</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span>High-security lock upgrades</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span>Smart lock installation and setup</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span>Gate and fence locks</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span>Key duplication</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span>Home lockout service</span>
                  </li>
                </ul>

                <div className="bg-secondary/30 rounded-xl p-8 mb-8">
                  <h3 className="text-2xl font-bold text-foreground mb-4">When to Upgrade Your Home Locks</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Moving into a new home or apartment</li>
                    <li>• After a break-in or attempted entry</li>
                    <li>• Lost or stolen keys</li>
                    <li>• Roommate or tenant moved out</li>
                    <li>• Old, worn, or malfunctioning locks</li>
                    <li>• Upgrading to smart home security</li>
                  </ul>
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

export default ResidentialLocksmith;
