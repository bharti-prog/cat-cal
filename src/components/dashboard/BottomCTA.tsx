import { Button } from "@/components/ui/button";
import { MessageCircle, FileDown } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const BottomCTA = () => {
  const handleGetPDF = () => {
    toast({
      title: "Sending Full PDF Report",
      description: "Check your email for the complete analysis report.",
    });
  };

  const handleBookCounselling = () => {
    toast({
      title: "Booking Counselling",
      description: "Our expert will contact you within 24 hours.",
    });
  };

  return (
    <div className="sticky bottom-0 bg-card border-t border-border shadow-strong">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-semibold text-foreground">Ready for the next step?</p>
            <p className="text-sm text-muted-foreground">
              Private report • Actionable next steps • Free counselling
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button onClick={handleGetPDF} variant="outline" size="lg">
              <FileDown className="w-4 h-4 mr-2" />
              Get Full PDF Report in Email
            </Button>
            <Button
              onClick={handleBookCounselling}
              size="lg"
              className="bg-gradient-hero hover:opacity-90 transition-opacity"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              Book Free Counselling
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BottomCTA;
