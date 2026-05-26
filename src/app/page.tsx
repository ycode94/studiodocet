
"use client";

import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Stethoscope, Smartphone, Globe } from "lucide-react";
import PatientHome from "@/components/app/PatientHome";
import DoctorHome from "@/components/app/DoctorHome";
import AdminHome from "@/components/app/AdminHome";
import { useState } from "react";

export default function Home() {
  const { user, login } = useAuth();
  const { t, language, setLanguage } = useLanguage();
  const [phone, setPhone] = useState("");
  const [isOtpSent, setIsOtpSent] = useState(false);

  if (user) {
    if (user.role === "patient") return <PatientHome />;
    if (user.role === "doctor") return <DoctorHome />;
    if (user.role === "admin") return <AdminHome />;
  }

  return (
    <div className="flex flex-col min-h-screen bg-background items-center p-6 space-y-8 pt-12">
      <div className="text-center space-y-2">
        <div className="bg-primary p-4 rounded-3xl inline-block shadow-lg">
          <Stethoscope className="w-12 h-12 text-primary-foreground" />
        </div>
        <h1 className="text-4xl font-bold text-primary tracking-tight">DocEt</h1>
        <p className="text-muted-foreground font-medium">{t("welcome")}</p>
      </div>

      <Card className="w-full max-w-sm shadow-xl rounded-[2rem] border-none">
        <CardContent className="p-8 space-y-6">
          <div className="flex justify-center gap-2 mb-4">
            <Button 
              variant={language === "am" ? "default" : "outline"} 
              size="sm" 
              onClick={() => setLanguage("am")}
              className="rounded-full px-6"
            >
              አማርኛ
            </Button>
            <Button 
              variant={language === "en" ? "default" : "outline"} 
              size="sm" 
              onClick={() => setLanguage("en")}
              className="rounded-full px-6"
            >
              English
            </Button>
          </div>

          {!isOtpSent ? (
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-semibold ml-1">{t("phone")}</label>
                <div className="relative">
                  <Smartphone className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                  <Input 
                    placeholder="+251 ..." 
                    className="pl-10 h-12 rounded-2xl"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
              </div>
              <Button 
                className="w-full h-12 rounded-2xl text-lg font-bold shadow-md hover:shadow-lg transition-all"
                onClick={() => setIsOtpSent(true)}
              >
                {t("login")}
              </Button>
            </div>
          ) : (
            <div className="space-y-4 animate-in slide-in-from-bottom-2">
              <div className="space-y-2">
                <label className="text-sm font-semibold ml-1">{t("otp_code")}</label>
                <Input placeholder="----" className="text-center text-2xl tracking-[1rem] h-12 rounded-2xl" maxLength={4} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Button variant="outline" className="w-full h-12 rounded-2xl font-bold" onClick={() => login("patient")}>
                  Patient
                </Button>
                <Button className="w-full h-12 rounded-2xl font-bold" onClick={() => login("doctor")}>
                  Doctor
                </Button>
              </div>
              <Button variant="link" className="w-full" onClick={() => setIsOtpSent(false)}>
                Change Number
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="mt-auto text-sm text-muted-foreground opacity-60 pb-4">
        DocEt © 2025 Ethiopia
      </div>
    </div>
  );
}
