import { LocksmithNavbar } from '@/components/locksmith/LocksmithNavbar';
import { LocksmithFooter } from '@/components/locksmith/LocksmithFooter';
import { SEOHead } from '@/components/locksmith/SEOHead';
import { CTASection } from '@/components/locksmith/CTASection';
import { Shield, Users, Award, Clock } from 'lucide-react';
import technicianImage from '@/assets/technician-portrait.jpg';

const About = () => {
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
        "name": "About Us",
        "item": `${window.location.origin}/about`
      }
    ]
  };

  return (
    <>
      <SEOHead
        title="About Us | Hollywood Locks & Unlock Service | Hollywood, FL"
        description="Learn about Hollywood Locks & Unlock Service — Hollywood's trusted locksmith since years. Licensed, insured, and committed to exceptional service."
        canonical="/about"
        schema={breadcrumbSchema}
      />
      <div className="min-h-screen">
        <LocksmithNavbar />
        
        <main>
          {/* Hero Section */}
          <section className="bg-gradient-to-br from-primary/5 to-accent/5 py-12 lg:py-16">
            <div className="container-locksmith">
              <nav className="text-sm text-muted-foreground mb-6">
                <a href="/" className="hover:text-primary">Home</a> / <span className="text-foreground">About Us</span>
              </nav>
              <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
                About Hollywood Locks & Unlock Service
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl">
                Your trusted partner for all locksmith services in Hollywood, FL
              </p>
            </div>
          </section>

          {/* Story Section */}
          <section className="py-16 lg:py-20">
            <div className="container-locksmith">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-3xl font-bold text-foreground mb-6">
                    Hollywood's Most Reliable Locksmith Service
                  </h2>
                  <div className="prose prose-lg">
                    <p className="text-muted-foreground mb-4">
                      Hollywood Locks & Unlock Service has been serving the Hollywood, FL community with professional, 
                      reliable locksmith services. We're proud to be the go-to choice for residential, commercial, 
                      and automotive locksmith needs.
                    </p>
                    <p className="text-muted-foreground mb-4">
                      Our mission is simple: provide fast, honest, and professional locksmith services that our 
                      customers can depend on, day or night. Whether you're locked out, need to upgrade your security, 
                      or require emergency services, we're here to help.
                    </p>
                    <p className="text-muted-foreground">
                      Located at 4901 Sheridan St, we serve Hollywood Beach Broadwalk, ArtsPark at Young Circle, 
                      and all surrounding neighborhoods with the same commitment to excellence.
                    </p>
                  </div>
                </div>
                <div>
                  <img
                    src={technicianImage}
                    alt="Professional locksmith technician from Hollywood Locks & Unlock Service"
                    className="rounded-xl shadow-lg w-full h-auto"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Values Section */}
          <section className="py-16 lg:py-20 bg-secondary/30">
            <div className="container-locksmith">
              <div className="text-center mb-12">
                <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                  Why Customers Trust Us
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Our commitment to quality, integrity, and customer satisfaction sets us apart
                </p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="bg-white rounded-xl p-6 text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Shield className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Licensed & Insured</h3>
                  <p className="text-muted-foreground">
                    Fully licensed, bonded, and insured for your complete protection and peace of mind
                  </p>
                </div>

                <div className="bg-white rounded-xl p-6 text-center">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Clock className="w-8 h-8 text-accent" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">24/7 Availability</h3>
                  <p className="text-muted-foreground">
                    Emergency services available around the clock, including weekends and holidays
                  </p>
                </div>

                <div className="bg-white rounded-xl p-6 text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Award className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Expert Technicians</h3>
                  <p className="text-muted-foreground">
                    Highly trained professionals with extensive experience in all locksmith services
                  </p>
                </div>

                <div className="bg-white rounded-xl p-6 text-center">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-8 h-8 text-accent" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Customer First</h3>
                  <p className="text-muted-foreground">
                    Transparent pricing, honest service, and a satisfaction guarantee on all work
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

export default About;
