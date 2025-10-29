import { Shield, Clock, DollarSign, Award, Users, Wrench } from 'lucide-react';

const features = [
  {
    icon: Clock,
    title: '24/7 Emergency Service',
    description: 'Available round the clock for urgent lockout situations and security emergencies.',
  },
  {
    icon: Shield,
    title: 'Licensed & Insured',
    description: 'Fully licensed, bonded, and insured for your protection and peace of mind.',
  },
  {
    icon: DollarSign,
    title: 'Upfront Pricing',
    description: 'Transparent quotes with no hidden fees. You know the cost before we start.',
  },
  {
    icon: Award,
    title: 'Expert Technicians',
    description: 'Highly trained professionals with years of experience in all locksmith services.',
  },
  {
    icon: Users,
    title: 'Customer Satisfaction',
    description: 'Hundreds of satisfied customers across Hollywood and surrounding areas.',
  },
  {
    icon: Wrench,
    title: 'Modern Equipment',
    description: 'Latest tools and technology to handle any lock, from traditional to smart systems.',
  },
];

export const WhyChooseUs = () => {
  return (
    <section className="py-16 lg:py-24 bg-secondary/30">
      <div className="container-locksmith">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Why Choose Hollywood Locks & Unlock Service?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We're Hollywood's trusted locksmith for a reason — professional service, fast response, and honest pricing.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="bg-white rounded-xl p-6 shadow-sm">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
