import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";

const Events = () => {
  const [selectedEvent, setSelectedEvent] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });
  const { toast } = useToast();

  const events = [
    {
      id: 1,
      title: "Community Health Camp",
      date: "2024-03-15",
      time: "9:00 AM - 4:00 PM",
      location: "[Village Name, District]",
      description: "Free health checkups, medical consultations, and health awareness sessions for the entire community.",
      type: "Healthcare",
      status: "Upcoming"
    },
    {
      id: 2,
      title: "Skill Development Workshop",
      date: "2024-03-22",
      time: "10:00 AM - 3:00 PM",
      location: "[Community Center, City]",
      description: "Hands-on training in digital skills, entrepreneurship, and vocational abilities for youth empowerment.",
      type: "Education",
      status: "Registration Open"
    },
    {
      id: 3,
      title: "Tree Plantation Drive",
      date: "2024-03-28",
      time: "7:00 AM - 11:00 AM",
      location: "[Local Park/Forest Area]",
      description: "Join us in creating a greener future! Community tree plantation and environmental awareness campaign.",
      type: "Environment",
      status: "Upcoming"
    },
    {
      id: 4,
      title: "Women Empowerment Seminar",
      date: "2024-04-05",
      time: "2:00 PM - 5:00 PM",
      location: "[Conference Hall, City]",
      description: "Inspirational talks, networking opportunities, and resource sharing for women entrepreneurs and leaders.",
      type: "Empowerment",
      status: "Registration Open"
    },
    {
      id: 5,
      title: "Educational Supply Distribution",
      date: "2024-04-12",
      time: "11:00 AM - 2:00 PM",
      location: "[Primary School, Village]",
      description: "Distribution of books, stationery, and educational materials to underprivileged students.",
      type: "Education",
      status: "Volunteer Needed"
    }
  ];

  const handleRegister = (eventId: number) => {
    setSelectedEvent(eventId);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.phone) {
      toast({
        title: "Registration Failed",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Registration Successful!",
      description: "We'll contact you with event details and updates.",
    });
    
    setFormData({ name: "", email: "", phone: "" });
    setSelectedEvent(null);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-hero">
      <Navbar />
      
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Upcoming{" "}
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Events
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Join us in our upcoming events and campaigns to create positive change in our communities.
            </p>
          </div>

          {/* Events List */}
          <div className="space-y-6 mb-12">
            {events.map((event) => (
              <Card key={event.id} className="bg-gradient-card shadow-card border-0 hover:shadow-elegant transition-smooth">
                <CardHeader>
                  <div className="flex justify-between items-start flex-wrap gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <CardTitle className="text-xl">{event.title}</CardTitle>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          event.status === 'Registration Open'
                            ? 'bg-green-500/20 text-green-400'
                            : event.status === 'Upcoming'
                            ? 'bg-blue-500/20 text-blue-400'
                            : 'bg-orange-500/20 text-orange-400'
                        }`}>
                          {event.status}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-3">
                        <div className="flex items-center gap-1">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          {event.date}
                        </div>
                        <div className="flex items-center gap-1">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          {event.time}
                        </div>
                        <div className="flex items-center gap-1">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                          {event.location}
                        </div>
                      </div>
                      <CardDescription className="text-base">{event.description}</CardDescription>
                    </div>
                    <div className="flex flex-col gap-2">
                      <span className="px-2 py-1 bg-primary/20 text-primary rounded text-xs font-medium text-center">
                        {event.type}
                      </span>
                      <Button 
                        onClick={() => handleRegister(event.id)}
                        size="sm" 
                        className="shadow-button"
                      >
                        Register Interest
                      </Button>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>

          {/* Registration Form */}
          {selectedEvent && (
            <Card className="bg-gradient-card shadow-elegant border-0">
              <CardHeader>
                <CardTitle className="text-2xl">Register for Event</CardTitle>
                <CardDescription>
                  Please provide your details to register for: {events.find(e => e.id === selectedEvent)?.title}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="Enter your full name"
                        value={formData.name}
                        onChange={handleChange}
                        className="transition-smooth focus:shadow-card"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleChange}
                        className="transition-smooth focus:shadow-card"
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="Enter your phone number"
                      value={formData.phone}
                      onChange={handleChange}
                      className="transition-smooth focus:shadow-card"
                      required
                    />
                  </div>

                  <div className="flex gap-4 pt-4">
                    <Button type="submit" className="shadow-button">
                      Register Now
                    </Button>
                    <Button 
                      type="button" 
                      variant="outline" 
                      onClick={() => setSelectedEvent(null)}
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default Events;