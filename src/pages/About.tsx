import Navigation from '@/components/Navigation';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Award, Users, Target, Heart } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Award,
      title: 'Excellence',
      description: 'We strive for perfection in every property we showcase and every service we provide.'
    },
    {
      icon: Users,
      title: 'Trust',
      description: 'Building lasting relationships through transparency, honesty, and reliable service.'
    },
    {
      icon: Target,
      title: 'Innovation',
      description: 'Leveraging cutting-edge technology to enhance your real estate experience.'
    },
    {
      icon: Heart,
      title: 'Passion',
      description: 'Our love for luxury real estate drives us to exceed expectations every day.'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-b from-off-white to-background">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">
              About <span className="text-gold-gradient">My One Reality</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Redefining luxury real estate through exceptional service, 
              unparalleled expertise, and a commitment to making your property dreams reality.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-serif font-bold mb-6">Our Story</h2>
              <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                <p>
                  Founded with a vision to transform the luxury real estate landscape, 
                  My One Reality emerged from a simple belief: every client deserves 
                  exceptional service and access to the finest properties.
                </p>
                <p>
                  Since our inception, we've been dedicated to curating an exclusive 
                  portfolio of premium properties while building lasting relationships 
                  with our discerning clientele.
                </p>
                <p>
                  Our team of seasoned professionals brings decades of combined experience, 
                  ensuring that whether you're buying, selling, or investing, your journey 
                  with us is seamless and rewarding.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-gold/10 to-accent/5 rounded-2xl p-8 shadow-luxury">
                <div className="grid grid-cols-2 gap-6 text-center">
                  <div>
                    <div className="text-4xl font-serif font-bold text-accent mb-2">500+</div>
                    <div className="text-sm text-muted-foreground">Properties Sold</div>
                  </div>
                  <div>
                    <div className="text-4xl font-serif font-bold text-accent mb-2">15+</div>
                    <div className="text-sm text-muted-foreground">Years Experience</div>
                  </div>
                  <div>
                    <div className="text-4xl font-serif font-bold text-accent mb-2">98%</div>
                    <div className="text-sm text-muted-foreground">Client Satisfaction</div>
                  </div>
                  <div>
                    <div className="text-4xl font-serif font-bold text-accent mb-2">50+</div>
                    <div className="text-sm text-muted-foreground">Awards Won</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-off-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-serif font-bold mb-8">Our Mission</h2>
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              To provide unparalleled luxury real estate services that exceed expectations, 
              connecting discerning clients with exceptional properties while maintaining 
              the highest standards of integrity, professionalism, and innovation.
            </p>
            <Button className="btn-luxury">
              <Link to="/properties">Explore Our Properties</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold mb-4">Our Values</h2>
            <p className="text-lg text-muted-foreground">
              The principles that guide everything we do
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center border-0 shadow-card hover:shadow-luxury transition-luxury">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-8 h-8 text-accent" />
                  </div>
                  <h3 className="text-xl font-serif font-semibold mb-3">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-luxury-black text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-serif font-bold mb-4">Ready to Find Your Dream Property?</h2>
          <p className="text-xl text-white/80 mb-8">
            Let our experienced team help you discover the perfect luxury property.
          </p>
          <Button className="bg-accent text-accent-foreground hover:bg-accent/90 px-8 py-4 text-lg">
           <Link to="/contact">Contact Us Today</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default About;