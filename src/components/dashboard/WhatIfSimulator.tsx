import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { ScoreData } from "@/types/student";
import { TrendingUp } from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface WhatIfSimulatorProps {
  baseScore: ScoreData;
}

const WhatIfSimulator = ({ baseScore }: WhatIfSimulatorProps) => {
  const [accuracyBoost, setAccuracyBoost] = useState(0);
  const [attemptsBoost, setAttemptsBoost] = useState(0);

  const calculateNewPercentile = () => {
    const accuracyFactor = (accuracyBoost / 100) * 0.8;
    const attemptsFactor = (attemptsBoost / 10) * 0.3;
    const newPercentile = baseScore.percentile + accuracyFactor + attemptsFactor;
    return Math.min(100, newPercentile).toFixed(1);
  };

  const handleGet10DayPlan = () => {
    const targetPercentile = calculateNewPercentile();
    toast({
      title: "10-Day Action Plan",
      description: `We'll create a custom plan to help you reach ${targetPercentile}%ile.`,
    });
  };

  return (
    <Card className="p-8 bg-gradient-card shadow-medium">
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
            <TrendingUp className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-foreground">What-If Simulator</h2>
            <p className="text-sm text-muted-foreground">
              See how small improvements can boost your percentile
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-foreground">Accuracy Boost</label>
                <span className="text-sm font-bold text-primary">+{accuracyBoost}%</span>
              </div>
              <Slider
                value={[accuracyBoost]}
                onValueChange={(value) => setAccuracyBoost(value[0])}
                max={10}
                step={1}
                className="w-full"
              />
              <p className="text-xs text-muted-foreground">
                Improve your accuracy by focusing on high-value questions
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-foreground">Additional Attempts</label>
                <span className="text-sm font-bold text-primary">+{attemptsBoost}</span>
              </div>
              <Slider
                value={[attemptsBoost]}
                onValueChange={(value) => setAttemptsBoost(value[0])}
                max={6}
                step={1}
                className="w-full"
              />
              <p className="text-xs text-muted-foreground">
                Attempt more questions by improving your speed
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-center items-center bg-primary/5 rounded-2xl p-8 border-2 border-primary/20">
            <p className="text-sm text-muted-foreground mb-2">Estimated New Percentile</p>
            <div className="text-6xl font-bold text-primary mb-4">
              {calculateNewPercentile()}
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-muted-foreground">Current:</span>
              <span className="font-semibold text-foreground">{baseScore.percentile}%</span>
              <TrendingUp className="w-4 h-4 text-success" />
              <span className="font-semibold text-success">
                +{(parseFloat(calculateNewPercentile()) - baseScore.percentile).toFixed(1)}%
              </span>
            </div>
          </div>
        </div>

        <div className="bg-muted p-4 rounded-lg">
          <h4 className="font-semibold mb-2 text-foreground">Quick Preset Scenarios</h4>
          <div className="grid md:grid-cols-3 gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setAccuracyBoost(5);
                setAttemptsBoost(0);
              }}
            >
              +5% accuracy → ~{(baseScore.percentile + 0.9).toFixed(1)}%ile
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setAccuracyBoost(0);
                setAttemptsBoost(3);
              }}
            >
              +3 attempts → ~{(baseScore.percentile + 0.4).toFixed(1)}%ile
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setAccuracyBoost(5);
                setAttemptsBoost(3);
              }}
            >
              Both → ~{(baseScore.percentile + 1.3).toFixed(1)}%ile
            </Button>
          </div>
        </div>

        <Button
          onClick={handleGet10DayPlan}
          size="lg"
          className="w-full bg-gradient-hero hover:opacity-90 transition-opacity"
        >
          Show a 10-Day Plan to Reach This
        </Button>
      </div>
    </Card>
  );
};

export default WhatIfSimulator;
