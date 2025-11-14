import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface ProjectCardProps {
  name: string;
  type: string;
  domain: string;
  description: string;
  status?: string;
  onClick?: () => void;
}

const ProjectCard = ({ name, type, domain, description, status, onClick }: ProjectCardProps) => {
  return (
    <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={onClick}>
      <CardHeader className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-lg leading-tight">{name}</CardTitle>
          {status && (
            <Badge variant="secondary" className="shrink-0">
              {status}
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="space-y-2 text-sm">
          <div className="flex gap-2">
            <span className="font-medium text-muted-foreground">Project Type:</span>
            <span className="text-foreground">{type}</span>
          </div>
          <div className="flex gap-2">
            <span className="font-medium text-muted-foreground">Domain:</span>
            <span className="text-foreground">{domain}</span>
          </div>
          <div>
            <span className="font-medium text-muted-foreground">Description:</span>
            <p className="text-foreground mt-1 line-clamp-3">{description}</p>
          </div>
        </div>
        <Button className="w-full" size="sm">
          Request to join
        </Button>
      </CardContent>
    </Card>
  );
};

export default ProjectCard;
