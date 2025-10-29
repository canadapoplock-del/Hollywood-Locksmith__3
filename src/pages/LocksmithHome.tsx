import { LocksmithNavbar } from '@/components/locksmith/LocksmithNavbar';
import { LocksmithHero } from '@/components/locksmith/LocksmithHero';
import { ServicesSection } from '@/components/locksmith/ServicesSection';
import { WhyChooseUs } from '@/components/locksmith/WhyChooseUs';
import { TestimonialsSection } from '@/components/locksmith/TestimonialsSection';
import { CTASection } from '@/components/locksmith/CTASection';
import { LocksmithFooter } from '@/components/locksmith/LocksmithFooter';
import { SEOHead } from '@/components/locksmith/SEOHead';

const LocksmithHome = () => {
  return (
    <>
      <SEOHead
        title="Locksmith Hollywood, FL | Hollywood Locks & Unlock Service | 24/7 Service"
        description="Need a locksmith in Hollywood? Emergency lockouts, rekey, repairs, fast dispatch. Call (954) 526-3310."
        canonical="/"
      />
      <div className="min-h-screen">
        <LocksmithNavbar />
        <main>
          <LocksmithHero />
          <ServicesSection />
          <WhyChooseUs />
          <TestimonialsSection />
          <CTASection />
        </main>
        <LocksmithFooter />
      </div>
    </>
  );
};

export default LocksmithHome;
