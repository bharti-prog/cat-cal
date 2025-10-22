import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScoreData } from "@/types/student";
import { TrendingUp, Target, Clock, CheckCircle2, MessageCircle } from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface HeroSummaryProps {
  score: ScoreData;
}

const HeroSummary = ({ score }: HeroSummaryProps) => {
  const handleBookCounselling = () => {
    toast({
      title: "Booking Free Counselling",
      description: "We'll contact you within 24 hours for your personalized session.",
    });
  };

  return (
    <Card className="p-8 bg-gradient-card shadow-medium">
      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold mb-4 text-foreground">Your CAT Performance</h2>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-muted rounded-xl">
                <p className="text-sm text-muted-foreground mb-1">Raw Score</p>
                <p className="text-3xl font-bold text-foreground">{score.raw}</p>
              </div>
              <div className="text-center p-4 bg-muted rounded-xl">
                <p className="text-sm text-muted-foreground mb-1">Scaled</p>
                <p className="text-3xl font-bold text-primary">{score.scaled}</p>
              </div>
              <div className="text-center p-4 bg-primary/10 rounded-xl border-2 border-primary">
                <p className="text-sm text-muted-foreground mb-1">Percentile</p>
                <p className="text-3xl font-bold text-primary">{score.percentile}</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-3 p-3 bg-background rounded-lg">
              <div className="w-10 h-10 bg-success/10 rounded-full flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-success" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Accuracy</p>
                <p className="text-xl font-bold text-foreground">{score.accuracy}%</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-background rounded-lg">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Attempts</p>
                <p className="text-xl font-bold text-foreground">{score.attempts}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-background rounded-lg">
              <div className="w-10 h-10 bg-success/10 rounded-full flex items-center justify-center">
                <Target className="w-5 h-5 text-success" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Correct</p>
                <p className="text-xl font-bold text-foreground">{score.correct}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-background rounded-lg">
              <div className="w-10 h-10 bg-warning/10 rounded-full flex items-center justify-center">
                <Clock className="w-5 h-5 text-warning" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Avg Time</p>
                <p className="text-xl font-bold text-foreground">{score.avgTime}s</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-xl font-bold text-foreground">Quick Insights</h3>
          <div className="space-y-3">
            <Badge variant="outline" className="px-4 py-2 w-full justify-start text-sm">
              🎯 Top 5 Fit Colleges: IIM Indore, MDI, NMIMS, IIM Nagpur, IMT
            </Badge>
            <Badge variant="outline" className="px-4 py-2 w-full justify-start text-sm">
              ⚡ Fastest Gain: VARC RC speed (+2 questions possible)
            </Badge>
            <Badge variant="outline" className="px-4 py-2 w-full justify-start text-sm">
              🎤 GD-PI Readiness: Needs 2 mocks (we offer 1 free trial)
            </Badge>
          </div>

          <Button
            onClick={handleBookCounselling}
            size="lg"
            className="w-full bg-gradient-hero hover:opacity-90 transition-opacity mt-6"
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            Book Free 15-min Counselling
          </Button>

          <p className="text-xs text-muted-foreground text-center">
            Get personalized guidance on college selection, application strategy, and interview prep
          </p>
        </div>
      </div>
    </Card>
  );
};

export default HeroSummary;
