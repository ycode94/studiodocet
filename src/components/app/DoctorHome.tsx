
"use client";

import { useLanguage } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { 
  Users, 
  Calendar, 
  Settings, 
  Bell, 
  Check, 
  X, 
  Clock, 
  AlertCircle
} from "lucide-react";
import { useState } from "react";
import Image from "next/image";

export default function DoctorHome() {
  const { t } = useLanguage();
  const { logout } = useAuth();
  const [isOnline, setIsOnline] = useState(true);

  const pendingRequests = [
    { id: "1", name: "Abebe Bekele", type: "General Medicine", time: "2 min ago", complaint: "Persistent high fever and cough" },
    { id: "2", name: "Sarah Yohannes", type: "Pediatrics", time: "10 min ago", complaint: "Child has skin rash on arms" },
  ];

  return (
    <div className="flex flex-col min-h-svh bg-background pb-20">
      <header className="p-6 pb-2 pt-8 flex justify-between items-center bg-white rounded-b-[2rem] shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-secondary">
            <Image src="https://picsum.photos/seed/doctor/200/200" alt="Doctor" width={48} height={48} />
          </div>
          <div>
            <h1 className="text-xl font-bold">Dr. Solomon</h1>
            <p className="text-xs text-muted-foreground">Internal Medicine</p>
          </div>
        </div>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="w-6 h-6" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
        </Button>
      </header>

      <main className="flex-1 p-6 space-y-8 overflow-y-auto">
        <Card className="border-none shadow-lg rounded-[2rem] bg-primary text-primary-foreground">
          <CardContent className="p-6 flex items-center justify-between">
            <div className="space-y-1">
              <h3 className="text-lg font-bold">{t("availability")}</h3>
              <p className="text-sm opacity-80">{isOnline ? t("online") : t("offline")}</p>
            </div>
            <Switch 
              checked={isOnline} 
              onCheckedChange={setIsOnline} 
              className="data-[state=checked]:bg-secondary"
            />
          </CardContent>
        </Card>

        <section className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold">{t("pending_requests")}</h3>
            <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-xs font-bold">
              {pendingRequests.length} New
            </span>
          </div>

          <div className="space-y-4">
            {pendingRequests.map((req) => (
              <Card key={req.id} className="border-none shadow-md rounded-3xl overflow-hidden">
                <CardContent className="p-6 space-y-4">
                  <div className="flex justify-between">
                    <div className="flex gap-3">
                      <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center font-bold">
                        {req.name[0]}
                      </div>
                      <div>
                        <h4 className="font-bold">{req.name}</h4>
                        <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                          <Clock className="w-3 h-3" /> {req.time}
                        </div>
                      </div>
                    </div>
                    <span className="text-[10px] bg-secondary/10 text-secondary px-2 py-1 rounded-full self-start font-bold">
                      {req.type}
                    </span>
                  </div>
                  
                  <div className="bg-muted/30 p-3 rounded-xl border border-muted/50">
                    <p className="text-xs italic leading-relaxed">"{req.complaint}"</p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <Button variant="outline" className="rounded-2xl border-2 h-12 font-bold text-red-500 hover:bg-red-50">
                      <X className="mr-2 w-4 h-4" /> {t("reject")}
                    </Button>
                    <Button className="rounded-2xl h-12 font-bold bg-secondary hover:bg-secondary/90 shadow-md">
                      <Check className="mr-2 w-4 h-4" /> {t("accept")}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>

      <nav className="fixed bottom-0 left-0 right-0 h-20 bg-white border-t flex items-center justify-around px-4 rounded-t-[2.5rem] shadow-[0_-5px_20px_rgba(0,0,0,0.05)]">
        <Button variant="ghost" className="flex flex-col h-auto p-2 text-primary bg-primary/5 rounded-xl">
          <Users className="w-7 h-7" />
          <span className="text-[10px] font-bold mt-1">Consults</span>
        </Button>
        <Button variant="ghost" className="flex flex-col h-auto p-2 text-muted-foreground">
          <Calendar className="w-6 h-6" />
          <span className="text-[10px] font-bold mt-1">Schedule</span>
        </Button>
        <Button variant="ghost" className="flex flex-col h-auto p-2 text-muted-foreground">
          <Settings className="w-6 h-6" />
          <span className="text-[10px] font-bold mt-1">Settings</span>
        </Button>
        <Button variant="ghost" className="flex flex-col h-auto p-2 text-red-500" onClick={logout}>
          <AlertCircle className="w-6 h-6" />
          <span className="text-[10px] font-bold mt-1">Exit</span>
        </Button>
      </nav>
    </div>
  );
}
