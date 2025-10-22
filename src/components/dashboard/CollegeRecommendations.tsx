import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { College } from "@/types/student";
import { AlertCircle, CheckCircle2, XCircle, ExternalLink, Calendar, DollarSign, TrendingUp } from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface CollegeRecommendationsProps {
  colleges: College[];
  studentPercentile: number;
}

const CollegeRecommendations = ({ colleges, studentPercentile }: CollegeRecommendationsProps) => {
  const getFitIcon = (fit: College["fit"]) => {
    switch (fit) {
      case "green":
        return <CheckCircle2 className="w-5 h-5 text-success" />;
      case "amber":
        return <AlertCircle className="w-5 h-5 text-warning" />;
      case "red":
        return <XCircle className="w-5 h-5 text-destructive" />;
    }
  };

  const getFitBadgeVariant = (fit: College["fit"]) => {
    switch (fit) {
      case "green":
        return "default";
      case "amber":
        return "secondary";
      case "red":
        return "destructive";
    }
  };

  const dreamColleges = colleges.filter((c) => c.tier === "dream");
  const targetColleges = colleges.filter((c) => c.tier === "target");
  const safeColleges = colleges.filter((c) => c.tier === "safe");

  const handleKnowMore = (collegeName: string) => {
    toast({
      title: "College Information",
      description: `Loading detailed information about ${collegeName}...`,
    });
  };

  const handleTalkToAdvisor = (collegeName: string) => {
    toast({
      title: "Connect with Advisor",
      description: `We'll help you understand your chances at ${collegeName}.`,
    });
  };

  const renderCollegeCard = (college: College) => (
    <Card key={college.name} className="p-6 hover:shadow-medium transition-shadow">
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h4 className="text-lg font-bold text-foreground">{college.name}</h4>
              {getFitIcon(college.fit)}
            </div>
            <div className="flex flex-wrap gap-2 mb-3">
              <Badge variant={getFitBadgeVariant(college.fit)} className="text-xs">
                Fit: {college.fit.toUpperCase()}
              </Badge>
              <Badge variant="outline" className="text-xs">
                Cutoff: {college.lastCutoff}%
              </Badge>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-3 border-y border-border">
          <div>
            <p className="text-xs text-muted-foreground mb-1">Deadline</p>
            <div className="flex items-center gap-1">
              <Calendar className="w-3 h-3 text-warning" />
              <p className="text-sm font-semibold">{college.deadline}</p>
            </div>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">Fee</p>
            <div className="flex items-center gap-1">
              <DollarSign className="w-3 h-3 text-primary" />
              <p className="text-sm font-semibold">{college.fee} LPA</p>
            </div>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">Median CTC</p>
            <div className="flex items-center gap-1">
              <TrendingUp className="w-3 h-3 text-success" />
              <p className="text-sm font-semibold">{college.medianCTC} LPA</p>
            </div>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">Your %ile</p>
            <p className="text-sm font-semibold text-primary">{studentPercentile}</p>
          </div>
        </div>

        {college.note && (
          <div className="bg-muted p-3 rounded-lg">
            <p className="text-sm text-foreground">
              <span className="font-semibold">Note:</span> {college.note}
            </p>
          </div>
        )}

        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleKnowMore(college.name)}
          >
            <ExternalLink className="w-3 h-3 mr-1" />
            Know More
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleTalkToAdvisor(college.name)}
          >
            Talk to Advisor
          </Button>
          <Button size="sm" variant="outline">
            <Calendar className="w-3 h-3 mr-1" />
            Add Reminder
          </Button>
        </div>
      </div>
    </Card>
  );

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-2 text-foreground">Recommended Colleges</h2>
        <p className="text-muted-foreground">
          Based on your percentile of {studentPercentile}% and last year's cutoffs
        </p>
      </div>

      {dreamColleges.length > 0 && (
        <div>
          <h3 className="text-xl font-bold mb-4 text-foreground flex items-center gap-2">
            <span className="w-2 h-8 bg-warning rounded-full"></span>
            Dream Colleges
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            {dreamColleges.map(renderCollegeCard)}
          </div>
        </div>
      )}

      {targetColleges.length > 0 && (
        <div>
          <h3 className="text-xl font-bold mb-4 text-foreground flex items-center gap-2">
            <span className="w-2 h-8 bg-primary rounded-full"></span>
            Target Colleges
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            {targetColleges.map(renderCollegeCard)}
          </div>
        </div>
      )}

      {safeColleges.length > 0 && (
        <div>
          <h3 className="text-xl font-bold mb-4 text-foreground flex items-center gap-2">
            <span className="w-2 h-8 bg-success rounded-full"></span>
            Safe Colleges
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            {safeColleges.map(renderCollegeCard)}
          </div>
        </div>
      )}

      <div className="bg-muted p-6 rounded-xl">
        <p className="text-sm text-muted-foreground">
          <strong>Note:</strong> Cutoff matches are based on last year's published/admitted cutoffs. 
          Actual cutoffs may vary. We recommend applying to a mix of dream, target, and safe colleges.
        </p>
      </div>
    </div>
  );
};

export default CollegeRecommendations;
