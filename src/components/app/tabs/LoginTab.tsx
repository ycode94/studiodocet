
"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useAuth, UserRole } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Smartphone, Lock, User as UserIcon, ShieldCheck } from "lucide-react";

export default function LoginTab() {
  const { t } = useLanguage();
  const { login, user } = useAuth();
  const [role, setRole] = useState<UserRole>("patient");

  if (user) {
    return (
      <div className="p-8 text-center space-y-4 pt-20">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
          <ShieldCheck className="w-10 h-10 text-green-600" />
        </div>
        <h2 className="text-2xl font-bold">Logged in as {user.name}</h2>
        <p className="text-muted-foreground">You are currently signed in to your {user.role} account.</p>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-8 pt-12 animate-in slide-in-from-bottom-4 duration-500">
      <div className="text-center space-y-2">
        <div className="bg-primary p-4 rounded-3xl inline-block shadow-lg">
          <UserIcon className="w-10 h-10 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-primary">{t("login")}</h1>
        <p className="text-muted-foreground">{t("welcome")}</p>
      </div>

      <Tabs defaultValue="patient" className="w-full" onValueChange={(v) => setRole(v as UserRole)}>
        <TabsList className="grid w-full grid-cols-2 rounded-2xl h-12 p-1 bg-muted">
          <TabsTrigger value="patient" className="rounded-xl font-bold">{t("patient_login")}</TabsTrigger>
          <TabsTrigger value="doctor" className="rounded-xl font-bold">{t("physician_login")}</TabsTrigger>
        </TabsList>

        <Card className="mt-6 border-none shadow-xl rounded-[2.5rem]">
          <CardContent className="p-8 space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-bold ml-1">{t("phone")}</label>
                <div className="relative">
                  <Smartphone className="absolute left-3 top-3.5 w-4 h-4 text-muted-foreground" />
                  <Input placeholder="+251 ..." className="pl-10 h-12 rounded-2xl border-none bg-muted/30" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold ml-1">{t("otp_code")}</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3.5 w-4 h-4 text-muted-foreground" />
                  <Input type="password" placeholder="••••" className="pl-10 h-12 rounded-2xl border-none bg-muted/30" />
                </div>
              </div>
            </div>

            <Button className="w-full h-14 rounded-2xl text-lg font-bold shadow-lg" onClick={() => login(role)}>
              {t("login")}
            </Button>

            <div className="flex flex-col items-center gap-2">
              <Button variant="link" className="text-muted-foreground h-auto p-0">{t("forgot_password")}</Button>
              <div className="text-sm text-muted-foreground">
                Don't have an account? <Button variant="link" className="p-0 h-auto font-bold text-primary">{t("signup")}</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </Tabs>
    </div>
  );
}
