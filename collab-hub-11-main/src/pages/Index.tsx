import { Button } from "@/components/ui/button";
import { GraduationCap, Users, Target, TrendingUp } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative bg-primary text-primary-foreground py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
              Collaborative Academic Project Hub
            </h1>
            <p className="text-xl md:text-2xl text-primary-foreground/90 max-w-3xl mx-auto">
              Streamline collaboration between students and faculty for academic excellence
            </p>
            <div className="flex flex-wrap gap-4 justify-center pt-6">
              <Button
                size="lg"
                variant="secondary"
                onClick={() => navigate("/auth")}
                className="text-lg px-8"
              >
                Get Started
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => navigate("/dashboard")}
                className="text-lg px-8 bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              >
                Browse Projects
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold text-center text-primary mb-12">
            Key Features
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center space-y-4">
              <div className="h-16 w-16 mx-auto bg-primary rounded-full flex items-center justify-center">
                <Users className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold">Team Creation</h3>
              <p className="text-muted-foreground">
                Create or join teams for academic and research projects
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="h-16 w-16 mx-auto bg-accent rounded-full flex items-center justify-center">
                <GraduationCap className="h-8 w-8 text-accent-foreground" />
              </div>
              <h3 className="text-xl font-semibold">Mentorship</h3>
              <p className="text-muted-foreground">
                Connect with faculty mentors for guidance and support
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="h-16 w-16 mx-auto bg-primary rounded-full flex items-center justify-center">
                <Target className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold">Progress Tracking</h3>
              <p className="text-muted-foreground">
                Monitor project phases and track milestones
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="h-16 w-16 mx-auto bg-accent rounded-full flex items-center justify-center">
                <TrendingUp className="h-8 w-8 text-accent-foreground" />
              </div>
              <h3 className="text-xl font-semibold">Performance Analytics</h3>
              <p className="text-muted-foreground">
                Evaluate progress with timely feedback and insights
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-muted py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">500+</div>
              <p className="text-muted-foreground">Active Projects</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent mb-2">150+</div>
              <p className="text-muted-foreground">Faculty Mentors</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">2000+</div>
              <p className="text-muted-foreground">Students Engaged</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center space-y-6">
          <h2 className="text-4xl font-bold text-primary">
            Ready to Start Collaborating?
          </h2>
          <p className="text-xl text-muted-foreground">
            Join CAPH today and enhance your academic research experience
          </p>
          <Button size="lg" onClick={() => navigate("/auth")} className="text-lg px-8">
            Sign Up Now
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-8 px-4">
        <div className="container mx-auto max-w-6xl text-center">
          <p>&copy; 2025 CAPH. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
