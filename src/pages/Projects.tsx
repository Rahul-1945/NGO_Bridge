import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Navbar from "@/components/Navbar";

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "[Education Initiative]",
      description: "Providing quality education and resources to underserved communities through innovative learning programs.",
      status: "Active",
      impact: "500+ students"
    },
    {
      id: 2,
      title: "[Healthcare Access]",
      description: "Improving healthcare access and awareness in rural areas through mobile clinics and health education.",
      status: "Active",
      impact: "200+ families"
    },
    {
      id: 3,
      title: "[Skill Development]",
      description: "Empowering youth with vocational training and entrepreneurship skills for sustainable livelihoods.",
      status: "Active",
      impact: "150+ participants"
    },
    {
      id: 4,
      title: "[Environmental Conservation]",
      description: "Community-driven environmental protection initiatives including tree plantation and waste management.",
      status: "Upcoming",
      impact: "10+ communities"
    },
    {
      id: 5,
      title: "[Women Empowerment]",
      description: "Supporting women's economic independence through micro-finance and skill training programs.",
      status: "Active",
      impact: "100+ women"
    },
    {
      id: 6,
      title: "[Digital Literacy]",
      description: "Bridging the digital divide by providing computer education and internet access to rural areas.",
      status: "Planning",
      impact: "Target: 300+ people"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-hero">
      <Navbar />
      
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Our{" "}
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Projects
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover the initiatives and programs we're running to create positive change in communities.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <Card key={project.id} className="bg-gradient-card shadow-card border-0 hover:shadow-elegant transition-smooth">
                {/* Project Image Placeholder */}
                <div className="h-48 bg-gradient-primary rounded-t-lg flex items-center justify-center">
                  <div className="text-center">
                    <svg className="w-12 h-12 text-primary-foreground mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <p className="text-primary-foreground text-sm">[Project Image]</p>
                  </div>
                </div>
                
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-lg">{project.title}</CardTitle>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      project.status === 'Active' 
                        ? 'bg-green-500/20 text-green-400' 
                        : project.status === 'Upcoming'
                        ? 'bg-blue-500/20 text-blue-400'
                        : 'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {project.status}
                    </span>
                  </div>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
                
                <CardContent className="pt-0">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-sm font-medium text-foreground">Impact</p>
                      <p className="text-sm text-muted-foreground">{project.impact}</p>
                    </div>
                    <Button size="sm" className="shadow-button">
                      Learn More
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <Card className="bg-gradient-card shadow-elegant border-0 p-8">
              <CardTitle className="text-2xl mb-4">Want to Support Our Projects?</CardTitle>
              <CardDescription className="mb-6">
                Your support helps us expand our reach and create greater impact in communities that need it most.
              </CardDescription>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="shadow-button">
                  Donate Now
                </Button>
                <Button variant="outline" size="lg">
                  Become a Volunteer
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;