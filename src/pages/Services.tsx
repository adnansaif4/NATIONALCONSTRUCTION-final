
import React from "react";
import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Icons } from "@/components/ui/icons";

const Services = () => {
  const services = [
    {
      title: "High-Rise Residential Construction",
      description: "Luxury apartments, condominiums, and residential towers with modern amenities and superior finishing.",
      features: ["Modern Architecture", "Quality Materials", "Timely Delivery", "Safety Compliance"],
      image: "/lovable-uploads/f03102d4-ecfa-49c3-9814-3d273cd73cce.png"
    },
    {
      title: "High-Rise Commercial Projects",
      description: "Office complexes, shopping centers, and mixed-use developments designed for maximum functionality.",
      features: ["Strategic Planning", "Cost Efficiency", "Modern Design", "Future-Ready Infrastructure"],
      image: "/lovable-uploads/b95b7a6b-dbc3-4189-bf1d-74316e1383c8.png"
    },
    {
      title: "Turnkey Project Execution",
      description: "Complete end-to-end construction services from planning to final handover with full compliance.",
      features: ["Complete Planning", "Material Management", "Quality Control", "Final Handover"],
      image: "/lovable-uploads/23f96b39-e591-417b-84be-0920edb0c47b.png"
    },
    {
      title: "Demolition Works",
      description: "We provide safe, efficient, and environmentally responsible demolition services. From selective interior dismantling to full-scale building removal, our team ensures precision, safety, and compliance.",
      features: ["Safe Demolition", "Environmental Compliance", "Modern Equipment", "Precision Work"],
      image: "/lovable-uploads/a67e6f59-b58a-4340-b486-402124ff89cb.png"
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
              Professional Services
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-foreground via-golden to-foreground bg-clip-text text-transparent">
              Our Construction Services
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive high-rise construction solutions exclusively for Pune projects
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {services.map((service, index) => (
              <Card key={index} className="bg-card/50 border-golden/20 overflow-hidden">
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-golden">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{service.description}</p>
                  <div className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-golden rounded-full"></div>
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Service Area Notice */}
          <div className="bg-card/30 border border-golden/20 rounded-lg p-8 text-center mb-16">
            <h3 className="text-2xl font-bold mb-4 text-golden">Service Area</h3>
            <p className="text-muted-foreground mb-4">
              Currently, we provide our construction services exclusively within <strong>Pune city</strong>. 
              This focused approach allows us to maintain our high standards of quality and ensure 
              timely project delivery.
            </p>
            <Badge variant="outline" className="border-golden/30 text-golden">
              Pune City Only - Expanding Soon
            </Badge>
          </div>

          {/* CTA Section */}
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-6 text-golden">Ready to Start Your Project?</h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Contact us today to discuss your high-rise construction requirements. 
              Our team will provide you with a detailed consultation and project proposal.
            </p>
            <Button size="lg" asChild>
              <a href="/contact" className="flex items-center gap-2">
                Get a Quote
                {React.createElement(Icons["arrow-right"], { className: "h-5 w-5" })}
              </a>
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Services;
