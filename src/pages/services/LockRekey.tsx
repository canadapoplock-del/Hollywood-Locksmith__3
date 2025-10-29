import { LocksmithNavbar } from '@/components/locksmith/LocksmithNavbar';
import { LocksmithFooter } from '@/components/locksmith/LocksmithFooter';
import { SEOHead } from '@/components/locksmith/SEOHead';
import { CTASection } from '@/components/locksmith/CTASection';
import { Phone, CheckCircle } from 'lucide-react';
import rekeyImage from '@/assets/residential-rekey.jpg';

const LockRekey = () => {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": window.location.origin },
      { "@type": "ListItem", "position": 2, "name": "Lock Rekeying", "item": `${window.location.origin}/lock-rekey-hollywood` }
    ]
  };

  return (
    <>
      <SEOHead
        title="Lock Rekeying in Hollywood, FL | Hollywood Locks & Unlock Service"
        description="Lock rekeying in Hollywood, FL. Licensed techs, same-day, transparent pricing. Call (954) 526-3310."
        canonical="/lock-rekey-hollywood"
        schema={breadcrumbSchema}
      />
      <div className="min-h-screen">
        <LocksmithNavbar />
        
        <main>
          <section className="bg-gradient-to-br from-primary/5 to-accent/5 py-12 lg:py-16">
            <div className="container-locksmith">
              <nav className="text-sm text-muted-foreground mb-6">
                <a href="/" className="hover:text-primary">Home</a> / <span className="text-foreground">Lock Rekeying</span>
              </nav>
              
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div>
                  <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
                    Professional Lock Rekeying Service
                  </h1>
                  
                  <p className="text-lg text-muted-foreground mb-6">
                    Change your locks without replacement. Perfect for new homeowners, after key loss, or when you need to control who has access to your property.
                  </p>

                  <a href="tel:+19545263310" className="btn-call mb-6 inline-flex">
                    <Phone className="w-5 h-5" />
                    Call (954) 526-3310
                  </a>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-accent" />
                      <span className="text-foreground">More Affordable Than Replacement</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-accent" />
                      <span className="text-foreground">Same-Day Service</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-accent" />
                      <span className="text-foreground">All Lock Types</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <img src={rekeyImage} alt="Lock rekeying service in Hollywood, FL — professional lock cylinder rekeying" className="rounded-xl shadow-lg" />
                </div>
              </div>
            </div>
          </section>

          <section className="py-16 lg:py-20">
            <div className="container-locksmith">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold text-foreground mb-6">What Is Lock Rekeying?</h2>
                <p className="text-muted-foreground mb-6">
                  Lock rekeying changes the internal pins in your existing lock so old keys no longer work. You get new keys that fit your existing hardware — faster and more affordable than full lock replacement. The lock stays the same; only the key combination changes.
                </p>
                
                <h3 className="text-2xl font-bold text-foreground mt-8 mb-4">When to Rekey Your Locks</h3>
                <ul className="space-y-3 text-muted-foreground mb-8">
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span><strong>New home or apartment:</strong> Previous owners, tenants, or contractors may have keys</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span><strong>Lost or stolen keys:</strong> Secure your property without replacing hardware</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span><strong>Tenant or employee turnover:</strong> Revoke access when people leave</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span><strong>After a break-in:</strong> Change locks immediately for safety</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span><strong>Master key setup:</strong> Create a system where one key opens multiple locks</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span><strong>Key simplification:</strong> Match multiple locks to work with the same key</span>
                  </li>
                </ul>

                <h3 className="text-2xl font-bold text-foreground mt-8 mb-4">Rekeying vs. Replacement</h3>
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  <div className="bg-accent/5 border border-accent/20 rounded-xl p-6">
                    <h4 className="text-xl font-bold text-foreground mb-3">Choose Rekeying When:</h4>
                    <ul className="space-y-2 text-muted-foreground">
                      <li>✓ Locks are in good condition</li>
                      <li>✓ You want to save money</li>
                      <li>✓ You need fast service</li>
                      <li>✓ You like your current hardware</li>
                      <li>✓ Security upgrade isn't needed</li>
                    </ul>
                  </div>
                  
                  <div className="bg-secondary/30 rounded-xl p-6">
                    <h4 className="text-xl font-bold text-foreground mb-3">Choose Replacement When:</h4>
                    <ul className="space-y-2 text-muted-foreground">
                      <li>✓ Locks are damaged or old</li>
                      <li>✓ You want a style change</li>
                      <li>✓ Upgrading to smart locks</li>
                      <li>✓ Need higher security grade</li>
                      <li>✓ Locks are incompatible</li>
                    </ul>
                  </div>
                </div>

                <div className="bg-primary/5 border border-primary/20 rounded-xl p-8">
                  <h3 className="text-2xl font-bold text-foreground mb-4">Our Rekeying Process</h3>
                  <ol className="space-y-3 text-muted-foreground">
                    <li><strong>1. Assessment:</strong> We inspect your locks to confirm they're rekeyable and in good condition</li>
                    <li><strong>2. Removal:</strong> We carefully remove the lock cylinder without damaging your door</li>
                    <li><strong>3. Pin replacement:</strong> We replace internal pins to match your new key combination</li>
                    <li><strong>4. Testing:</strong> We verify the new keys work smoothly and old keys no longer function</li>
                    <li><strong>5. Completion:</strong> You receive your new keys and we ensure everything operates perfectly</li>
                  </ol>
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

export default LockRekey;
