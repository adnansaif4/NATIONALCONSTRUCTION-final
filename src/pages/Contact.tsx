import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { toast } from "@/hooks/use-toast";

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    projectType: '',
    location: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const subject = `New Project Inquiry - ${formData.projectType}`;
    const body = `
Full Name: ${formData.fullName}
Phone: ${formData.phone}
Email: ${formData.email}
Project Type: ${formData.projectType}
Location: ${formData.location}

Message:
${formData.message}
    `;
    
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=thenationalconstruction@gmail.com&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    toast({
      title: "Opening Gmail",
      description: "Gmail will open in a new tab with your inquiry details pre-filled.",
    });
    
    window.open(gmailUrl, '_blank');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-24 pb-16">
        <div className="max-w-container mx-auto px-4">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4 border-golden/30 text-golden">
              Contact Us
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-foreground via-golden to-foreground bg-clip-text text-transparent">
              Start Your Project Today
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Ready to build your high-rise project in Pune? Get in touch with our experts
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card className="bg-card/50 border-golden/20">
              <CardHeader>
                <CardTitle className="text-golden">Send Us Your Project Details</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="fullName">Full Name *</Label>
                      <Input
                        id="fullName"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        required
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="mt-1"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="mt-1"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="projectType">Project Type *</Label>
                      <select
                        id="projectType"
                        name="projectType"
                        value={formData.projectType}
                        onChange={handleChange}
                        required
                        className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      >
                        <option value="">Select Project Type</option>
                        <option value="Residential High-Rise">Residential High-Rise</option>
                        <option value="Commercial High-Rise">Commercial High-Rise</option>
                        <option value="Mixed-Use Development">Mixed-Use Development</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <div>
                      <Label htmlFor="location">Project Location (Pune) *</Label>
                      <Input
                        id="location"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        placeholder="Area in Pune"
                        required
                        className="mt-1"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="message">Project Requirements / Message</Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      className="mt-1"
                      placeholder="Tell us about your project requirements, timeline, or any specific questions..."
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full">
                    Send Project Inquiry
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <div className="space-y-8">
              <Card className="bg-card/50 border-golden/20">
                <CardHeader>
                  <CardTitle className="text-golden">Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">📧 Email</h4>
                    <a 
                      href="mailto:thenationalconstruction@gmail.com"
                      className="text-muted-foreground hover:text-golden transition-colors"
                    >
                      thenationalconstruction@gmail.com
                    </a>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">📞 Phone</h4>
                    <a 
                      href="tel:+919822186599"
                      className="text-muted-foreground hover:text-golden transition-colors"
                    >
                      +91 9822186599
                    </a>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">📍 Office Address</h4>
                    <p className="text-muted-foreground">
                      Perl Centre, Lane no.-01<br />
                      Bhagyoday Nagar Rd.<br />
                      Kondhwa, Pune-411048<br />
                      Maharashtra, India
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card/50 border-golden/20">
                <CardHeader>
                  <CardTitle className="text-golden">Business Hours</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Monday - Friday</span>
                      <span className="text-muted-foreground">9:00 AM - 6:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Saturday</span>
                      <span className="text-muted-foreground">9:00 AM - 4:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sunday</span>
                      <span className="text-muted-foreground">Emergency Only</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card/50 border-golden/20">
                <CardContent className="p-6">
                  <h4 className="font-semibold mb-3 text-golden">Quick Response Guarantee</h4>
                  <p className="text-muted-foreground text-sm">
                    We respond to all project inquiries within 24 hours on business days. 
                    For urgent matters, please call us directly.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Contact;
