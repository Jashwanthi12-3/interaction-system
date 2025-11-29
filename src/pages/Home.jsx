import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Briefcase, Users, TrendingUp, Building2, GraduationCap } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Home = () => {
  const stats = [
    { icon: Building2, label: "Companies", value: "150+" },
    { icon: GraduationCap, label: "Students", value: "5,000+" },
    { icon: Briefcase, label: "Job Postings", value: "300+" },
    { icon: TrendingUp, label: "Success Rate", value: "85%" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent">
        <div className="container mx-auto px-4 py-24 lg:py-32">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight">
              Your Gateway to
              <span className="block bg-gradient-to-r from-primary to-primary-hover bg-clip-text text-transparent mt-2">
                Career Success
              </span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Connect with top companies, explore exciting opportunities, and launch your professional journey through our comprehensive placement portal.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/jobs">
                <Button size="lg" className="gap-2 shadow-lg hover:shadow-xl transition-shadow">
                  Browse Opportunities
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link to="/login/student">
                <Button size="lg" variant="outline" className="gap-2">
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </div>
        
        {/* Decorative gradient blobs */}
        <div className="absolute top-20 right-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-accent-foreground/10 rounded-full blur-3xl"></div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <Card key={index} className="border-border shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="flex flex-col items-center justify-center p-6 space-y-2">
                  <stat.icon className="h-8 w-8 text-primary mb-2" />
                  <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why Choose NextStep?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything you need for a successful placement experience
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-border shadow-sm hover:shadow-lg transition-all hover:-translate-y-1">
              <CardContent className="p-8 space-y-4">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">For Students</h3>
                <p className="text-muted-foreground">
                  Create your profile, upload resumes, track applications, and connect with recruiters seamlessly.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border shadow-sm hover:shadow-lg transition-all hover:-translate-y-1">
              <CardContent className="p-8 space-y-4">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Building2 className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">For Companies</h3>
                <p className="text-muted-foreground">
                  Post job openings, review applications, shortlist candidates, and find the perfect talent.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border shadow-sm hover:shadow-lg transition-all hover:-translate-y-1">
              <CardContent className="p-8 space-y-4">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">Track Progress</h3>
                <p className="text-muted-foreground">
                  Real-time updates on application status, interview schedules, and placement statistics.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary-hover">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Join thousands of students and companies already using NextStep
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/login/student">
              <Button size="lg" variant="secondary" className="gap-2">
                Student Registration
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Link to="/login/company">
              <Button size="lg" variant="outline" className="gap-2 bg-primary-foreground hover:bg-primary-foreground/90">
                Company Registration
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
