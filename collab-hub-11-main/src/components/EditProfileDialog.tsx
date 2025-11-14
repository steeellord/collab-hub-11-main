import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface EditProfileDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  section: "basic" | "expertise" | "availability" | null;
  currentData: any;
  onSaved?: () => void;
}

const EditProfileDialog = ({ open, onOpenChange, section, currentData, onSaved }: EditProfileDialogProps) => {
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData(e.target as HTMLFormElement);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        throw new Error("You must be logged in to edit your profile");
      }

      let updateData: any = {};

      if (section === "basic") {
        updateData = {
          full_name: formData.get("full_name") as string,
          bio: formData.get("bio") as string,
        };
      } else if (section === "expertise") {
        const expertise = (formData.get("expertise") as string)
          .split("\n")
          .map(s => s.trim())
          .filter(Boolean);
        updateData = { expertise };
      } else if (section === "availability") {
        updateData = {
          availability: formData.get("availability") === "true",
        };
      }

      const { error } = await supabase
        .from("profiles")
        .update(updateData)
        .eq("id", user.id);

      if (error) throw error;

      toast({
        title: "Profile updated!",
        description: "Your profile has been successfully updated.",
      });
      
      onSaved?.();
      onOpenChange(false);
    } catch (error: any) {
      toast({
        title: "Failed to update profile",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const getDialogTitle = () => {
    switch (section) {
      case "basic":
        return "Edit Profile";
      case "expertise":
        return "Edit Areas of Expertise";
      case "availability":
        return "Edit Availability";
      default:
        return "Edit Profile";
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{getDialogTitle()}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          {section === "basic" && (
            <>
              <div className="space-y-2">
                <Label htmlFor="full_name">Full Name</Label>
                <Input
                  id="full_name"
                  name="full_name"
                  defaultValue={currentData?.full_name || ""}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="bio">Bio</Label>
                <Textarea
                  id="bio"
                  name="bio"
                  defaultValue={currentData?.bio || ""}
                  placeholder="Tell us about yourself"
                  className="min-h-[100px]"
                />
              </div>
            </>
          )}

          {section === "expertise" && (
            <div className="space-y-2">
              <Label htmlFor="expertise">Areas of Expertise</Label>
              <Textarea
                id="expertise"
                name="expertise"
                defaultValue={currentData?.expertise?.join("\n") || ""}
                placeholder="Enter each area on a new line"
                className="min-h-[150px]"
              />
              <p className="text-xs text-muted-foreground">
                Enter each area of expertise on a new line
              </p>
            </div>
          )}

          {section === "availability" && (
            <div className="space-y-2">
              <Label htmlFor="availability">Availability Status</Label>
              <select
                id="availability"
                name="availability"
                defaultValue={currentData?.availability ? "true" : "false"}
                className="w-full rounded-md border border-input bg-background px-3 py-2"
              >
                <option value="true">Available for mentorship</option>
                <option value="false">Not available</option>
              </select>
            </div>
          )}

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Saving..." : "Save Changes"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EditProfileDialog;
