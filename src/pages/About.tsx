
import { Navigation } from "@/components/Navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-24 pb-16">
        <div className="max-w-container mx-auto px-4">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4 border-golden/30 text-golden">
              Established 1986
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-foreground via-golden to-foreground bg-clip-text text-transparent">
              About National Construction
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Pune's trusted name in high-rise construction for over three decades
            </p>
          </div>

          {/* Company Story */}
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <div>
              <h2 className="text-3xl font-bold mb-6 text-golden">Our Story</h2>
              <p className="text-muted-foreground mb-4">
                Since 1986, National Construction has been at the forefront of Pune's urban development, 
                specializing in high-rise residential and commercial building construction. Our journey 
                began with a simple vision: to deliver exceptional construction projects on time, every time.
              </p>
              <p className="text-muted-foreground mb-4">
                With decades of experience and a commitment to excellence, we have established ourselves 
                as one of Pune's most trusted construction companies. Our expertise in high-rise construction, 
                combined with cutting-edge technologies and unwavering focus on quality, has made us the 
                preferred choice for major development projects across Pune.
              </p>
            </div>
            <div className="relative">
              <img 
                src="/lovable-uploads/national-construction-logo.png" 
                alt="National Construction Logo"
                className="rounded-lg shadow-2xl w-full max-w-md mx-auto h-auto object-contain"
                style={{
                  background: 'transparent',
                  padding: '2rem'
                }}
                loading="lazy"
              />
            </div>
          </div>

          {/* Mission & Values */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <Card className="bg-card/50 border-golden/20">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-3 text-golden">Mission</h3>
                <p className="text-muted-foreground">
                  To deliver high-rise structures with precision and punctuality, 
                  setting new standards in construction excellence across Pune.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-card/50 border-golden/20">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-3 text-golden">Vision</h3>
                <p className="text-muted-foreground">
                  To be Pune's leading construction company, known for innovative 
                  high-rise solutions and unwavering commitment to client satisfaction.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-card/50 border-golden/20">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-3 text-golden">Values</h3>
                <p className="text-muted-foreground">
                  Timeliness, Quality, Integrity, and Safety form the foundation 
                  of everything we do.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Key Highlights */}
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-12 text-golden">Why We Stand Out</h2>
            <div className="grid md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-golden mb-2">30+</div>
                <p className="text-muted-foreground">Years of Experience</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-golden mb-2">100%</div>
                <p className="text-muted-foreground">On-Time Delivery</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-golden mb-2">10+</div>
                <p className="text-muted-foreground">Projects Completed</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-golden mb-2">24/7</div>
                <p className="text-muted-foreground">Project Monitoring</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default About;
