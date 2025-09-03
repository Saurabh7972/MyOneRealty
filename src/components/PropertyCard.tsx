import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Bed, Bath, Square } from 'lucide-react';

interface PropertyCardProps {
  id: string;
  title: string;
  location: string;
  bedrooms: number;
  bathrooms: number;
  area: string;
  image: string;
  type: string;
  status?: 'For Sale' | 'For Rent' | 'Sold';
}

const PropertyCard = ({
  title,
  location,
  bedrooms,
  bathrooms,
  area,
  image,
  type,
  status = 'For Sale'
}: PropertyCardProps) => {
  return (
    <Card className="property-card overflow-hidden bg-card border-0 shadow-card">
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={title}
          className="property-image w-full h-64 object-cover transition-smooth"
        />
        <div className="absolute top-4 left-4 flex gap-2">
          <Badge variant="secondary" className="bg-background/90 text-foreground">
            {type}
          </Badge>
          {status && (
            <Badge 
              variant={status === 'Sold' ? 'destructive' : 'default'}
              className={status === 'For Sale' ? 'bg-accent text-accent-foreground' : ''}
            >
              {status}
            </Badge>
          )}
        </div>
      </div>
      
      <CardContent className="p-6">
        <div className="space-y-4">
          <div>
            <h3 className="text-xl font-serif font-semibold mb-2">{title}</h3>
            <div className="flex items-center text-muted-foreground text-sm">
              <MapPin className="w-4 h-4 mr-1" />
              {location}
            </div>
          </div>
          
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <div className="flex items-center gap-4">
              <div className="flex items-center">
                <Bed className="w-4 h-4 mr-1" />
                {bedrooms}
              </div>
              <div className="flex items-center">
                <Bath className="w-4 h-4 mr-1" />
                {bathrooms}
              </div>
              <div className="flex items-center">
                <Square className="w-4 h-4 mr-1" />
                {area}
              </div>
            </div>
          </div>
          
          <div className="pt-2 border-t">
            {/* <p className="text-2xl font-serif font-bold text-accent">{price}</p> */}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default PropertyCard;