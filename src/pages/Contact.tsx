import { LocksmithNavbar } from '@/components/locksmith/LocksmithNavbar';
import { LocksmithFooter } from '@/components/locksmith/LocksmithFooter';
import { SEOHead } from '@/components/locksmith/SEOHead';
import { Phone, MapPin, Clock } from 'lucide-react';

const Contact = () => {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": window.location.origin
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Contact",
        "item": `${window.location.origin}/contact`
      }
    ]
  };

  return (
    <>
      <SEOHead
        title="Contact Us | Hollywood Locks & Unlock Service | Hollywood, FL"
        description="Contact Hollywood Locks & Unlock Service for fast locksmith services. Call (954) 526-3310 or visit us at 4901 Sheridan St, Hollywood, FL 33021."
        canonical="/contact"
        schema={breadcrumbSchema}
      />
      <div className="min-h-screen">
        <LocksmithNavbar />
        
        <main>
          {/* Hero Section */}
          <section className="bg-gradient-to-br from-primary/5 to-accent/5 py-12 lg:py-16">
            <div className="container-locksmith">
              <nav className="text-sm text-muted-foreground mb-6">
                <a href="/" className="hover:text-primary">Home</a> / <span className="text-foreground">Contact</span>
              </nav>
              <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
                Get in Touch
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl">
                Need locksmith services? We're here to help 24/7
              </p>
            </div>
          </section>

          {/* Contact Info Section */}
          <section className="py-16 lg:py-20">
            <div className="container-locksmith">
              <div className="grid lg:grid-cols-2 gap-12">
                {/* Contact Information */}
                <div>
                  <h2 className="text-3xl font-bold text-foreground mb-8">
                    Contact Information
                  </h2>
                  
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Phone className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-foreground mb-1">Phone</h3>
                        <a href="tel:+19545263310" className="text-xl text-accent hover:underline font-semibold">
                          (954) 526-3310
                        </a>
                        <p className="text-muted-foreground mt-1">Call us anytime for emergency services</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-foreground mb-1">Address</h3>
                        <p className="text-foreground">
                          4901 Sheridan St<br />
                          Hollywood, FL 33021
                        </p>
                        <a
                          href="https://maps.google.com/?q=4901+Sheridan+St,+Hollywood,+FL+33021"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-accent hover:underline mt-1 inline-block"
                        >
                          Get Directions →
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Clock className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-foreground mb-1">Hours</h3>
                        <p className="text-foreground font-semibold">24/7 Emergency Service</p>
                        <p className="text-muted-foreground mt-1">
                          Available every day of the year, including holidays
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-10 p-6 bg-secondary/30 rounded-xl">
                    <h3 className="text-xl font-bold text-foreground mb-3">Quick Response</h3>
                    <p className="text-muted-foreground mb-4">
                      For the fastest service, call us directly at <a href="tel:+19545263310" className="text-accent font-semibold hover:underline">(954) 526-3310</a>. 
                      We're standing by 24/7 for emergency lockouts and urgent locksmith needs.
                    </p>
                    <ul className="space-y-2 text-muted-foreground">
                      <li className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-accent rounded-full"></span>
                        Same-day service available
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-accent rounded-full"></span>
                        Free estimates on all services
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-accent rounded-full"></span>
                        No hidden fees or surprise charges
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Map */}
                <div>
                  <h2 className="text-3xl font-bold text-foreground mb-8">
                    Find Us
                  </h2>
                  <div className="rounded-xl overflow-hidden shadow-lg h-[500px]">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3585.8!2d-80.1676!3d26.0286!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88d9aba572bdfa59%3A0x0!2s4901%20Sheridan%20St%2C%20Hollywood%2C%20FL%2033021!5e0!3m2!1sen!2sus!4v1234567890"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Hollywood Locks & Unlock Service location map"
                    ></iframe>
                  </div>
                  <p className="mt-4 text-center text-muted-foreground">
                    Serving Hollywood Beach, ArtsPark at Young Circle, and all surrounding areas
                  </p>
                </div>
              </div>
            </div>
          </section>
        </main>

        <LocksmithFooter />
      </div>
    </>
  );
};

export default Contact;
