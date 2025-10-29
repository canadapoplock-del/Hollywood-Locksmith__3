import { LocksmithNavbar } from '@/components/locksmith/LocksmithNavbar';
import { LocksmithFooter } from '@/components/locksmith/LocksmithFooter';
import { SEOHead } from '@/components/locksmith/SEOHead';

const TermsOfService = () => {
  return (
    <>
      <SEOHead
        title="Terms of Service | Hollywood Locks & Unlock Service"
        description="Terms of Service for Hollywood Locks & Unlock Service. Read our service terms and conditions."
        canonical="/terms-of-service"
      />
      <div className="min-h-screen">
        <LocksmithNavbar />
        
        <main>
          <section className="py-16 lg:py-20">
            <div className="container-locksmith max-w-4xl">
              <h1 className="text-4xl font-bold text-foreground mb-8">Terms of Service</h1>
              
              <div className="prose prose-lg max-w-none">
                <p className="text-muted-foreground mb-6">
                  <strong>Effective Date:</strong> {new Date().toLocaleDateString()}
                </p>

                <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Agreement to Terms</h2>
                <p className="text-muted-foreground mb-4">
                  By using the services of Hollywood Locks & Unlock Service, you agree to these Terms of Service. If you do not agree with these terms, please do not use our services.
                </p>

                <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Services</h2>
                <p className="text-muted-foreground mb-4">
                  Hollywood Locks & Unlock Service provides professional locksmith services including, but not limited to: emergency lockouts, lock installation, lock rekeying, lock repair, key duplication, and security system installations.
                </p>

                <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Service Requests</h2>
                <p className="text-muted-foreground mb-4">
                  By requesting our services, you confirm that you are the legal owner or authorized representative of the property for which services are requested. We reserve the right to verify ownership or authorization before providing services.
                </p>

                <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Pricing and Payment</h2>
                <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-1">
                  <li>All prices are quoted upfront before work begins</li>
                  <li>Payment is due upon completion of service</li>
                  <li>We accept cash, credit cards, and debit cards</li>
                  <li>Emergency after-hours services may incur additional charges</li>
                  <li>Prices are subject to change based on scope of work</li>
                </ul>

                <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Warranty</h2>
                <p className="text-muted-foreground mb-4">
                  We warrant our workmanship for 90 days from the date of service. Hardware and parts are covered by manufacturer warranties. This warranty does not cover damage caused by misuse, abuse, or unauthorized modifications.
                </p>

                <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Liability</h2>
                <p className="text-muted-foreground mb-4">
                  Hollywood Locks & Unlock Service is fully licensed and insured. While we take utmost care in performing our services, we are not liable for any consequential or indirect damages. Our liability is limited to the cost of the service provided.
                </p>

                <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Cancellation</h2>
                <p className="text-muted-foreground mb-4">
                  Service appointments may be cancelled or rescheduled with at least 2 hours notice. Emergency service calls dispatched may incur a service call fee if cancelled after technician dispatch.
                </p>

                <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Emergency Services</h2>
                <p className="text-muted-foreground mb-4">
                  For emergency lockout services, we make every effort to respond quickly. Response times may vary based on location, traffic, and technician availability. We do not guarantee specific arrival times.
                </p>

                <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Contact Information</h2>
                <p className="text-muted-foreground">
                  <strong>Hollywood Locks & Unlock Service</strong><br />
                  4901 Sheridan St, Hollywood, FL 33021<br />
                  Phone: <a href="tel:+19545263310" className="text-accent hover:underline">(954) 526-3310</a>
                </p>

                <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Changes to Terms</h2>
                <p className="text-muted-foreground mb-4">
                  We reserve the right to modify these Terms of Service at any time. Continued use of our services after changes constitutes acceptance of the revised terms.
                </p>
              </div>
            </div>
          </section>
        </main>

        <LocksmithFooter />
      </div>
    </>
  );
};

export default TermsOfService;
