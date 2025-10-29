import { LocksmithNavbar } from '@/components/locksmith/LocksmithNavbar';
import { LocksmithFooter } from '@/components/locksmith/LocksmithFooter';
import { SEOHead } from '@/components/locksmith/SEOHead';
import { CTASection } from '@/components/locksmith/CTASection';
import { Phone, CheckCircle } from 'lucide-react';
import gateImage from '@/assets/gate-lock.jpg';

const LockReplacement = () => {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": window.location.origin },
      { "@type": "ListItem", "position": 2, "name": "Lock Replacement", "item": `${window.location.origin}/lock-replacement-hollywood` }
    ]
  };

  return (
    <>
      <SEOHead
        title="Lock Replacement in Hollywood, FL | Hollywood Locks & Unlock Service"
        description="Lock replacement in Hollywood, FL. Licensed techs, same-day, transparent pricing. Call (954) 526-3310."
        canonical="/lock-replacement-hollywood"
        schema={breadcrumbSchema}
      />
      <div className="min-h-screen">
        <LocksmithNavbar />
        
        <main>
          <section className="bg-gradient-to-br from-primary/5 to-accent/5 py-12 lg:py-16">
            <div className="container-locksmith">
              <nav className="text-sm text-muted-foreground mb-6">
                <a href="/" className="hover:text-primary">Home</a> / <span className="text-foreground">Lock Replacement</span>
              </nav>
              
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div>
                  <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
                    Professional Lock Replacement
                  </h1>
                  
                  <p className="text-lg text-muted-foreground mb-6">
                    Upgrade to modern, high-security locks for enhanced protection and peace of mind. We install quality locks for homes, businesses, and gates.
                  </p>

                  <a href="tel:+19545263310" className="btn-call mb-6 inline-flex">
                    <Phone className="w-5 h-5" />
                    Call (954) 526-3310
                  </a>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-accent" />
                      <span className="text-foreground">High-Security Options</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-accent" />
                      <span className="text-foreground">Professional Installation</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-accent" />
                      <span className="text-foreground">Warranty Included</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <img src={gateImage} alt="Lock replacement service in Hollywood, FL — gate lock installation" className="rounded-xl shadow-lg" />
                </div>
              </div>
            </div>
          </section>

          <section className="py-16 lg:py-20">
            <div className="container-locksmith">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold text-foreground mb-6">Expert Lock Replacement Services in Hollywood, FL</h2>
                <p className="text-muted-foreground mb-6">
                  Whether your locks are damaged, outdated, or you simply want to upgrade your security, we install high-quality locks that protect your property and provide reliable operation for years.
                </p>
                
                <h3 className="text-2xl font-bold text-foreground mt-8 mb-4">When to Replace Your Locks</h3>
                <ul className="space-y-3 text-muted-foreground mb-8">
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span><strong>Broken or damaged locks:</strong> Keys won't turn, locks stick, or hardware is cracked</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span><strong>Security upgrade:</strong> Switch to high-security or smart locks</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span><strong>After break-in:</strong> Replace compromised locks immediately</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span><strong>Style update:</strong> Match new door hardware to your home's aesthetic</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span><strong>Wear and age:</strong> Old locks become less secure over time</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span><strong>Gate and fence locks:</strong> Weather-damaged outdoor locks</span>
                  </li>
                </ul>

                <h3 className="text-2xl font-bold text-foreground mt-8 mb-4">Types of Locks We Install</h3>
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  <div className="bg-white border border-border rounded-xl p-6">
                    <h4 className="text-lg font-bold text-foreground mb-3">Residential Locks</h4>
                    <ul className="space-y-1 text-muted-foreground text-sm">
                      <li>• Deadbolts (single, double cylinder)</li>
                      <li>• Handle sets and lever locks</li>
                      <li>• Keypad and smart locks</li>
                      <li>• High-security residential locks</li>
                      <li>• Sliding door locks</li>
                    </ul>
                  </div>
                  
                  <div className="bg-white border border-border rounded-xl p-6">
                    <h4 className="text-lg font-bold text-foreground mb-3">Commercial Locks</h4>
                    <ul className="space-y-1 text-muted-foreground text-sm">
                      <li>• Commercial-grade deadbolts</li>
                      <li>• Panic bars and exit devices</li>
                      <li>• Access control systems</li>
                      <li>• Mortise locks</li>
                      <li>• Keypad entry systems</li>
                    </ul>
                  </div>
                  
                  <div className="bg-white border border-border rounded-xl p-6">
                    <h4 className="text-lg font-bold text-foreground mb-3">Specialty Locks</h4>
                    <ul className="space-y-1 text-muted-foreground text-sm">
                      <li>• Gate and fence locks</li>
                      <li>• Mailbox locks</li>
                      <li>• Cabinet and furniture locks</li>
                      <li>• Window locks</li>
                      <li>• Garage door locks</li>
                    </ul>
                  </div>
                  
                  <div className="bg-white border border-border rounded-xl p-6">
                    <h4 className="text-lg font-bold text-foreground mb-3">Smart & Keyless</h4>
                    <ul className="space-y-1 text-muted-foreground text-sm">
                      <li>• Bluetooth smart locks</li>
                      <li>• WiFi-enabled locks</li>
                      <li>• Touchscreen keypad locks</li>
                      <li>• Biometric locks</li>
                      <li>• Z-Wave compatible locks</li>
                    </ul>
                  </div>
                </div>

                <div className="bg-secondary/30 rounded-xl p-8">
                  <h3 className="text-2xl font-bold text-foreground mb-4">Why Choose Professional Installation?</h3>
                  <p className="text-muted-foreground mb-4">
                    Proper lock installation is crucial for security. Incorrectly installed locks can leave gaps, fail to align properly, or be easier to bypass. Our technicians ensure:
                  </p>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>✓ Perfect alignment for smooth operation</li>
                    <li>✓ Proper strike plate installation for strength</li>
                    <li>✓ Secure mounting with reinforced screws</li>
                    <li>✓ Testing to verify lock functions correctly</li>
                    <li>✓ Expert advice on lock grade and security features</li>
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

export default LockReplacement;
