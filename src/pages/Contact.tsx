import Navigation from '@/components/Navigation';
import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  MapPin, 
  Phone, 
  Mail, 
  MessageCircle,
  Clock,
  Facebook,
  Twitter,
  Instagram,
  Linkedin
} from 'lucide-react';

const Contact = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0 });
  }, [])

  function handleContactAction(action: string, details: string[]) {
    const lower = action.toLowerCase()
    if (lower.includes('direc')) {
      // build address from details
      const address = details.join(', ')
      const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`
      window.open(mapsUrl, '_blank')
      return
    }

    if (lower.includes('call')) {
      const phone = details.find(d => /\+?\d[\d\s()-]{4,}/.test(d)) || details[0]
      window.location.href = `tel:${phone.replace(/\s+/g, '')}`
      return
    }

    if (lower.includes('email') || lower.includes('send email')) {
      const email = details.find(d => d.includes('@')) || details[0]

      // Let user choose provider using a simple native prompt flow.
      // First ask if they want Gmail, otherwise offer other options.
      const useGmail = window.confirm('Open compose in Gmail? OK = Gmail, Cancel = Choose other')
      if (useGmail) {
        const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
          email
        )}`
        const opened = window.open(gmailUrl, '_blank')
        if (!opened) window.location.href = `mailto:${email}`
        return
      }

      const choice = window.prompt('Type provider: gmail | outlook | yahoo | default', 'default')
      const provider = (choice || 'default').toLowerCase()
      if (provider.includes('outlook')) {
        const outlookUrl = `https://outlook.live.com/owa/?path=/mail/action/compose&to=${encodeURIComponent(
          email
        )}`
        const opened = window.open(outlookUrl, '_blank')
        if (!opened) window.location.href = `mailto:${email}`
        return
      }

      if (provider.includes('yahoo')) {
        const yahooUrl = `https://mail.yahoo.com/d/compose?to=${encodeURIComponent(email)}`
        const opened = window.open(yahooUrl, '_blank')
        if (!opened) window.location.href = `mailto:${email}`
        return
      }

      // default: use mailto
      window.location.href = `mailto:${email}`
      return
    }

    // default: no-op (could open calendar or other link)
    console.log('Action clicked:', action, details)
  }
  const contactInfo = [
    {
      icon: MapPin,
      title: 'Visit Our Office',
      details: ['4th Floor, ASHWAT', 'PASHAN, PUNE- 411021'],
      action: 'Get Directions'
    },
    {
      icon: Phone,
      title: 'Call Us',
      details: ['+91 9270252611'],
      action: 'Call Now'
    },
    {
      icon: Mail,
      title: 'Email Us',
      details: ['info@myonerealty.com'],
      action: 'Send Email'
    },
    {
      icon: Clock,
      title: 'Office Hours',
      details: ['Mon - Fri: 9:00 AM - 7:00 PM', 'Sat - Sun: 10:00 AM - 5:00 PM'],
      action: 'View Calendar'
    }
  ];

  const socialLinks = [
    { icon: Facebook, name: 'Facebook', href: '#' },
    { icon: Twitter, name: 'Twitter', href: '#' },
    { icon: Instagram, name: 'Instagram', href: '#' },
    { icon: Linkedin, name: 'LinkedIn', href: '#' }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-b from-off-white to-background">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">
              Get In <span className="text-gold-gradient">Touch</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Ready to find your dream property? Our luxury real estate experts are here to help you 
              every step of the way.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <div className="mb-8">
                <h2 className="text-3xl font-serif font-bold mb-4">Send us a Message</h2>
                <p className="text-muted-foreground">
                  Fill out the form below and we'll get back to you within 24 hours.
                </p>
              </div>

              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium mb-2">
                      First Name *
                    </label>
                    <Input id="firstName" placeholder="John" required />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium mb-2">
                      Last Name *
                    </label>
                    <Input id="lastName" placeholder="Doe" required />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    Email Address *
                  </label>
                  <Input id="email" type="email" placeholder="john@example.com" required />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium mb-2">
                    Phone Number *
                  </label>
                  <Input id="phone" type="tel" placeholder="+1 (555) 123-4567" required />
                </div>

                <div>
                  <label htmlFor="interest" className="block text-sm font-medium mb-2">
                    I'm interested in
                  </label>
                  <select 
                    id="interest" 
                    className="w-full px-3 py-2 border border-input rounded-md bg-background"
                  >
                    <option value="">Select an option</option>
                    <option value="buying">Buying a Property</option>
                    <option value="selling">Selling a Property</option>
                    <option value="renting">Renting</option>
                    <option value="investment">Investment Opportunities</option>
                    <option value="consultation">General Consultation</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Message
                  </label>
                  <Textarea 
                    id="message" 
                    placeholder="Tell us about your requirements..."
                    className="min-h-[120px]"
                  />
                </div>

                <Button className="w-full btn-luxury">
                  Send Message
                </Button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-6">
              <div className="mb-8">
                <h2 className="text-3xl font-serif font-bold mb-4">Contact Information</h2>
                <p className="text-muted-foreground">
                  Multiple ways to reach us for your convenience.
                </p>
              </div>

              {contactInfo.map((info, index) => (
                <Card key={index} className="border-0 shadow-card hover:shadow-luxury transition-luxury">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <info.icon className="w-6 h-6 text-accent" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-serif font-semibold mb-2">{info.title}</h3>
                        <div className="space-y-1 mb-3">
                          {info.details.map((detail, detailIndex) => (
                            <p key={detailIndex} className="text-muted-foreground">{detail}</p>
                          ))}
                        </div>
                        <Button variant="outline" size="sm" onClick={() => handleContactAction(info.action, info.details)}>
                          {info.action}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {/* WhatsApp Button */}
              <Card className="border-0 shadow-card bg-green-50 border-green-200">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                      <MessageCircle className="w-6 h-6 text-green-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-serif font-semibold mb-1">WhatsApp Chat</h3>
                      <p className="text-muted-foreground text-sm mb-3">
                        Get instant responses to your queries
                      </p>
                      <Button className="bg-green-600 hover:bg-green-700 text-white">
                        Chat on WhatsApp
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Social Media */}
              <Card className="border-0 shadow-card">
                <CardHeader>
                  <CardTitle className="text-lg font-serif">Follow Us</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex space-x-4">
                    {socialLinks.map((social, index) => (
                      <a
                        key={index}
                        href={social.href}
                        className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center text-accent hover:bg-accent hover:text-white transition-smooth"
                        aria-label={social.name}
                      >
                        <social.icon className="w-5 h-5" />
                      </a>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-off-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-serif font-bold mb-4">Visit Our Office</h2>
            <p className="text-lg text-muted-foreground">
              Located in the heart of Pashan
            </p>
          </div>
          
          <div className="bg-muted rounded-2xl h-96 flex items-center justify-center">
            <div className="text-center text-muted-foreground">
              <MapPin className="w-16 h-16 mx-auto mb-4" />
              <p>Interactive Google Map</p>
              <p className="text-sm">4th Floor ASHWAT, PASHAN, PUNE 411021</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-luxury-black text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-serif font-bold mb-4">Ready to Start Your Journey?</h2>
          <p className="text-xl text-gold/80 mb-8">
            Schedule a consultation with our luxury real estate experts today.
          </p>
          <Button className="bg-accent text-accent-foreground hover:bg-accent/90 px-8 py-4 text-lg">
            Schedule Consultation
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Contact;