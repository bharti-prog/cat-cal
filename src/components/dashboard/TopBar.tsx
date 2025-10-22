import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { StudentData } from "@/types/student";
import { FileDown, MessageCircle, Share2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface TopBarProps {
  student: StudentData;
  verdict: string;
}

const TopBar = ({ student, verdict }: TopBarProps) => {
  const handleBookCounselling = () => {
    toast({
      title: "Booking Counselling Session",
      description: "Redirecting to our counselling platform...",
    });
  };

  const handleDownloadPDF = () => {
    toast({
      title: "Downloading Report",
      description: "Your detailed PDF report is being prepared...",
    });
  };

  const handleSendWhatsApp = () => {
    toast({
      title: "Sending to WhatsApp",
      description: "Opening WhatsApp with your report link...",
    });
  };

  return (
    <div className="sticky top-0 z-50 bg-card border-b border-border shadow-soft">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap items-center justify-between py-4 gap-4">
          <div className="flex items-center gap-4">
            <div>
              <h1 className="text-lg font-bold text-foreground">{student.name}</h1>
              <p className="text-sm text-muted-foreground">Your CAT Report (Private)</p>
            </div>
          </div>

          <Badge className="bg-gradient-success text-success-foreground px-4 py-2 text-sm font-semibold">
            {verdict}
          </Badge>

          <div className="flex flex-wrap gap-2">
            <Button
              onClick={handleBookCounselling}
              className="bg-gradient-hero hover:opacity-90 transition-opacity"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              Book Free Counselling
            </Button>
            <Button onClick={handleDownloadPDF} variant="outline">
              <FileDown className="w-4 h-4 mr-2" />
              Download PDF
            </Button>
            <Button onClick={handleSendWhatsApp} variant="outline">
              <Share2 className="w-4 h-4 mr-2" />
              Send to WhatsApp
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
