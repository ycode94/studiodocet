
"use client";

import { useLanguage } from "@/context/LanguageContext";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Info, 
  HelpCircle, 
  MessageSquare, 
  ShieldAlert, 
  PhoneCall, 
  FileLock2,
  ChevronRight,
  Stethoscope
} from "lucide-react";

export default function MoreTab() {
  const { t } = useLanguage();

  const sections = [
    { icon: <Info className="text-blue-500" />, label: t("about_us") },
    { icon: <HelpCircle className="text-orange-500" />, label: t("help") },
    { icon: <MessageSquare className="text-green-500" />, label: t("faq") },
    { icon: <PhoneCall className="text-slate-500" />, label: t("contact_us") },
    { icon: <FileLock2 className="text-purple-500" />, label: t("privacy_policy") },
  ];

  return (
    <div className="p-6 space-y-8 pt-12 animate-in fade-in duration-500">
      <header className="text-center space-y-3">
        <div className="w-16 h-16 bg-primary/10 rounded-3xl flex items-center justify-center mx-auto">
          <Stethoscope className="w-8 h-8 text-primary" />
        </div>
        <div>
          <h1 className="text-2xl font-bold">DocEt Ethiopia</h1>
          <p className="text-xs text-muted-foreground uppercase font-bold tracking-widest">Version 1.0.4</p>
        </div>
      </header>

      <section className="space-y-4">
        <h3 className="text-red-600 font-bold flex items-center gap-2 text-lg">
          <ShieldAlert className="w-5 h-5" /> {t("emergency")}
        </h3>
        <Card className="border-none shadow-lg rounded-[2rem] bg-red-50 text-red-900 border-l-8 border-l-red-600">
          <CardContent className="p-6 space-y-4">
            <p className="text-sm font-medium">If you are experiencing a life-threatening emergency, please call local emergency services immediately.</p>
            <div className="grid grid-cols-2 gap-3">
              <Button className="rounded-xl bg-red-600 hover:bg-red-700 font-bold gap-2">
                <PhoneCall className="w-4 h-4" /> 912
              </Button>
              <Button variant="outline" className="rounded-xl border-red-200 text-red-600 font-bold">
                Red Cross
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      <div className="space-y-2">
        {sections.map((item, idx) => (
          <Button 
            key={idx} 
            variant="ghost" 
            className="w-full justify-between h-14 rounded-2xl px-4 bg-white shadow-sm border-none mb-2"
          >
            <div className="flex items-center gap-4">
              <div className="p-2 bg-muted rounded-xl">
                {item.icon}
              </div>
              <span className="font-bold text-sm">{item.label}</span>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </Button>
        ))}
      </div>

      <div className="text-center pt-8">
        <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">DocEt Telemedicine © 2025</p>
        <p className="text-[10px] text-muted-foreground mt-1">Addis Ababa, Ethiopia</p>
      </div>
    </div>
  );
}
