
import { Navigation } from "@/components/Navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const WhyChooseUs = () => {
  const reasons = [
    {
      title: "100% On-Time Project Delivery",
      description: "We pride ourselves on completing every project within the promised timeline. Our proven track record speaks for itself.",
      icon: "🕐"
    },
    {
      title: "Mivan & Modern Techniques",
      description: "Advanced construction technologies including Mivan shuttering and aluminum formwork for superior quality.",
      icon: "🏗️"
    },
    {
      title: "30+ Years of Experience",
      description: "Since 1986, we've been perfecting our craft and building trust with every project we complete.",
      icon: "📅"
    },
    {
      title: "Pune-Only Expertise",
      description: "Deep local knowledge and focused service area ensures we understand Pune's unique construction requirements.",
      icon: "🏙️"
    },
    {
      title: "End-to-End Construction Solutions",
      description: "Complete turnkey services from initial planning to final handover, handling every aspect of your project.",
      icon: "🔧"
    },
    {
      title: "Quality & Safety First",
      description: "Rigorous quality control and safety standards ensure every project meets the highest construction standards.",
      icon: "✅"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-24 pb-16">
        <div className="max-w-container mx-auto px-4">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4 border-golden/30 text-golden">
              Why National Construction
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-foreground via-golden to-foreground bg-clip-text text-transparent">
              Why Choose Us
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Discover what makes us Pune's most trusted high-rise construction company
            </p>
          </div>

          {/* Reasons Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {reasons.map((reason, index) => (
              <Card key={index} className="bg-card/50 border-golden/20 hover:border-golden/40 transition-all duration-300 group">
                <CardContent className="p-6">
                  <div className="text-4xl mb-4">{reason.icon}</div>
                  <h3 className="text-xl font-bold mb-3 text-golden group-hover:text-golden/80 transition-colors">
                    {reason.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {reason.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Statistics Section - Updated Happy Clients */}
          <div className="bg-card/30 border border-golden/20 rounded-lg p-8 mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center text-golden">Our Track Record</h2>
            <div className="grid md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-golden mb-2">10+</div>
                <p className="text-muted-foreground">Projects Completed</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-golden mb-2">100%</div>
                <p className="text-muted-foreground">On-Time Delivery</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-golden mb-2">30+</div>
                <p className="text-muted-foreground">Years Experience</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-golden mb-2">10+</div>
                <p className="text-muted-foreground">Happy Clients</p>
              </div>
            </div>
          </div>

          {/* Technologies Section - Updated with new technologies */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center text-golden">Advanced Technologies We Use</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="bg-card/50 border-golden/20">
                <CardContent className="p-6 text-center">
                  <h3 className="text-xl font-bold mb-3 text-golden">Mivan Shuttering</h3>
                  <p className="text-muted-foreground">
                    Aluminum formwork system for faster construction and superior surface finish.
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-card/50 border-golden/20">
                <CardContent className="p-6 text-center">
                  <h3 className="text-xl font-bold mb-3 text-golden">Green Buildings</h3>
                  <p className="text-muted-foreground">
                    Sustainable, eco-friendly construction practices for energy efficiency and long-term environmental benefits.
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-card/50 border-golden/20">
                <CardContent className="p-6 text-center">
                  <h3 className="text-xl font-bold mb-3 text-golden">Modular Construction Technology</h3>
                  <p className="text-muted-foreground">
                    Quick, scalable building using pre-fabricated components ensuring speed, safety, and cost-efficiency.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-6 text-golden">Ready to Experience the Difference?</h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join dozens of satisfied clients who chose National Construction for their high-rise projects. 
              Let us show you why we're Pune's most trusted construction company.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <a href="/contact">Get Your Free Quote</a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href="tel:+919822186599">Call: +91 9822186599</a>
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default WhyChooseUs;
