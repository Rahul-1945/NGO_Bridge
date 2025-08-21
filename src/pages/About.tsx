import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Navbar from "@/components/Navbar";

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-hero">
      <Navbar />
      
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              About{" "}
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                [NGO NAME]
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Learn more about our journey, values, and the impact we're making in communities worldwide.
            </p>
          </div>

          {/* Mission & Vision */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card className="bg-gradient-card shadow-elegant border-0">
              <CardHeader>
                <CardTitle className="text-2xl">Our Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  [Replace with your organization's mission statement - what you do, who you serve, and how you create change in communities.]
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-card shadow-elegant border-0">
              <CardHeader>
                <CardTitle className="text-2xl">Our Vision</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  [Replace with your organization's vision - the future you're working toward and the long-term impact you want to achieve.]
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Our Story */}
          <Card className="bg-gradient-card shadow-elegant border-0 mb-12">
            <CardHeader>
              <CardTitle className="text-3xl">Our Story</CardTitle>
              <CardDescription>How we started and where we're going</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                [Replace with your organization's founding story - when and why it was established, key milestones, and major achievements.]
              </p>
              <p className="text-muted-foreground">
                [Add details about growth, expansion, and evolution of your programs and services over the years.]
              </p>
              <p className="text-muted-foreground">
                [Include current status, recent accomplishments, and future goals and initiatives.]
              </p>
            </CardContent>
          </Card>

          {/* Team Section */}
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-foreground mb-4">Our Team</h2>
            <p className="text-muted-foreground">Meet the people behind our mission</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Card className="bg-gradient-card shadow-card border-0 hover:shadow-elegant transition-smooth">
              <CardContent className="p-6 text-center">
                <div className="w-20 h-20 bg-gradient-primary rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl text-primary-foreground font-bold">[I]</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">[Founder Name]</h3>
                <p className="text-sm text-muted-foreground mb-2">Founder & CEO</p>
                <p className="text-sm text-muted-foreground">
                  [Brief description of founder's background and vision]
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-card shadow-card border-0 hover:shadow-elegant transition-smooth">
              <CardContent className="p-6 text-center">
                <div className="w-20 h-20 bg-gradient-primary rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl text-primary-foreground font-bold">[I]</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">[Team Member Name]</h3>
                <p className="text-sm text-muted-foreground mb-2">Program Director</p>
                <p className="text-sm text-muted-foreground">
                  [Brief description of team member's role and expertise]
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-card shadow-card border-0 hover:shadow-elegant transition-smooth">
              <CardContent className="p-6 text-center">
                <div className="w-20 h-20 bg-gradient-primary rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl text-primary-foreground font-bold">[I]</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">[Team Member Name]</h3>
                <p className="text-sm text-muted-foreground mb-2">Community Coordinator</p>
                <p className="text-sm text-muted-foreground">
                  [Brief description of team member's role and expertise]
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Values */}
          <Card className="bg-gradient-card shadow-elegant border-0">
            <CardHeader>
              <CardTitle className="text-3xl text-center">Our Values</CardTitle>
              <CardDescription className="text-center">The principles that guide our work</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2">Transparency</h4>
                  <p className="text-sm text-muted-foreground">
                    [Description of how transparency is practiced in your organization]
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Inclusivity</h4>
                  <p className="text-sm text-muted-foreground">
                    [Description of your commitment to inclusive practices]
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Empowerment</h4>
                  <p className="text-sm text-muted-foreground">
                    [Description of how you empower communities and individuals]
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Collaboration</h4>
                  <p className="text-sm text-muted-foreground">
                    [Description of your collaborative approach to solving problems]
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default About;