import { LocksmithNavbar } from '@/components/locksmith/LocksmithNavbar';
import { LocksmithFooter } from '@/components/locksmith/LocksmithFooter';
import { SEOHead } from '@/components/locksmith/SEOHead';
import { CTASection } from '@/components/locksmith/CTASection';
import { Phone, CheckCircle } from 'lucide-react';
import carImage from '@/assets/car-lockout.jpg';

const CarLockout = () => {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": window.location.origin },
      { "@type": "ListItem", "position": 2, "name": "Car Lockout Service", "item": `${window.location.origin}/car-lockout-hollywood` }
    ]
  };

  return (
    <>
      <SEOHead
        title="Car Lockout Service in Hollywood, FL | Hollywood Locks & Unlock Service"
        description="Car lockout service in Hollywood, FL. Licensed techs, same-day, transparent pricing. Call (954) 526-3310."
        canonical="/car-lockout-hollywood"
        schema={breadcrumbSchema}
      />
      <div className="min-h-screen">
        <LocksmithNavbar />
        
        <main>
          <section className="bg-gradient-to-br from-primary/5 to-accent/5 py-12 lg:py-16">
            <div className="container-locksmith">
              <nav className="text-sm text-muted-foreground mb-6">
                <a href="/" className="hover:text-primary">Home</a> / <span className="text-foreground">Car Lockout Service</span>
              </nav>
              
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="badge-trust">24/7 Available</span>
                    <span className="badge-trust">All Makes & Models</span>
                  </div>
                  
                  <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
                    Fast Car Lockout Service
                  </h1>
                  
                  <p className="text-lg text-muted-foreground mb-6">
                    Keys locked in car? We unlock all makes and models quickly and safely without damage. Fast response across Hollywood, FL.
                  </p>

                  <a href="tel:+19545263310" className="btn-call mb-6 inline-flex">
                    <Phone className="w-5 h-5" />
                    Call Now: (954) 526-3310
                  </a>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-accent" />
                      <span className="text-foreground">Fast Mobile Service</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-accent" />
                      <span className="text-foreground">No Damage to Vehicle</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-accent" />
                      <span className="text-foreground">Key Cutting Available</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <img src={carImage} alt="Car lockout service in Hollywood, FL — automotive locksmith unlocking vehicle" className="rounded-xl shadow-lg" />
                </div>
              </div>
            </div>
          </section>

          <section className="py-16 lg:py-20">
            <div className="container-locksmith">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold text-foreground mb-6">Professional Automotive Locksmith Services</h2>
                <p className="text-muted-foreground mb-6">
                  Locked your keys in the car? We arrive quickly with professional tools to unlock your vehicle without scratches, dents, or damage. Our technicians are trained on modern vehicles with advanced locking systems.
                </p>
                
                <h3 className="text-2xl font-bold text-foreground mt-8 mb-4">Our Automotive Services</h3>
                <ul className="space-y-3 text-muted-foreground mb-8">
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span><strong>Car lockout service:</strong> Keys locked inside — fast unlock without damage</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span><strong>Trunk opening:</strong> Access locked trunk with keys inside</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span><strong>Car key cutting:</strong> Duplicate or replacement keys on-site</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span><strong>Ignition repair:</strong> Fix stuck or broken ignitions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span><strong>Key extraction:</strong> Remove broken keys from locks or ignition</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span><strong>Transponder key programming:</strong> Program chip keys for modern vehicles</span>
                  </li>
                </ul>

                <div className="bg-accent/5 border border-accent/20 rounded-xl p-8 mb-8">
                  <h3 className="text-2xl font-bold text-foreground mb-4">We Service All Vehicles</h3>
                  <div className="grid sm:grid-cols-3 gap-4 text-muted-foreground">
                    <div>
                      <h4 className="font-semibold text-foreground mb-2">Domestic Brands</h4>
                      <ul className="space-y-1 text-sm">
                        <li>• Ford</li>
                        <li>• Chevrolet</li>
                        <li>• Dodge</li>
                        <li>• Jeep</li>
                        <li>• GMC</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-2">Import Brands</h4>
                      <ul className="space-y-1 text-sm">
                        <li>• Honda</li>
                        <li>• Toyota</li>
                        <li>• Nissan</li>
                        <li>• Hyundai</li>
                        <li>• Kia</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-2">Luxury Brands</h4>
                      <ul className="space-y-1 text-sm">
                        <li>• BMW</li>
                        <li>• Mercedes</li>
                        <li>• Audi</li>
                        <li>• Lexus</li>
                        <li>• Acura</li>
                      </ul>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mt-4">
                    Plus many more makes and models including European, Asian, and exotic vehicles.
                  </p>
                </div>

                <div className="bg-secondary/30 rounded-xl p-8">
                  <h3 className="text-2xl font-bold text-foreground mb-4">What to Do If You're Locked Out of Your Car</h3>
                  <ol className="space-y-3 text-muted-foreground">
                    <li><strong>1. Stay calm and safe:</strong> Move to a safe location away from traffic</li>
                    <li><strong>2. Call us immediately:</strong> Dial (954) 526-3310 for fast dispatch</li>
                    <li><strong>3. Wait in a safe spot:</strong> Stay near your vehicle in a visible, safe area</li>
                    <li><strong>4. Don't break windows:</strong> Professional unlock is faster and less expensive</li>
                    <li><strong>5. Have your ID ready:</strong> We'll verify ownership before unlocking</li>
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

export default CarLockout;
