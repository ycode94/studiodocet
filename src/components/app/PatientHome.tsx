
"use client";

import { useLanguage } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { 
  Home, 
  MessageSquare, 
  User, 
  Search, 
  Plus, 
  Activity, 
  HeartPulse, 
  Baby, 
  Stethoscope, 
  Scissors, 
  Thermometer,
  Brain
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import ConsultationRequestModal from "./ConsultationRequestModal";

export default function PatientHome() {
  const { t } = useLanguage();
  const { logout } = useAuth();
  const [activeTab, setActiveTab] = useState("home");
  const [isConsultModalOpen, setIsConsultModalOpen] = useState(false);

  const categories = [
    { id: "gen", name: t("general_medicine"), icon: <Stethoscope className="w-8 h-8" />, color: "bg-blue-100 text-blue-600" },
    { id: "peds", name: t("pediatrics"), icon: <Baby className="w-8 h-8" />, color: "bg-orange-100 text-orange-600" },
    { id: "gyn", name: t("gynecology"), icon: <HeartPulse className="w-8 h-8" />, color: "bg-pink-100 text-pink-600" },
    { id: "derm", name: t("dermatology"), icon: <Thermometer className="w-8 h-8" />, color: "bg-green-100 text-green-600" },
    { id: "surg", name: t("surgery"), icon: <Scissors className="w-8 h-8" />, color: "bg-purple-100 text-purple-600" },
    { id: "mental", name: t("mental_health"), icon: <Brain className="w-8 h-8" />, color: "bg-cyan-100 text-cyan-600" },
  ];

  return (
    <div className="flex flex-col min-h-svh bg-background pb-20">
      <header className="p-6 pb-2 pt-8 flex justify-between items-center bg-white rounded-b-[2rem] shadow-sm">
        <div>
          <h2 className="text-xs text-muted-foreground uppercase font-bold tracking-widest">{t("welcome")}</h2>
          <h1 className="text-2xl font-bold">Abebe Bekele</h1>
        </div>
        <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-primary">
          <Image src="https://picsum.photos/seed/patient/200/200" alt="Profile" width={48} height={48} />
        </div>
      </header>

      <main className="flex-1 overflow-y-auto p-6 space-y-8">
        <section className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold">{t("categories")}</h3>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {categories.map((cat) => (
              <Card 
                key={cat.id} 
                className="border-none shadow-md rounded-2xl hover:scale-105 transition-transform cursor-pointer"
                onClick={() => setIsConsultModalOpen(true)}
              >
                <CardContent className="p-5 flex flex-col items-center space-y-3">
                  <div className={`p-4 rounded-2xl ${cat.color}`}>
                    {cat.icon}
                  </div>
                  <span className="text-sm font-bold text-center">{cat.name}</span>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h3 className="text-xl font-bold">{t("pending_requests")}</h3>
          <Card className="border-none shadow-md rounded-2xl bg-secondary/10">
            <CardContent className="p-6 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="bg-white p-3 rounded-xl shadow-sm">
                  <Activity className="text-secondary w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold">General Consultation</h4>
                  <p className="text-xs text-muted-foreground">Status: Finding Doctor...</p>
                </div>
              </div>
              <Button size="sm" variant="ghost" className="text-secondary font-bold">Details</Button>
            </CardContent>
          </Card>
        </section>
      </main>

      <ConsultationRequestModal 
        isOpen={isConsultModalOpen} 
        onClose={() => setIsConsultModalOpen(false)} 
      />

      <nav className="fixed bottom-0 left-0 right-0 h-20 bg-white border-t flex items-center justify-around px-4 rounded-t-[2.5rem] shadow-[0_-5px_20px_rgba(0,0,0,0.05)] z-40">
        <Button 
          variant="ghost" 
          className={`flex flex-col h-auto p-2 rounded-xl transition-all ${activeTab === "home" ? "text-primary bg-primary/5" : "text-muted-foreground"}`}
          onClick={() => setActiveTab("home")}
        >
          <Home className={activeTab === "home" ? "w-7 h-7" : "w-6 h-6"} />
          <span className="text-[10px] font-bold mt-1">Home</span>
        </Button>
        <Button 
          variant="ghost" 
          className={`flex flex-col h-auto p-2 rounded-xl ${activeTab === "chat" ? "text-primary bg-primary/5" : "text-muted-foreground"}`}
          onClick={() => setActiveTab("chat")}
        >
          <MessageSquare className={activeTab === "chat" ? "w-7 h-7" : "w-6 h-6"} />
          <span className="text-[10px] font-bold mt-1">Chat</span>
        </Button>
        <Button 
          variant="ghost" 
          className={`flex flex-col h-auto p-2 rounded-xl ${activeTab === "profile" ? "text-primary bg-primary/5" : "text-muted-foreground"}`}
          onClick={() => setActiveTab("profile")}
        >
          <User className={activeTab === "profile" ? "w-7 h-7" : "w-6 h-6"} />
          <span className="text-[10px] font-bold mt-1">Profile</span>
        </Button>
        <Button variant="ghost" className="flex flex-col h-auto p-2 text-red-500" onClick={logout}>
          <User className="w-6 h-6 rotate-180" />
          <span className="text-[10px] font-bold mt-1">Logout</span>
        </Button>
      </nav>

      <Button 
        size="lg" 
        className="fixed bottom-24 right-6 h-16 w-16 rounded-full shadow-2xl z-50 p-0 flex items-center justify-center animate-bounce-slow"
        onClick={() => setIsConsultModalOpen(true)}
      >
        <Plus className="w-8 h-8" />
      </Button>
    </div>
  );
}
