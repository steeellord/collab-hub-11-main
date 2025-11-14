import Header from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Edit } from "lucide-react";
import EditProfileDialog from "@/components/EditProfileDialog";
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const Profile = () => {
  const [editDialog, setEditDialog] = useState<{
    open: boolean;
    section: "basic" | "expertise" | "availability" | null;
  }>({ open: false, section: null });
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  const fetchProfile = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        toast({
          title: "Not authenticated",
          description: "Please log in to view your profile",
          variant: "destructive",
        });
        return;
      }

      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();

      if (error) throw error;
      setProfile(data);
    } catch (error: any) {
      toast({
        title: "Error loading profile",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleEditClick = (section: "basic" | "expertise" | "availability") => {
    setEditDialog({ open: true, section });
  };

  const requests = [
    {
      id: 1,
      teamName: "Green Energy Monitoring System",
      description: "Designing a monitoring system for renewable energy sources (solar and wind) to track energy production...",
      type: "5-Credit Project",
      skills: "IoT, Python, MATLAB",
      status: "Pending",
    },
    {
      id: 2,
      teamName: "AI-Based Resume Analyzer",
      description: "Building a resume analyzer tool that uses machine learning to evaluate resumes and provide feedback...",
      type: "Hobby Project",
      skills: "Python, Machine Learning, NLP",
      status: "Approved",
    },
  ];

  const teams = [
    { id: 1, name: "EcoTrack App" },
    { id: 2, name: "AI Tutor Bot" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-[300px_1fr] gap-8">
          {/* Profile Sidebar */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Profile</CardTitle>
                <Button 
                  size="icon" 
                  variant="ghost"
                  onClick={() => handleEditClick("basic")}
                >
                  <Edit className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="font-semibold mb-1">Name</h3>
                <p className="text-muted-foreground">
                  {loading ? "Loading..." : profile?.full_name || "Not set"}
                </p>
                {profile?.bio && (
                  <p className="text-sm text-muted-foreground mt-1">
                    {profile.bio}
                  </p>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold">Areas of Expertise</h3>
                  <Button 
                    size="icon" 
                    variant="ghost"
                    onClick={() => handleEditClick("expertise")}
                  >
                    <Edit className="h-3 w-3" />
                  </Button>
                </div>
                <div className="space-y-2 text-sm text-muted-foreground">
                  {loading ? (
                    <p>Loading...</p>
                  ) : profile?.expertise && profile.expertise.length > 0 ? (
                    <ul className="list-disc list-inside space-y-1">
                      {profile.expertise.map((item: string, index: number) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  ) : (
                    <p>No expertise areas set</p>
                  )}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold">Availability Status</h3>
                  <Button 
                    size="icon" 
                    variant="ghost"
                    onClick={() => handleEditClick("availability")}
                  >
                    <Edit className="h-3 w-3" />
                  </Button>
                </div>
                <Badge>
                  {loading 
                    ? "Loading..." 
                    : profile?.availability 
                      ? "Available for mentorship" 
                      : "Not available"}
                </Badge>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold">No. of Teams Mentoring</h3>
                  <Button size="icon" variant="ghost">
                    <Edit className="h-3 w-3" />
                  </Button>
                </div>
                <p className="text-muted-foreground">2/3</p>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold">Teams</h3>
                  <Button size="icon" variant="ghost">
                    <Edit className="h-3 w-3" />
                  </Button>
                </div>
                <div className="space-y-2">
                  {teams.map((team) => (
                    <div
                      key={team.id}
                      className="bg-secondary/50 px-3 py-2 rounded text-sm"
                    >
                      {team.name}
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Requests Section */}
          <div>
            <Tabs defaultValue="team-requests" className="w-full">
              <TabsList>
                <TabsTrigger value="team-requests">Team Join Requests</TabsTrigger>
                <TabsTrigger value="mentor-updates">Mentor Updates</TabsTrigger>
              </TabsList>

              <TabsContent value="team-requests" className="mt-6">
                <div className="space-y-4">
                  {requests.map((request) => (
                    <Card key={request.id}>
                      <CardContent className="pt-6">
                        <div className="space-y-3">
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <h3 className="font-semibold text-lg mb-1">
                                Team name: {request.teamName}
                              </h3>
                              <p className="text-sm text-muted-foreground line-clamp-2">
                                {request.description}
                              </p>
                            </div>
                            <Badge
                              variant={
                                request.status === "Approved" ? "default" : "outline"
                              }
                            >
                              {request.status}
                            </Badge>
                          </div>
                          <Separator />
                          <div className="space-y-1 text-sm">
                            <p>
                              <span className="font-medium">Project Type:</span>{" "}
                              {request.type}
                            </p>
                            <p>
                              <span className="font-medium">Skills:</span>{" "}
                              {request.skills}
                            </p>
                            <p>
                              <span className="font-medium">Request Status:</span>{" "}
                              {request.status === "Pending"
                                ? "Pending Mentor Approval"
                                : "Approved"}
                            </p>
                          </div>
                          {request.status === "Pending" && (
                            <div className="flex gap-2 pt-2">
                              <Button size="sm" variant="default" className="bg-success hover:bg-success/90">
                                Accept
                              </Button>
                              <Button size="sm" variant="destructive">
                                Decline
                              </Button>
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="mentor-updates" className="mt-6">
                <div className="text-center py-12 text-muted-foreground">
                  No mentor updates at this time
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>

      <EditProfileDialog
        open={editDialog.open}
        onOpenChange={(open) => setEditDialog({ open, section: null })}
        section={editDialog.section}
        currentData={profile}
        onSaved={fetchProfile}
      />
    </div>
  );
};

export default Profile;
