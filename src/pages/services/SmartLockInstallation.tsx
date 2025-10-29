import { LocksmithNavbar } from '@/components/locksmith/LocksmithNavbar';
import { LocksmithFooter } from '@/components/locksmith/LocksmithFooter';
import { SEOHead } from '@/components/locksmith/SEOHead';
import { CTASection } from '@/components/locksmith/CTASection';
import { Phone, CheckCircle } from 'lucide-react';
import smartLockImage from '@/assets/smart-lock.jpg';

const SmartLockInstallation = () => {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": window.location.origin },
      { "@type": "ListItem", "position": 2, "name": "Smart Lock Installation", "item": `${window.location.origin}/smart-lock-installation-hollywood` }
    ]
  };

  return (
    <>
      <SEOHead
        title="Smart Lock Installation in Hollywood, FL | Hollywood Locks & Unlock Service"
        description="Smart lock installation in Hollywood, FL. Licensed techs, same-day, transparent pricing. Call (954) 526-3310."
        canonical="/smart-lock-installation-hollywood"
        schema={breadcrumbSchema}
      />
      <div className="min-h-screen">
        <LocksmithNavbar />
        
        <main>
          <section className="bg-gradient-to-br from-primary/5 to-accent/5 py-12 lg:py-16">
            <div className="container-locksmith">
              <nav className="text-sm text-muted-foreground mb-6">
                <a href="/" className="hover:text-primary">Home</a> / <span className="text-foreground">Smart Lock Installation</span>
              </nav>
              
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div>
                  <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
                    Smart Lock Installation & Setup
                  </h1>
                  
                  <p className="text-lg text-muted-foreground mb-6">
                    Modern keyless entry systems. Control access with your smartphone for convenience and security. Professional installation and complete setup.
                  </p>

                  <a href="tel:+19545263310" className="btn-call mb-6 inline-flex">
                    <Phone className="w-5 h-5" />
                    Call (954) 526-3310
                  </a>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-accent" />
                      <span className="text-foreground">Smartphone Control</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-accent" />
                      <span className="text-foreground">Complete Setup & Training</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-accent" />
                      <span className="text-foreground">All Major Brands</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <img src={smartLockImage} alt="Smart lock installation in Hollywood, FL — keypad lock installation and testing" className="rounded-xl shadow-lg" />
                </div>
              </div>
            </div>
          </section>

          <section className="py-16 lg:py-20">
            <div className="container-locksmith">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold text-foreground mb-6">Upgrade to Smart Lock Technology</h2>
                <p className="text-muted-foreground mb-6">
                  Smart locks bring convenience and control to your home or business. Lock and unlock from anywhere, grant temporary access to guests, and never worry about lost keys again. We install, configure, and train you on all features.
                </p>
                
                <h3 className="text-2xl font-bold text-foreground mt-8 mb-4">Smart Lock Benefits</h3>
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  <div className="bg-white border border-border rounded-xl p-6">
                    <h4 className="text-lg font-bold text-foreground mb-3">Convenience</h4>
                    <ul className="space-y-2 text-muted-foreground text-sm">
                      <li>✓ Unlock with smartphone, code, or fingerprint</li>
                      <li>✓ No more fumbling for keys</li>
                      <li>✓ Auto-lock when you leave</li>
                      <li>✓ Grant access remotely</li>
                    </ul>
                  </div>
                  
                  <div className="bg-white border border-border rounded-xl p-6">
                    <h4 className="text-lg font-bold text-foreground mb-3">Security</h4>
                    <ul className="space-y-2 text-muted-foreground text-sm">
                      <li>✓ Activity logs show who entered when</li>
                      <li>✓ Alerts when door is opened</li>
                      <li>✓ Temporary codes for guests/workers</li>
                      <li>✓ Can't be picked like traditional locks</li>
                    </ul>
                  </div>
                  
                  <div className="bg-white border border-border rounded-xl p-6">
                    <h4 className="text-lg font-bold text-foreground mb-3">Access Control</h4>
                    <ul className="space-y-2 text-muted-foreground text-sm">
                      <li>✓ Create unique codes for family members</li>
                      <li>✓ One-time codes for deliveries</li>
                      <li>✓ Schedule-based access</li>
                      <li>✓ Delete codes instantly</li>
                    </ul>
                  </div>
                  
                  <div className="bg-white border border-border rounded-xl p-6">
                    <h4 className="text-lg font-bold text-foreground mb-3">Smart Home Integration</h4>
                    <ul className="space-y-2 text-muted-foreground text-sm">
                      <li>✓ Works with Alexa, Google Home</li>
                      <li>✓ Connect to Ring, Nest systems</li>
                      <li>✓ Create automation routines</li>
                      <li>✓ Voice control options</li>
                    </ul>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-foreground mt-8 mb-4">Popular Smart Lock Brands We Install</h3>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 mb-8 text-muted-foreground">
                  <div className="bg-secondary/30 rounded-lg p-4">
                    <h4 className="font-semibold text-foreground mb-1">August Smart Lock</h4>
                    <p className="text-sm">Works with existing deadbolt, easy retrofit</p>
                  </div>
                  <div className="bg-secondary/30 rounded-lg p-4">
                    <h4 className="font-semibold text-foreground mb-1">Schlage Encode</h4>
                    <p className="text-sm">WiFi-enabled, no hub needed</p>
                  </div>
                  <div className="bg-secondary/30 rounded-lg p-4">
                    <h4 className="font-semibold text-foreground mb-1">Yale Assure Lock</h4>
                    <p className="text-sm">Touchscreen keypad, multiple connectivity options</p>
                  </div>
                  <div className="bg-secondary/30 rounded-lg p-4">
                    <h4 className="font-semibold text-foreground mb-1">Kwikset Halo</h4>
                    <p className="text-sm">Affordable WiFi smart lock</p>
                  </div>
                  <div className="bg-secondary/30 rounded-lg p-4">
                    <h4 className="font-semibold text-foreground mb-1">Nest x Yale Lock</h4>
                    <p className="text-sm">Seamless integration with Google ecosystem</p>
                  </div>
                  <div className="bg-secondary/30 rounded-lg p-4">
                    <h4 className="font-semibold text-foreground mb-1">Level Lock</h4>
                    <p className="text-sm">Invisible smart lock, retains original look</p>
                  </div>
                </div>

                <div className="bg-primary/5 border border-primary/20 rounded-xl p-8 mb-8">
                  <h3 className="text-2xl font-bold text-foreground mb-4">Our Smart Lock Service Includes</h3>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-accent mt-1">•</span>
                      <span><strong>Consultation:</strong> Help you choose the right smart lock for your needs and door type</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-accent mt-1">•</span>
                      <span><strong>Professional installation:</strong> Properly mounted and aligned for smooth operation</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-accent mt-1">•</span>
                      <span><strong>Complete setup:</strong> Connect to WiFi, configure app, add users</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-accent mt-1">•</span>
                      <span><strong>Training:</strong> Walk you through all features and operation</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-accent mt-1">•</span>
                      <span><strong>Smart home integration:</strong> Connect to Alexa, Google Home, or other devices</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-accent mt-1">•</span>
                      <span><strong>Testing:</strong> Verify all functions work correctly before we leave</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-accent/5 border border-accent/20 rounded-xl p-8">
                  <h3 className="text-2xl font-bold text-foreground mb-4">Is Your Door Compatible?</h3>
                  <p className="text-muted-foreground mb-4">
                    Most standard residential doors work with smart locks, but some situations require special consideration:
                  </p>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• <strong>Door thickness:</strong> Most smart locks fit doors 1.375" to 1.75" thick</li>
                    <li>• <strong>Existing hole:</strong> Works with standard deadbolt preparation</li>
                    <li>• <strong>Door material:</strong> Wood, metal, and fiberglass doors all compatible</li>
                    <li>• <strong>Unique situations:</strong> We'll evaluate during consultation and recommend solutions</li>
                  </ul>
                  <p className="text-muted-foreground mt-4">
                    Call us to discuss your specific door and we'll recommend the best smart lock option.
                  </p>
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

export default SmartLockInstallation;
