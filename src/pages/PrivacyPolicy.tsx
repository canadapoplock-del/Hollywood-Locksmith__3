import { LocksmithNavbar } from '@/components/locksmith/LocksmithNavbar';
import { LocksmithFooter } from '@/components/locksmith/LocksmithFooter';
import { SEOHead } from '@/components/locksmith/SEOHead';

const PrivacyPolicy = () => {
  return (
    <>
      <SEOHead
        title="Privacy Policy | Hollywood Locks & Unlock Service"
        description="Privacy Policy for Hollywood Locks & Unlock Service. Learn how we collect, use, and protect your information."
        canonical="/privacy-policy"
      />
      <div className="min-h-screen">
        <LocksmithNavbar />
        
        <main>
          <section className="py-16 lg:py-20">
            <div className="container-locksmith max-w-4xl">
              <h1 className="text-4xl font-bold text-foreground mb-8">Privacy Policy</h1>
              
              <div className="prose prose-lg max-w-none">
                <p className="text-muted-foreground mb-6">
                  <strong>Effective Date:</strong> {new Date().toLocaleDateString()}
                </p>

                <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Introduction</h2>
                <p className="text-muted-foreground mb-4">
                  Hollywood Locks & Unlock Service ("we," "us," or "our") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you contact us or use our locksmith services.
                </p>

                <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Information We Collect</h2>
                <p className="text-muted-foreground mb-2">We may collect the following types of information:</p>
                <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-1">
                  <li>Contact information (name, phone number, email address)</li>
                  <li>Service address and location information</li>
                  <li>Service details and preferences</li>
                  <li>Payment information (processed securely)</li>
                  <li>Call recording for quality and training purposes</li>
                </ul>

                <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">How We Use Your Information</h2>
                <p className="text-muted-foreground mb-2">We use collected information for:</p>
                <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-1">
                  <li>Providing locksmith services</li>
                  <li>Scheduling appointments and dispatching technicians</li>
                  <li>Processing payments</li>
                  <li>Communicating about services and appointments</li>
                  <li>Improving our services</li>
                  <li>Complying with legal obligations</li>
                </ul>

                <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Information Sharing</h2>
                <p className="text-muted-foreground mb-4">
                  We do not sell, trade, or rent your personal information to third parties. We may share information with service providers who assist in our operations (payment processing, scheduling), who are bound by confidentiality agreements.
                </p>

                <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Data Security</h2>
                <p className="text-muted-foreground mb-4">
                  We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.
                </p>

                <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Your Rights</h2>
                <p className="text-muted-foreground mb-2">You have the right to:</p>
                <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-1">
                  <li>Access your personal information</li>
                  <li>Request correction of inaccurate information</li>
                  <li>Request deletion of your information (subject to legal requirements)</li>
                  <li>Opt-out of marketing communications</li>
                </ul>

                <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Contact Us</h2>
                <p className="text-muted-foreground mb-2">
                  For privacy-related questions or requests, contact us:
                </p>
                <p className="text-muted-foreground">
                  <strong>Hollywood Locks & Unlock Service</strong><br />
                  4901 Sheridan St, Hollywood, FL 33021<br />
                  Phone: <a href="tel:+19545263310" className="text-accent hover:underline">(954) 526-3310</a>
                </p>

                <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Changes to This Policy</h2>
                <p className="text-muted-foreground mb-4">
                  We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the effective date.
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

export default PrivacyPolicy;
