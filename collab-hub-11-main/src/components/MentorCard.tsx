import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface MentorCardProps {
  name: string;
  expertise: string;
  availability: "Open" | "Closed";
  teamsSupervised: number;
  onClick?: () => void;
}

const MentorCard = ({ name, expertise, availability, teamsSupervised, onClick }: MentorCardProps) => {
  const isAvailable = availability === "Open";

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <CardTitle className="text-lg">{name}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="space-y-2 text-sm">
          <div>
            <span className="font-medium text-muted-foreground">Expertise:</span>
            <p className="text-foreground mt-1">{expertise}</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-medium text-muted-foreground">Availability:</span>
            <Badge variant={isAvailable ? "default" : "secondary"}>
              {availability}
            </Badge>
          </div>
          <div className="flex gap-2">
            <span className="font-medium text-muted-foreground">Teams Supervised:</span>
            <span className="text-foreground">{teamsSupervised}</span>
          </div>
        </div>
        <Button 
          className="w-full" 
          size="sm"
          disabled={!isAvailable}
          onClick={onClick}
        >
          {isAvailable ? "Request Mentorship" : "Not Available"}
        </Button>
      </CardContent>
    </Card>
  );
};

export default MentorCard;
