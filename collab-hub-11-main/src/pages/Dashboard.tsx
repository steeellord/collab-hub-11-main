import { useState, useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Header from "@/components/Header";
import ProjectCard from "@/components/ProjectCard";
import CreateTeamDialog from "@/components/CreateTeamDialog";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent } from "@/components/ui/card";

const Dashboard = () => {
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [teams, setTeams] = useState<any[]>([]);
  const [myTeams, setMyTeams] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  const fetchTeams = async () => {
    try {
      const { data, error } = await supabase
        .from("teams")
        .select(`
          *,
          profiles:created_by (full_name),
          team_members (user_id)
        `)
        .order("created_at", { ascending: false });

      if (error) throw error;
      setTeams(data || []);
    } catch (error: any) {
      toast({
        title: "Error fetching teams",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const fetchMyTeams = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from("team_members")
        .select(`
          *,
          teams (
            *,
            profiles:created_by (full_name)
          )
        `)
        .eq("user_id", user.id);

      if (error) throw error;
      setMyTeams(data?.map(m => m.teams) || []);
    } catch (error: any) {
      toast({
        title: "Error fetching your teams",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const loadData = async () => {
    setLoading(true);
    await Promise.all([fetchTeams(), fetchMyTeams()]);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header onCreateTeam={() => setShowCreateDialog(true)} />

      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="browse" className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="browse">Browse Projects</TabsTrigger>
            <TabsTrigger value="my-teams">My Teams</TabsTrigger>
          </TabsList>

          <TabsContent value="browse" className="mt-6">
            {loading ? (
              <div className="text-center py-12 text-muted-foreground">Loading teams...</div>
            ) : teams.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <p className="text-muted-foreground mb-4">No teams available yet.</p>
                  <Button onClick={() => setShowCreateDialog(true)}>
                    Create the First Team
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {teams.map((team) => (
                  <ProjectCard
                    key={team.id}
                    name={team.name}
                    type={team.project_type}
                    domain={team.domain || "Not specified"}
                    description={team.description}
                    status={team.status}
                    onClick={() => setSelectedProject(team)}
                  />
                ))}
              </div>
            )}
          </TabsContent>
          <TabsContent value="my-teams" className="mt-6">
            {loading ? (
              <div className="text-center py-12 text-muted-foreground">Loading your teams...</div>
            ) : myTeams.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <p className="text-muted-foreground mb-4">You haven't joined any teams yet.</p>
                  <Button onClick={() => setShowCreateDialog(true)}>
                    Create Your First Team
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {myTeams.map((team) => (
                  <ProjectCard
                    key={team.id}
                    name={team.name}
                    type={team.project_type}
                    domain={team.domain || "Not specified"}
                    description={team.description}
                    status="Member"
                    onClick={() => setSelectedProject(team)}
                  />
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>

      <CreateTeamDialog 
        open={showCreateDialog} 
        onOpenChange={setShowCreateDialog}
        onTeamCreated={loadData}
      />

      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl">{selectedProject?.name}</DialogTitle>
          </DialogHeader>
          {selectedProject && (
            <div className="space-y-4">
              <div className="flex gap-2 flex-wrap">
                <Badge variant="secondary">{selectedProject.project_type}</Badge>
                <Badge>{selectedProject.domain || "General"}</Badge>
                <Badge variant="outline">{selectedProject.status}</Badge>
              </div>
              <div className="space-y-3 text-sm">
                <div>
                  <span className="font-semibold text-foreground">Description:</span>
                  <p className="text-muted-foreground mt-1">{selectedProject.description}</p>
                </div>
                <div>
                  <span className="font-semibold text-foreground">Team Size:</span>
                  <p className="text-muted-foreground">{selectedProject.team_size} members needed</p>
                </div>
                {selectedProject.skills_required && selectedProject.skills_required.length > 0 && (
                  <div>
                    <span className="font-semibold text-foreground">Required Skills:</span>
                    <p className="text-muted-foreground">{selectedProject.skills_required.join(", ")}</p>
                  </div>
                )}
                <div>
                  <span className="font-semibold text-foreground">Mentor Required:</span>
                  <p className="text-muted-foreground">{selectedProject.mentor_required ? "Yes" : "No"}</p>
                </div>
              </div>
              <div className="flex gap-2 pt-4">
                <Button className="flex-1">Request to Join</Button>
                <Button variant="outline" onClick={() => setSelectedProject(null)}>
                  Close
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Dashboard;