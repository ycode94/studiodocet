
"use client";

import { useLanguage } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  User as UserIcon, 
  Bell, 
  Settings, 
  LogOut, 
  Globe, 
  ShieldCheck, 
  CreditCard,
  ChevronRight
} from "lucide-react";
import Image from "next/image";

export default function AccountTab() {
  const { t, language, setLanguage } = useLanguage();
  const { user, logout } = useAuth();

  const menuItems = [
    { icon: <UserIcon className="text-blue-500" />, label: t("profile"), color: "bg-blue-50" },
    { icon: <Bell className="text-orange-500" />, label: "Notifications", color: "bg-orange-50", badge: "2" },
    { icon: <CreditCard className="text-green-500" />, label: "Payments", color: "bg-green-50" },
    { icon: <ShieldCheck className="text-purple-500" />, label: "Security", color: "bg-purple-50" },
    { icon: <Settings className="text-slate-500" />, label: t("settings"), color: "bg-slate-50" },
  ];

  return (
    <div className="p-6 space-y-8 pt-12 animate-in fade-in duration-500">
      <header className="flex flex-col items-center text-center space-y-4">
        <div className="relative">
          <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-xl">
            <Image 
              src={user ? "https://picsum.photos/seed/user/200/200" : "https://picsum.photos/seed/anon/200/200"} 
              alt="Avatar" 
              width={96} 
              height={96} 
            />
          </div>
          <Button size="icon" className="absolute bottom-0 right-0 w-8 h-8 rounded-full shadow-lg">
            <Settings className="w-4 h-4" />
          </Button>
        </div>
        <div>
          <h2 className="text-2xl font-bold">{user ? user.name : "Guest User"}</h2>
          <p className="text-muted-foreground text-sm font-medium">{user ? user.phone : "Please login"}</p>
        </div>
      </header>

      <div className="space-y-4">
        <Card className="border-none shadow-md rounded-[2rem] overflow-hidden">
          <CardContent className="p-2 space-y-1">
            {menuItems.map((item, idx) => (
              <Button 
                key={idx} 
                variant="ghost" 
                className="w-full justify-between h-14 rounded-2xl px-4 hover:bg-muted/30 group"
              >
                <div className="flex items-center gap-4">
                  <div className={`p-2 rounded-xl ${item.color}`}>
                    {item.icon}
                  </div>
                  <span className="font-bold text-sm">{item.label}</span>
                </div>
                <div className="flex items-center gap-2">
                  {item.badge && <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">{item.badge}</span>}
                  <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                </div>
              </Button>
            ))}
          </CardContent>
        </Card>

        <Card className="border-none shadow-md rounded-[2rem] overflow-hidden bg-primary/5">
          <CardContent className="p-6 space-y-4">
            <div className="flex items-center gap-3">
              <Globe className="text-primary w-5 h-5" />
              <span className="font-bold text-sm">{t("language")}</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Button 
                variant={language === "am" ? "default" : "outline"} 
                onClick={() => setLanguage("am")}
                className="rounded-xl font-bold border-none"
              >
                አማርኛ
              </Button>
              <Button 
                variant={language === "en" ? "default" : "outline"} 
                onClick={() => setLanguage("en")}
                className="rounded-xl font-bold border-none"
              >
                English
              </Button>
            </div>
          </CardContent>
        </Card>

        <Button 
          variant="destructive" 
          className="w-full h-14 rounded-2xl font-bold shadow-lg gap-2"
          onClick={logout}
        >
          <LogOut className="w-5 h-5" /> {t("logout")}
        </Button>
      </div>
    </div>
  );
}
