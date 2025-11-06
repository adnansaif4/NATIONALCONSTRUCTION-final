import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Projects = () => {
  const projects = [
    {
      name: "BramhaCorp Business Park",
      location: "Wadgaon Sheri, Pune",
      floors: "32 Floors",
      timeline: "Completed 2024",
      technology: "Aluminum Formwork",
      image: "/lovable-uploads/d02eabe3-5da7-4933-a45d-11c7866228b6.png",
      status: "Completed"
    },
    {
      name: "BramhaCorp The Collection ",
      location: "Wadgaon Sheri, Pune",
      floors: "32 Floors",
      timeline: "Completed 2022",
      technology: "Aluminum Formwork",
      image: "/lovable-uploads/9a9bbdb8-a8d3-4e2e-afc1-356d97efa3f0.png",
      status: "Completed"
    },
    {
      name: "Supreme Towers",
      location: "Koregaon Park, Pune",
      floors: "32 Floors",
      timeline: "Ongoing - 2024",
      technology: "Advanced Scaffolding",
      image: "/lovable-uploads/a9093689-6eb0-4f9a-b97f-988e80d86e6f.png",
      status: "Ongoing"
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
              Our Portfolio
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-foreground via-golden to-foreground bg-clip-text text-transparent">
              Featured Projects
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Showcasing our expertise in high-rise construction across Pune
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card key={index} className="bg-card/50 border-golden/20 overflow-hidden group hover:border-golden/40 transition-all duration-300">
                <div className="aspect-[4/3] overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <CardTitle className="text-golden">{project.name}</CardTitle>
                    <Badge 
                      variant={project.status === "Completed" ? "default" : "outline"}
                      className={project.status === "Completed" ? "bg-green-600" : "border-golden/30 text-golden"}
                    >
                      {project.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Location:</span>
                      <span className="text-sm font-medium">{project.location}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Height:</span>
                      <span className="text-sm font-medium">{project.floors}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Timeline:</span>
                      <span className="text-sm font-medium">{project.timeline}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Technology:</span>
                      <span className="text-sm font-medium text-golden">{project.technology}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* CTA Section */}
          <div className="mt-16 text-center bg-card/30 border border-golden/20 rounded-lg p-8">
            <h2 className="text-3xl font-bold mb-4 text-golden">Your Project Could Be Next</h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Join our portfolio of successful high-rise projects in Pune. Contact us to discuss 
              how we can bring your construction vision to life with our proven expertise.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="/contact" 
                className="inline-flex items-center justify-center px-6 py-3 bg-golden text-golden-foreground rounded-md font-medium hover:bg-golden/90 transition-colors"
              >
                Start Your Project
              </a>
              <a 
                href="tel:+919822186599" 
                className="inline-flex items-center justify-center px-6 py-3 border border-golden/30 text-golden rounded-md font-medium hover:bg-golden/10 transition-colors"
              >
                Call Now: +91 9822186599
              </a>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Projects;
