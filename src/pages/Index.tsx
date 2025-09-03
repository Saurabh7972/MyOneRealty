import Navigation from '@/components/Navigation';
import { Link } from 'react-router-dom';
import PropertyCard from '@/components/PropertyCard';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import AnimateWords from '@/components/ui/animate-words';
import { ArrowRight, Award, Users, Star, Home } from 'lucide-react';
import heroImage from '@/assets/hero-luxury-villa.jpg';

const Index = () => {
  // Featured properties data
  const featuredProperties = [
    {
      id: '1',
      title: 'Akshar Altorios',
      location: 'Hadapsar, Pune',
      bedrooms: 5,
      bathrooms: 4,
      area: '4,200 sq ft',
      image: '/placeholder.svg',
      type: 'Villa',
      status: 'For Sale' as const
    },
    {
      id: '2',
      title: 'Nancy Hillview',
      location: 'Baner, Pune',
      bedrooms: 3,
      bathrooms: 3,
      area: '2,800 sq ft',
      image: '/placeholder.svg',
      type: 'Penthouse',
      status: 'For Sale' as const
    },
    {
      id: '3',
      title: 'Regency Astra',
      location: 'Baner, Pune',
      bedrooms: 6,
      bathrooms: 5,
      area: '5,500 sq ft',
      image: '/placeholder.svg',
      type: 'Estate',
      status: 'For Sale' as const
    }
  ];

  

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
  {/* Hero Section */}
      <section className="relative h-screen flex items-start md:items-center justify-center overflow-hidden pt-24">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Luxury Real Estate"
            className="w-full h-full object-cover"
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
          <div className="absolute inset-0 hero-overlay"></div>
        </div>
        
          <AnimateOnScroll className="relative z-10 text-center text-white max-w-4xl mx-auto px-4 sm:px-6">
            <Badge variant="secondary" className="mb-6 bg-white/10 text-white border-white/20">
              Premium Real Estate Services
            </Badge>
            <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6 leading-tight">
              <AnimateWords className="inline-block">Experience Luxury Living with </AnimateWords>
              <span className="text-gold-gradient inline-block text-4xl md:text-6xl">My One Realty</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90 leading-relaxed">
              Discover exceptional properties and unparalleled service in the world's most prestigious locations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90 px-8 py-4 text-lg font-medium min-h-[44px]"
                onClick={() => {
                  const el = document.getElementById('properties')
                  if (el) {
                    const nav = document.querySelector('nav') as HTMLElement | null
                    const navOffset = nav ? nav.offsetHeight : 0
                    const y = el.getBoundingClientRect().top + window.scrollY - navOffset
                    window.scrollTo({ top: y, behavior: 'smooth' })
                  }
                }}
              >
                Explore Properties
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </AnimateOnScroll>
      </section>

      

  {/* Featured Properties */}
  <section id="properties" className="py-20 scroll-mt-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4 bg-accent/10 text-accent">
              Featured Properties
            </Badge>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
              <AnimateWords>Exceptional Properties</AnimateWords>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Explore our handpicked selection of luxury properties in the most sought-after locations.
            </p>
          </div>

          <AnimateOnScroll>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {featuredProperties.map((property) => (
                <PropertyCard key={property.id} {...property} />
              ))}
            </div>
          </AnimateOnScroll>

          <div className="text-center">
            <Button asChild variant="outline" size="lg" className="btn-outline-gold">
              <Link to="/properties">
                View All Properties
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 bg-off-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge variant="secondary" className="mb-4 bg-accent/10 text-accent">
                About My One Reality
              </Badge>
              <h2 className="text-4xl font-serif font-bold mb-6">
                Redefining Luxury Real Estate
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                With over 15 years of experience in luxury real estate, My One Reality has established 
                itself as the premier destination for discerning buyers and sellers seeking exceptional 
                properties and unparalleled service.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Our team of seasoned professionals combines market expertise with a passion for luxury, 
                ensuring that every client receives personalized attention and achieves their real estate goals.
              </p>
              <Button className="btn-luxury">
                Learn More About Us
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <Card className="shadow-card">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-serif font-bold text-accent mb-2">15+</div>
                  <div className="text-sm text-muted-foreground">Years Experience</div>
                </CardContent>
              </Card>
              <Card className="shadow-card">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-serif font-bold text-accent mb-2">98%</div>
                  <div className="text-sm text-muted-foreground">Satisfaction Rate</div>
                </CardContent>
              </Card>
              <Card className="shadow-card">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-serif font-bold text-accent mb-2">$2B+</div>
                  <div className="text-sm text-muted-foreground">Properties Sold</div>
                </CardContent>
              </Card>
              <Card className="shadow-card">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-serif font-bold text-accent mb-2">24/7</div>
                  <div className="text-sm text-muted-foreground">Client Support</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-luxury-black text-white">
        <div className="container mx-auto px-6 text-center">
          <AnimateOnScroll>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 px-8 py-4 text-lg">
                <Link to="/properties">Start Your Search</Link>
              </Button>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </div>
  );
};

export default Index;
