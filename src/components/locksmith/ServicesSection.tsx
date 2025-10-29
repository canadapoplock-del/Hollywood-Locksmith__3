import { Link } from 'react-router-dom';
import { Home, Building2, Car, Lock, Shield, Smartphone, Clock, Key } from 'lucide-react';

const services = [
  {
    icon: Clock,
    title: 'Emergency Lockout',
    description: 'Locked out at home or work? Fast response 24/7 to get you back inside quickly and safely.',
    link: '/emergency-locksmith-hollywood',
  },
  {
    icon: Home,
    title: 'Residential Locksmith',
    description: 'Complete home security solutions including lock installation, repair, and rekeying services.',
    link: '/residential-locksmith-hollywood',
  },
  {
    icon: Building2,
    title: 'Commercial Locksmith',
    description: 'Secure your business with high-security locks, access control, and master key systems.',
    link: '/commercial-locksmith-hollywood',
  },
  {
    icon: Key,
    title: 'Lock Rekeying',
    description: 'Change your locks without replacement. Perfect for new homeowners or after key loss.',
    link: '/lock-rekey-hollywood',
  },
  {
    icon: Lock,
    title: 'Lock Replacement',
    description: 'Upgrade to modern, high-security locks for enhanced protection and peace of mind.',
    link: '/lock-replacement-hollywood',
  },
  {
    icon: Car,
    title: 'Car Lockout Service',
    description: 'Automotive locksmith experts. Keys locked in car? We unlock all makes and models.',
    link: '/car-lockout-hollywood',
  },
  {
    icon: Smartphone,
    title: 'Smart Lock Installation',
    description: 'Modern keyless entry systems. Control access with your smartphone for convenience.',
    link: '/smart-lock-installation-hollywood',
  },
  {
    icon: Shield,
    title: 'Security Upgrades',
    description: 'Comprehensive security assessments and upgrades to protect what matters most.',
    link: '/contact',
  },
];

export const ServicesSection = () => {
  return (
    <section id="services" className="py-16 lg:py-24 bg-white">
      <div className="container-locksmith">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Complete Locksmith Services in Hollywood, FL
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From emergency lockouts to security system installations, we handle all your lock and key needs with expert precision.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Link
                key={index}
                to={service.link}
                className="service-card group"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                  <Icon className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {service.title}
                </h3>
                <p className="text-muted-foreground">
                  {service.description}
                </p>
              </Link>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <a href="tel:+19545263310" className="btn-primary">
            Call (954) 526-3310 for Service
          </a>
        </div>
      </div>
    </section>
  );
};
