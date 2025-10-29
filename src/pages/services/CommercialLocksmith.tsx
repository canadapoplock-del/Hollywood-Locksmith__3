import { LocksmithNavbar } from '@/components/locksmith/LocksmithNavbar';
import { LocksmithFooter } from '@/components/locksmith/LocksmithFooter';
import { SEOHead } from '@/components/locksmith/SEOHead';
import { CTASection } from '@/components/locksmith/CTASection';
import { Phone, CheckCircle } from 'lucide-react';
import commercialImage from '@/assets/commercial-locksmith.jpg';

const CommercialLocksmith = () => {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": window.location.origin },
      { "@type": "ListItem", "position": 2, "name": "Commercial Locksmith", "item": `${window.location.origin}/commercial-locksmith-hollywood` }
    ]
  };

  return (
    <>
      <SEOHead
        title="Commercial Locksmith in Hollywood, FL | Hollywood Locks & Unlock Service"
        description="Commercial locksmith in Hollywood, FL. Licensed techs, same-day, transparent pricing. Call (954) 526-3310."
        canonical="/commercial-locksmith-hollywood"
        schema={breadcrumbSchema}
      />
      <div className="min-h-screen">
        <LocksmithNavbar />
        
        <main>
          <section className="bg-gradient-to-br from-primary/5 to-accent/5 py-12 lg:py-16">
            <div className="container-locksmith">
              <nav className="text-sm text-muted-foreground mb-6">
                <a href="/" className="hover:text-primary">Home</a> / <span className="text-foreground">Commercial Locksmith</span>
              </nav>
              
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div>
                  <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
                    Commercial Locksmith Services
                  </h1>
                  
                  <p className="text-lg text-muted-foreground mb-6">
                    Secure your business with high-security locks, access control, master key systems, and comprehensive commercial security solutions.
                  </p>

                  <a href="tel:+19545263310" className="btn-call mb-6 inline-flex">
                    <Phone className="w-5 h-5" />
                    Call (954) 526-3310
                  </a>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-accent" />
                      <span className="text-foreground">High-Security Locks</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-accent" />
                      <span className="text-foreground">Master Key Systems</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-accent" />
                      <span className="text-foreground">Access Control</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <img src={commercialImage} alt="Commercial locksmith service in Hollywood, FL — storefront lock installation" className="rounded-xl shadow-lg" />
                </div>
              </div>
            </div>
          </section>

          <section className="py-16 lg:py-20">
            <div className="container-locksmith">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold text-foreground mb-6">Protect Your Business with Expert Commercial Locksmith Services</h2>
                <p className="text-muted-foreground mb-6">
                  Your business security is critical. We install, repair, and maintain commercial-grade locks and security systems to protect your property, inventory, and employees. From small retail shops to large warehouses, we handle all commercial locksmith needs.
                </p>
                
                <h3 className="text-2xl font-bold text-foreground mt-8 mb-4">Commercial Locksmith Services</h3>
                <ul className="space-y-3 text-muted-foreground mb-8">
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span>High-security lock installation and upgrade</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span>Master key system design and implementation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span>Access control systems</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span>Electronic keypad and card reader systems</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span>Commercial door hardware repair</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span>Panic bar and exit device installation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span>Safe installation and repair</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span>Lock rekeying and key duplication</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span>Emergency business lockout service</span>
                  </li>
                </ul>

                <div className="bg-secondary/30 rounded-xl p-8 mb-8">
                  <h3 className="text-2xl font-bold text-foreground mb-4">Industries We Serve</h3>
                  <div className="grid sm:grid-cols-2 gap-3 text-muted-foreground">
                    <div>• Retail stores and shops</div>
                    <div>• Office buildings</div>
                    <div>• Restaurants and cafes</div>
                    <div>• Medical facilities</div>
                    <div>• Warehouses and storage</div>
                    <div>• Schools and daycare centers</div>
                    <div>• Hotels and hospitality</div>
                    <div>• Property management</div>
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

export default CommercialLocksmith;
