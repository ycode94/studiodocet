
"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Camera, Send, Sparkles, Loader2 } from "lucide-react";
import { summarizeSymptoms } from "@/ai/flows/ai-symptom-triage-tool";
import { useToast } from "@/hooks/use-toast";

export default function ConsultationRequestModal({ 
  isOpen, 
  onClose 
}: { 
  isOpen: boolean, 
  onClose: () => void 
}) {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [symptoms, setSymptoms] = useState("");
  const [complaint, setComplaint] = useState("");
  const [duration, setDuration] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [aiSummary, setAiSummary] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!symptoms || !complaint || !duration) {
      toast({ title: "Please fill all fields", variant: "destructive" });
      return;
    }

    setIsSubmitting(true);
    try {
      // Use AI to generate a medical brief
      const summary = await summarizeSymptoms({
        symptoms,
        complaint,
        duration
      });
      setAiSummary(summary);
      
      toast({ 
        title: t("success"), 
        description: "Your request has been sent with AI summary." 
      });
      
      // Normally we would save to Firestore here
      // For now, let's just show the AI result and close
      setTimeout(() => {
        onClose();
        setSymptoms("");
        setComplaint("");
        setDuration("");
        setAiSummary(null);
        setIsSubmitting(false);
      }, 3000);
    } catch (error) {
      toast({ title: t("error"), variant: "destructive" });
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md rounded-[2.5rem] p-8">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center mb-4">{t("request_consultation")}</DialogTitle>
        </DialogHeader>

        {aiSummary ? (
          <div className="space-y-6 animate-in fade-in zoom-in-95 duration-300">
            <div className="bg-secondary/10 p-6 rounded-3xl border border-secondary/20 relative overflow-hidden">
              <Sparkles className="absolute top-2 right-2 text-secondary w-5 h-5 opacity-40" />
              <h4 className="text-secondary font-bold mb-2 flex items-center gap-2">
                <Sparkles className="w-4 h-4" /> {t("ai_summary")}
              </h4>
              <p className="text-sm leading-relaxed italic">{aiSummary}</p>
            </div>
            <div className="text-center space-y-2">
              <Loader2 className="w-8 h-8 animate-spin mx-auto text-primary" />
              <p className="font-bold text-primary">Connecting to a specialist...</p>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="space-y-2">
              <Label className="font-bold">{t("complaint")}</Label>
              <Input 
                placeholder="e.g. Sharp stomach pain" 
                className="rounded-2xl h-12"
                value={complaint}
                onChange={(e) => setComplaint(e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <Label className="font-bold">{t("symptoms")}</Label>
              <Textarea 
                placeholder="Describe how you feel..." 
                className="rounded-2xl min-h-[100px]"
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label className="font-bold">{t("duration")}</Label>
              <Input 
                placeholder="e.g. 2 days" 
                className="rounded-2xl h-12"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
              />
            </div>

            <div className="flex items-center gap-4">
              <Button variant="outline" className="flex-1 h-14 rounded-2xl border-dashed border-2">
                <Camera className="mr-2 w-5 h-5" /> {t("optional_image")}
              </Button>
            </div>

            <Button 
              className="w-full h-14 rounded-2xl text-lg font-bold shadow-lg" 
              onClick={handleSubmit}
              disabled={isSubmitting}
            >
              {isSubmitting ? <Loader2 className="animate-spin w-5 h-5" /> : <><Send className="mr-2 w-5 h-5" /> {t("submit_request")}</>}
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
