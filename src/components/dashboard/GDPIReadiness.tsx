import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Circle, Video, FileText, Users } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const GDPIReadiness = () => {
  const checklist = [
    { item: "SOP Draft", completed: false, icon: FileText },
    { item: "Resume", completed: false, icon: FileText },
    { item: "Mock Interview 1", completed: false, icon: Video },
    { item: "Current Affairs", completed: false, icon: Users },
  ];

  const handleBookMock = () => {
    toast({
      title: "Booking Mock Interview",
      description: "Your first mock interview is free! We'll contact you to schedule.",
    });
  };

  const handleSOPReview = () => {
    toast({
      title: "SOP/Essay Review",
      description: "Our experts will review and provide detailed feedback on your documents.",
    });
  };

  const handleGroupGD = () => {
    toast({
      title: "Group Discussion Class",
      description: "Joining our next group GD practice session...",
    });
  };

  return (
    <Card className="p-8 bg-gradient-card shadow-medium">
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold mb-2 text-foreground">GD-PI Readiness</h2>
          <p className="text-muted-foreground">
            Prepare for Group Discussions and Personal Interviews with our comprehensive prep program
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {checklist.map(({ item, completed, icon: Icon }) => (
            <div
              key={item}
              className={`p-4 rounded-xl border-2 ${
                completed
                  ? "bg-success/5 border-success"
                  : "bg-muted border-border"
              }`}
            >
              <div className="flex items-center gap-3">
                {completed ? (
                  <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0" />
                ) : (
                  <Circle className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <Icon className="w-4 h-4 text-muted-foreground" />
                    <p className="text-sm font-semibold text-foreground truncate">{item}</p>
                  </div>
                  <Badge
                    variant={completed ? "default" : "secondary"}
                    className="text-xs"
                  >
                    {completed ? "Completed" : "Pending"}
                  </Badge>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <Button
            onClick={handleBookMock}
            className="bg-gradient-hero hover:opacity-90 transition-opacity"
          >
            <Video className="w-4 h-4 mr-2" />
            Book Mock (₹0 trial)
          </Button>
          <Button onClick={handleSOPReview} variant="outline">
            <FileText className="w-4 h-4 mr-2" />
            SOP/Essay Review
          </Button>
          <Button onClick={handleGroupGD} variant="outline">
            <Users className="w-4 h-4 mr-2" />
            Join Group GD Class
          </Button>
        </div>

        <div className="bg-muted p-4 rounded-lg">
          <p className="text-sm text-muted-foreground">
            <strong className="text-foreground">Pro Tip:</strong> Start your GD-PI preparation early. 
            Mock interviews help identify weak areas and boost confidence. Our first mock is completely free!
          </p>
        </div>
      </div>
    </Card>
  );
};

export default GDPIReadiness;
