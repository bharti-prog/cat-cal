import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { StudentData } from "@/types/student";
import { FileDown, Share2, Link2, Users } from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface ShareDownloadProps {
  student: StudentData;
}

const ShareDownload = ({ student }: ShareDownloadProps) => {
  const handleDownloadPDF = () => {
    toast({
      title: "Downloading Full Report",
      description: "Your comprehensive CAT analysis report is being prepared...",
    });
  };

  const handleSendWhatsApp = () => {
    const message = `Check out my CAT score analysis! Percentile: 95.8%`;
    const url = `https://wa.me/${student.phone.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    toast({
      title: "Link Copied",
      description: "Private share link copied to clipboard",
    });
  };

  const handleReferral = () => {
    toast({
      title: "Referral Program",
      description: "Invite a friend and both get a free mock interview slot!",
    });
  };

  return (
    <Card className="p-8 bg-gradient-card shadow-medium">
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold mb-2 text-foreground">Share & Download</h2>
          <p className="text-muted-foreground">
            Save your report or share it with friends and family
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <Button
              onClick={handleDownloadPDF}
              size="lg"
              className="w-full bg-gradient-hero hover:opacity-90 transition-opacity"
            >
              <FileDown className="w-5 h-5 mr-2" />
              Download Full Report (PDF)
            </Button>
            <Button
              onClick={handleSendWhatsApp}
              size="lg"
              variant="outline"
              className="w-full"
            >
              <Share2 className="w-5 h-5 mr-2" />
              Send to my WhatsApp
            </Button>
          </div>

          <div className="space-y-4">
            <div className="flex gap-2">
              <Input
                readOnly
                value={window.location.href}
                className="flex-1"
              />
              <Button onClick={handleCopyLink} variant="outline">
                <Link2 className="w-4 h-4" />
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">
              This is your private share link. Anyone with this link can view your report.
            </p>
          </div>
        </div>

        <div className="bg-primary/5 border-2 border-primary/20 rounded-xl p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-foreground mb-2">Referral Bonus</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Invite a friend to check their CAT score — both of you get a free mock interview slot!
              </p>
              <Button onClick={handleReferral} size="sm">
                Invite a Friend
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default ShareDownload;
