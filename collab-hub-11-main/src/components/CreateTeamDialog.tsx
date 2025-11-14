import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Users } from "lucide-react";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface CreateTeamDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onTeamCreated?: () => void;
}

const CreateTeamDialog = ({ open, onOpenChange, onTeamCreated }: CreateTeamDialogProps) => {
  const [mentorRequired, setMentorRequired] = useState(true);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData(e.target as HTMLFormElement);
    const name = formData.get("project-name") as string;
    const description = formData.get("description") as string;
    const projectType = formData.get("project-type") as string;
    const teamSize = parseInt(formData.get("team-size") as string);
    const skillsInput = formData.get("skills") as string | null;
    const skills = skillsInput ? skillsInput.split(",").map(s => s.trim()).filter(Boolean) : [];

    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        throw new Error("You must be logged in to create a team");
      }

      const { data, error } = await supabase
        .from("teams")
        .insert({
          name,
          description,
          project_type: projectType,
          team_size: teamSize,
          skills_required: skills,
          mentor_required: mentorRequired,
          created_by: user.id,
        })
        .select()
        .single();

      if (error) throw error;

      // Add creator as team member
      await supabase
        .from("team_members")
        .insert({
          team_id: data.id,
          user_id: user.id,
          role: "leader",
        });

      toast({
        title: "Team created!",
        description: "Your team has been successfully created.",
      });
      
      onTeamCreated?.();
      onOpenChange(false);
    } catch (error: any) {
      toast({
        title: "Failed to create team",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-2 mb-2">
            <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center">
              <Users className="h-5 w-5 text-primary-foreground" />
            </div>
            <DialogTitle className="text-xl">Create New Team</DialogTitle>
          </div>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="project-name">Project Name</Label>
            <Input id="project-name" name="project-name" placeholder="Enter project name" required />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Project Description</Label>
            <Textarea
              id="description"
              name="description"
              placeholder="Describe Your Project"
              className="min-h-[80px]"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="project-type">Project Type</Label>
            <Input id="project-type" name="project-type" placeholder="Enter Your Project Type" required />
          </div>

          <div className="space-y-2">
            <Label htmlFor="team-size">Number of Team Members Needed</Label>
            <Input
              id="team-size"
              name="team-size"
              type="number"
              placeholder="Enter team size"
              min="1"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="skills">Required skills/interests</Label>
            <Textarea
              id="skills"
              name="skills"
              placeholder="List required skills and interests"
              className="min-h-[60px]"
            />
          </div>

          <div className="flex items-center justify-between">
            <Label htmlFor="mentor-toggle" className="cursor-pointer">
              Mentor Requirements
            </Label>
            <Switch
              id="mentor-toggle"
              checked={mentorRequired}
              onCheckedChange={setMentorRequired}
            />
          </div>

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Creating..." : "Create Team"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CreateTeamDialog;
