
import { Navigation } from "@/components/Navigation";
import { HeroSection } from "@/components/ui/hero-section";
import { Icons } from "@/components/ui/icons";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main>
        <HeroSection
          badge={{
            text: "Pune's Trusted Construction Company Since 1986",
            action: {
              text: "Learn more",
              href: "/about",
            },
          }}
          title="Building High-Rise Dreams, On Time, Every Time"
          description="Pune's leading high-rise construction specialists. From residential towers to commercial complexes, we deliver exceptional projects with precision, quality, and guaranteed timely completion."
          actions={[
            {
              text: "Get a Quote",
              href: "/contact",
              variant: "default",
            },
            {
              text: "Call our Expert",
              href: "tel:+919822186599",
              variant: "outline",
              icon: <Icons.phone className="h-5 w-5" />,
            },
          ]}
        />

        {/* Quick Stats Section - Updated Projects Completed */}
        <section className="py-16 bg-card/30">
          <div className="max-w-container mx-auto px-4">
            <div className="grid md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-golden mb-2">30+</div>
                <p className="text-muted-foreground">Years of Excellence</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-golden mb-2">10+</div>
                <p className="text-muted-foreground">Projects Completed</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-golden mb-2">100%</div>
                <p className="text-muted-foreground">On-Time Delivery</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-golden mb-2">24/7</div>
                <p className="text-muted-foreground">Project Support</p>
              </div>
            </div>
          </div>
        </section>

        {/* Services Preview */}
        <section className="py-16">
          <div className="max-w-container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-5xl font-bold mb-4 text-golden">Our Expertise</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Specialized high-rise construction services exclusively for Pune projects
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-card/50 border-golden/20 hover:border-golden/40 transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <div className="text-4xl mb-4">🏢</div>
                  <h3 className="font-bold mb-2 text-golden">High-Rise Residential</h3>
                  <p className="text-sm text-muted-foreground">Luxury apartments and residential towers</p>
                </CardContent>
              </Card>
              <Card className="bg-card/50 border-golden/20 hover:border-golden/40 transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <div className="text-4xl mb-4">🏬</div>
                  <h3 className="font-bold mb-2 text-golden">Commercial Projects</h3>
                  <p className="text-sm text-muted-foreground">Office complexes and commercial buildings</p>
                </CardContent>
              </Card>
              <Card className="bg-card/50 border-golden/20 hover:border-golden/40 transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <div className="text-4xl mb-4">🔧</div>
                  <h3 className="font-bold mb-2 text-golden">Turnkey Solutions</h3>
                  <p className="text-sm text-muted-foreground">Complete project management and execution</p>
                </CardContent>
              </Card>
              <Card className="bg-card/50 border-golden/20 hover:border-golden/40 transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <div className="text-4xl mb-4">⚡</div>
                  <h3 className="font-bold mb-2 text-golden">Advanced Technology</h3>
                  <p className="text-sm text-muted-foreground">Mivan shuttering and modern techniques</p>
                </CardContent>
              </Card>
            </div>

            <div className="text-center mt-8">
              <Button size="lg" asChild>
                <a href="/services">View All Services</a>
              </Button>
            </div>
          </div>
        </section>

        {/* Why Choose Us Preview */}
        <section className="py-16 bg-card/30">
          <div className="max-w-container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-5xl font-bold mb-4 text-golden">Why National Construction?</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Three decades of trust, innovation, and excellence in Pune's construction industry
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-6xl mb-4">🕐</div>
                <h3 className="text-xl font-bold mb-3 text-golden">Always On Time</h3>
                <p className="text-muted-foreground">
                  100% track record of completing projects within promised timelines
                </p>
              </div>
              <div className="text-center">
                <div className="text-6xl mb-4">🏗️</div>
                <h3 className="text-xl font-bold mb-3 text-golden">Advanced Technology</h3>
                <p className="text-muted-foreground">
                  Mivan shuttering, aluminum formwork, and modern construction techniques
                </p>
              </div>
              <div className="text-center">
                <div className="text-6xl mb-4">🏙️</div>
                <h3 className="text-xl font-bold mb-3 text-golden">Pune Experts</h3>
                <p className="text-muted-foreground">
                  Deep local knowledge and focused expertise in Pune's construction landscape
                </p>
              </div>
            </div>

            <div className="text-center mt-8">
              <Button variant="outline" size="lg" asChild>
                <a href="/why-choose-us">Learn More About Us</a>
              </Button>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16">
          <div className="max-w-container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-golden">
              Ready to Start Your High-Rise Project?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Contact Pune's most trusted construction company today. Our team is ready to discuss 
              your project requirements and provide a detailed consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <a href="/contact">Get Free Consultation</a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href="tel:+919822186599">Call: +91 9822186599</a>
              </Button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer - Updated logo */}
      <footer className="bg-card/50 border-t border-golden/20 py-12">
        <div className="max-w-container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <img 
                  src="/lovable-uploads/b5b43fad-f537-48c7-8868-8a24b3abf725.png?auto=format&q=80" 
                  alt="National Construction Logo" 
                  className="h-6 w-6"
                  loading="lazy"
                />
                <span className="font-bold text-golden">National Construction</span>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Pune's High-Rise Construction Experts Since 1986
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-golden">Quick Links</h4>
              <div className="space-y-2 text-sm">
                <a href="/" className="block text-muted-foreground hover:text-golden transition-colors">Home</a>
                <a href="/about" className="block text-muted-foreground hover:text-golden transition-colors">About</a>
                <a href="/services" className="block text-muted-foreground hover:text-golden transition-colors">Services</a>
                <a href="/projects" className="block text-muted-foreground hover:text-golden transition-colors">Projects</a>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-golden">Services</h4>
              <div className="space-y-2 text-sm">
                <p className="text-muted-foreground">High-Rise Residential</p>
                <p className="text-muted-foreground">Commercial Projects</p>
                <p className="text-muted-foreground">Turnkey Solutions</p>
                <p className="text-muted-foreground">Advanced Technology</p>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-golden">Contact</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>📧 thenationalconstruction@gmail.com</p>
                <p>📞 +91 9822186599</p>
                <p>📍 Kondhwa, Pune-411048</p>
              </div>
            </div>
          </div>
          <div className="border-t border-golden/20 mt-8 pt-8 text-center">
            <p className="text-sm text-muted-foreground">
              © 2024 National Construction. All rights reserved. | Pune's High-Rise Construction Experts Since 1986.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
