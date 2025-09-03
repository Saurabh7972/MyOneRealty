import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Search, MapPin, Calendar, Eye, Download } from 'lucide-react';

const Properties = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [locationFilter, setLocationFilter] = useState('all');

  // Project data for company showcase
  const featuredProjects = [
    {
      id: '1',
      name: 'Green Valley Residences',
      location: 'Beverly Hills, CA',
      status: 'Completed',
      description: 'A prestigious collection of 25 luxury villas featuring contemporary architecture, private gardens, and world-class amenities in the heart of Beverly Hills.',
      image: '/placeholder.svg',
      completionDate: 'March 2024',
      category: 'Residential'
    },
    {
      id: '2',
      name: 'Metropolitan Business Hub',
      location: 'Manhattan, NY',
      status: 'Ongoing',
      description: 'A 40-story commercial complex designed for modern businesses, featuring smart office spaces, retail outlets, and premium conference facilities.',
      image: '/placeholder.svg',
      completionDate: 'December 2024',
      category: 'Commercial'
    },
    {
      id: '3',
      name: 'Oceanfront Luxury Estates',
      location: 'Miami Beach, FL',
      status: 'Completed',
      description: 'Exclusive waterfront properties offering breathtaking ocean views, private beaches, and resort-style living in the most sought-after location.',
      image: '/placeholder.svg',
      completionDate: 'August 2023',
      category: 'Residential'
    }
  ];

  const allProjects = [
    ...featuredProjects,
    {
      id: '4',
      name: 'Skyline Tower',
      location: 'San Francisco, CA',
      status: 'Ongoing',
      description: 'A mixed-use development combining luxury residences with commercial spaces, offering panoramic city views and premium amenities.',
      image: '/placeholder.svg',
      completionDate: 'June 2025',
      category: 'Mixed-Use'
    },
    {
      id: '5',
      name: 'Heritage Park Villas',
      location: 'Chicago, IL',
      status: 'Completed',
      description: 'Thoughtfully designed family homes that blend traditional architecture with modern comforts, set within beautifully landscaped grounds.',
      image: '/placeholder.svg',
      completionDate: 'November 2023',
      category: 'Residential'
    },
    {
      id: '6',
      name: 'Urban Plaza Complex',
      location: 'Boston, MA',
      status: 'Ongoing',
      description: 'A vibrant mixed-use development featuring retail spaces, dining venues, and premium office locations in the city center.',
      image: '/placeholder.svg',
      completionDate: 'March 2025',
      category: 'Commercial'
    }
  ];

  const filteredProjects = allProjects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || project.status.toLowerCase() === statusFilter.toLowerCase();
    const matchesLocation = locationFilter === 'all' || 
                           project.location.toLowerCase().includes(locationFilter.toLowerCase());
    
    return matchesSearch && matchesStatus && matchesLocation;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-b from-off-white to-background">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">
              Our <span className="text-gold-gradient">Projects</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Discover our portfolio of exceptional developments that define luxury living and commercial excellence.
            </p>
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-8 border-b bg-background sticky top-20 z-40">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative max-w-sm">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search projects..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
        className="pl-10"
              />
            </div>

            {/* Filters */}
            <div className="flex gap-4 items-center">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-36">
                  <SelectValue placeholder="Project Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="ongoing">Ongoing</SelectItem>
                </SelectContent>
              </Select>

              <Select value={locationFilter} onValueChange={setLocationFilter}>
                <SelectTrigger className="w-36">
                  <SelectValue placeholder="Location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Locations</SelectItem>
                  <SelectItem value="california">California</SelectItem>
                  <SelectItem value="new york">New York</SelectItem>
                  <SelectItem value="florida">Florida</SelectItem>
                  <SelectItem value="illinois">Illinois</SelectItem>
                  <SelectItem value="massachusetts">Massachusetts</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold mb-4">Featured Projects</h2>
            <p className="text-lg text-muted-foreground">
              Showcasing our most prestigious developments
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {featuredProjects.map((project) => (
              <Card key={project.id} className="overflow-hidden bg-card border-0 shadow-card hover:shadow-luxury transition-luxury">
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-64 object-cover transition-smooth hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <Badge 
                      variant={project.status === 'Completed' ? 'default' : 'secondary'}
                      className={project.status === 'Completed' 
                        ? 'bg-luxury-green text-white' 
                        : 'bg-accent text-accent-foreground'
                      }
                    >
                      {project.status}
                    </Badge>
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-xl font-serif font-semibold mb-2">{project.name}</h3>
                      <div className="flex items-center text-muted-foreground text-sm mb-2">
                        <MapPin className="w-4 h-4 mr-1" />
                        {project.location}
                      </div>
                      <div className="flex items-center text-muted-foreground text-sm">
                        <Calendar className="w-4 h-4 mr-1" />
                        {project.status === 'Completed' ? 'Completed' : 'Expected'}: {project.completionDate}
                      </div>
                    </div>
                    
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {project.description}
                    </p>
                    
                    <div className="flex gap-2 pt-2">
                      <Button variant="outline" className="flex-1 group">
                        <Eye className="w-4 h-4 mr-2" />
                        View Details
                      </Button>
                      <Button variant="outline" className="flex-1 group">
                        <Download className="w-4 h-4 mr-2" />
                        Brochure
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* All Projects */}
      <section className="py-16 bg-off-white">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-serif font-bold">
              All Projects ({filteredProjects.length})
            </h2>
            <Select defaultValue="newest">
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest First</SelectItem>
                <SelectItem value="status">Status</SelectItem>
                <SelectItem value="location">Location</SelectItem>
                <SelectItem value="name">Name A-Z</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <Card key={project.id} className="overflow-hidden bg-card border-0 shadow-card hover:shadow-luxury hover:-translate-y-1 transition-luxury">
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-48 object-cover transition-smooth"
                  />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <Badge variant="secondary" className="bg-background/90 text-foreground text-xs">
                      {project.category}
                    </Badge>
                    <Badge 
                      variant={project.status === 'Completed' ? 'default' : 'secondary'}
                      className={project.status === 'Completed' 
                        ? 'bg-luxury-green text-white text-xs' 
                        : 'bg-accent text-accent-foreground text-xs'
                      }
                    >
                      {project.status}
                    </Badge>
                  </div>
                </div>
                
                <CardContent className="p-5">
                  <div className="space-y-3">
                    <div>
                      <h3 className="text-lg font-serif font-semibold mb-1">{project.name}</h3>
                      <div className="flex items-center text-muted-foreground text-sm mb-1">
                        <MapPin className="w-3 h-3 mr-1" />
                        {project.location}
                      </div>
                      <div className="flex items-center text-muted-foreground text-xs">
                        <Calendar className="w-3 h-3 mr-1" />
                        {project.completionDate}
                      </div>
                    </div>
                    
                    <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                      {project.description}
                    </p>
                    
                    <div className="flex gap-2 pt-2">
                      <Button variant="outline" size="sm" className="flex-1 text-xs">
                        <Eye className="w-3 h-3 mr-1" />
                        Details
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1 text-xs">
                        <Download className="w-3 h-3 mr-1" />
                        Brochure
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-luxury-green text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-serif font-bold mb-4">Interested in Our Projects?</h2>
          <p className="text-xl text-white/80 mb-8">
            Get in touch with our team to learn more about investment opportunities and available units.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="outline" className="border-white text-white hover:bg-white hover:text-luxury-green px-8 py-4 text-lg">
              <Link to="/contact">Contact Our Team</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Properties;