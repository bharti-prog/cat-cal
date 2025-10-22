import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { SectionData } from "@/types/student";
import { BookOpen, Lightbulb, ArrowRight } from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface SectionInsightsProps {
  sections: SectionData[];
}

const SectionInsights = ({ sections }: SectionInsightsProps) => {
  const handleGetFixPlan = (sectionName: string) => {
    toast({
      title: `${sectionName} Fix Plan`,
      description: "We'll send you a detailed 7-day improvement plan via email.",
    });
  };

  const getSectionColor = (sectionName: string) => {
    switch (sectionName) {
      case "VARC":
        return "bg-primary";
      case "DILR":
        return "bg-warning";
      case "QA":
        return "bg-success";
      default:
        return "bg-muted";
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2 text-foreground">Section-wise Insights</h2>
        <p className="text-muted-foreground">Detailed breakdown of your performance in each section</p>
      </div>

      {sections.map((section) => (
        <Card key={section.name} className="p-6 hover:shadow-medium transition-shadow">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 ${getSectionColor(section.name)} rounded-xl flex items-center justify-center`}>
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground">{section.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {section.correct}/{section.attempts} correct • {section.accuracy}% accuracy
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold text-foreground">{section.score}</p>
                <p className="text-sm text-muted-foreground">Score</p>
              </div>
            </div>

            <div className="grid md:grid-cols-4 gap-4">
              <div className="p-4 bg-muted rounded-lg">
                <p className="text-sm text-muted-foreground mb-1">Accuracy</p>
                <p className="text-2xl font-bold text-foreground">{section.accuracy}%</p>
              </div>
              <div className="p-4 bg-muted rounded-lg">
                <p className="text-sm text-muted-foreground mb-1">Attempts</p>
                <p className="text-2xl font-bold text-foreground">{section.attempts}</p>
              </div>
              <div className="p-4 bg-muted rounded-lg">
                <p className="text-sm text-muted-foreground mb-1">Correct</p>
                <p className="text-2xl font-bold text-success">{section.correct}</p>
              </div>
              <div className="p-4 bg-muted rounded-lg">
                <p className="text-sm text-muted-foreground mb-1">Avg Time/Q</p>
                <p className="text-2xl font-bold text-foreground">{section.avgTime}s</p>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-3 text-foreground">Topic Breakdown</h4>
              <div className="space-y-3">
                {section.topics.map((topic) => (
                  <div key={topic.name} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-foreground">{topic.name}</span>
                      <Badge variant="outline" className="text-xs">
                        {topic.correct}/{topic.attempts} • Score: {topic.score}
                      </Badge>
                    </div>
                    <Progress
                      value={(topic.correct / topic.attempts) * 100}
                      className="h-2"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-card p-4 rounded-lg border border-border">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-warning/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Lightbulb className="w-5 h-5 text-warning" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold mb-2 text-foreground">Top 3 Fixes</h4>
                  <ul className="space-y-1">
                    {section.topFixes.map((fix, index) => (
                      <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                        <ArrowRight className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                        <span>{fix}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <Button
              onClick={() => handleGetFixPlan(section.name)}
              className="w-full bg-gradient-hero hover:opacity-90 transition-opacity"
            >
              Get 7-Day {section.name} Fix Plan
            </Button>
          </div>
        </Card>
      ))}
    </div>
  );
};

export default SectionInsights;
