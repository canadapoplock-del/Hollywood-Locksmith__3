import { Phone } from 'lucide-react';

export const CTASection = () => {
  return (
    <section className="py-16 lg:py-20 bg-gradient-to-br from-primary to-primary/80">
      <div className="container-locksmith text-center">
        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
          Need a Locksmith Right Now?
        </h2>
        <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
          We're ready to help 24/7. Fast response times, professional service, 
          and upfront pricing you can trust.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="tel:+19545263310"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 text-lg font-bold text-primary bg-white hover:bg-gray-50 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            <Phone className="w-5 h-5" />
            Call (954) 526-3310
          </a>
          <a
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-transparent border-2 border-white hover:bg-white hover:text-primary rounded-lg transition-all duration-200"
          >
            Request Free Estimate
          </a>
        </div>
        <p className="mt-6 text-white/80">
          Same-day service available • Licensed & insured • No hidden fees
        </p>
      </div>
    </section>
  );
};
