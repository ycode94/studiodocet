
"use client";

import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { Button } from "@/components/ui/button";
import { 
  Home as HomeIcon, 
  LogIn, 
  FileText, 
  BookOpen, 
  User as UserIcon, 
  MoreHorizontal 
} from "lucide-react";
import { useState } from "react";
import HomeTab from "@/components/app/tabs/HomeTab";
import LoginTab from "@/components/app/tabs/LoginTab";
import RecordsTab from "@/components/app/tabs/RecordsTab";
import BlogTab from "@/components/app/tabs/BlogTab";
import AccountTab from "@/components/app/tabs/AccountTab";
import MoreTab from "@/components/app/tabs/MoreTab";

type TabType = "home" | "login" | "records" | "blog" | "account" | "more";

export default function Home() {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<TabType>("home");

  const renderContent = () => {
    switch (activeTab) {
      case "home": return <HomeTab />;
      case "login": return <LoginTab />;
      case "records": return <RecordsTab />;
      case "blog": return <BlogTab />;
      case "account": return <AccountTab />;
      case "more": return <MoreTab />;
      default: return <HomeTab />;
    }
  };

  const navItems = [
    { id: "home", label: t("home"), icon: <HomeIcon className="w-5 h-5" /> },
    { id: "login", label: t("login"), icon: <LogIn className="w-5 h-5" /> },
    { id: "records", label: t("records"), icon: <FileText className="w-5 h-5" /> },
    { id: "blog", label: t("blog"), icon: <BookOpen className="w-5 h-5" /> },
    { id: "account", label: t("account"), icon: <UserIcon className="w-5 h-5" /> },
    { id: "more", label: t("more"), icon: <MoreHorizontal className="w-5 h-5" /> },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background pb-24">
      <main className="flex-1 w-full max-w-md mx-auto">
        {renderContent()}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 h-20 bg-white border-t flex items-center justify-around px-2 rounded-t-[2.5rem] shadow-[0_-5px_25px_rgba(0,0,0,0.05)] z-50">
        {navItems.map((item) => (
          <Button
            key={item.id}
            variant="ghost"
            onClick={() => setActiveTab(item.id as TabType)}
            className={`flex flex-col h-auto py-2 px-1 rounded-2xl transition-all duration-300 min-w-[60px] ${
              activeTab === item.id 
                ? "text-primary bg-primary/10 scale-110" 
                : "text-muted-foreground opacity-60"
            }`}
          >
            {item.icon}
            <span className="text-[10px] font-bold mt-1 tracking-tight">
              {item.label}
            </span>
          </Button>
        ))}
      </nav>
    </div>
  );
}
