import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Maria Rodriguez',
    location: 'Hollywood Hills',
    service: 'Emergency Lockout',
    rating: 5,
    text: 'Locked myself out at 2 AM and they came within 30 minutes! Professional, fast, and fair pricing. Highly recommend.',
  },
  {
    name: 'David Chen',
    location: 'Downtown Hollywood',
    service: 'Commercial Lock Rekey',
    rating: 5,
    text: 'Rekeyed all our office locks after an employee left. Done same day with excellent service and competitive rates.',
  },
  {
    name: 'Jennifer Martinez',
    location: 'West Hollywood',
    service: 'Smart Lock Installation',
    rating: 5,
    text: 'Installed smart locks on all our doors. Technician was knowledgeable, explained everything clearly. Love the convenience!',
  },
  {
    name: 'Robert Johnson',
    location: 'Near ArtsPark',
    service: 'Lock Replacement',
    rating: 5,
    text: 'Replaced old locks with high-security deadbolts. Fast, professional service. Feel much safer now. Great experience!',
  },
];

export const TestimonialsSection = () => {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container-locksmith">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            What Our Customers Say
          </h2>
          <p className="text-lg text-muted-foreground">
            Real reviews from real customers across Hollywood, FL
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-secondary/20 rounded-xl p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex gap-1 mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-foreground mb-4">"{testimonial.text}"</p>
              <div className="border-t border-border pt-4">
                <p className="font-semibold text-foreground">{testimonial.name}</p>
                <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                <p className="text-sm text-primary mt-1">{testimonial.service}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a href="tel:+19545263310" className="btn-primary">
            Experience Our Service — Call Now
          </a>
        </div>
      </div>
    </section>
  );
};
