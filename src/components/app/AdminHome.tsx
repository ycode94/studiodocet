
"use client";

import { useLanguage } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  ShieldCheck, 
  BarChart3, 
  Users2, 
  Settings2,
  AlertTriangle,
  FileText,
  Search
} from "lucide-react";
import { Input } from "@/components/ui/input";

export default function AdminHome() {
  const { t } = useLanguage();
  const { logout } = useAuth();

  const doctorVerifications = [
    { id: "1", name: "Dr. Kebede Kassahun", specialty: "Surgeon", docUrl: "#" },
    { id: "2", name: "Dr. Martha Tilahun", specialty: "Dermatology", docUrl: "#" },
  ];

  return (
    <div className="flex flex-col min-h-svh bg-background pb-20">
      <header className="p-6 pb-2 pt-8 flex justify-between items-center bg-white rounded-b-[2rem] shadow-sm">
        <div>
          <h1 className="text-2xl font-bold">Admin Panel</h1>
          <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider">System Overview</p>
        </div>
        <Button variant="destructive" size="sm" onClick={logout} className="rounded-full">Logout</Button>
      </header>

      <main className="flex-1 p-6 space-y-6 overflow-y-auto">
        <div className="grid grid-cols-2 gap-4">
          <Card className="border-none shadow-md rounded-3xl bg-blue-500 text-white">
            <CardContent className="p-5 space-y-1">
              <Users2 className="w-6 h-6 opacity-80" />
              <div className="text-2xl font-bold">1.2k</div>
              <div className="text-[10px] font-bold uppercase opacity-80">Total Users</div>
            </CardContent>
          </Card>
          <Card className="border-none shadow-md rounded-3xl bg-secondary text-white">
            <CardContent className="p-5 space-y-1">
              <BarChart3 className="w-6 h-6 opacity-80" />
              <div className="text-2xl font-bold">450</div>
              <div className="text-[10px] font-bold uppercase opacity-80">Consultations</div>
            </CardContent>
          </Card>
        </div>

        <section className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold">Pending Approvals</h3>
          </div>
          <div className="space-y-4">
            {doctorVerifications.map((doc) => (
              <Card key={doc.id} className="border-none shadow-md rounded-3xl overflow-hidden">
                <CardContent className="p-6 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-muted rounded-2xl">
                      <ShieldCheck className="text-primary w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold">{doc.name}</h4>
                      <p className="text-xs text-muted-foreground">{doc.specialty}</p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <Button size="sm" variant="outline" className="rounded-xl h-8">
                      <FileText className="w-3 h-3 mr-1" /> View Docs
                    </Button>
                    <Button size="sm" className="rounded-xl h-8 bg-green-500 hover:bg-green-600">
                      Approve
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h3 className="text-xl font-bold">Recent Alerts</h3>
          <Card className="border-none shadow-md rounded-3xl border-l-4 border-l-amber-500">
            <CardContent className="p-4 flex items-center gap-4">
              <AlertTriangle className="text-amber-500 w-6 h-6" />
              <p className="text-sm font-medium">3 doctors have been inactive for over 48 hours.</p>
            </CardContent>
          </Card>
        </section>
      </main>

      <nav className="fixed bottom-0 left-0 right-0 h-20 bg-white border-t flex items-center justify-around px-4 rounded-t-[2.5rem] shadow-lg">
        <Button variant="ghost" className="flex flex-col h-auto p-2 text-primary bg-primary/5 rounded-xl">
          <BarChart3 className="w-7 h-7" />
          <span className="text-[10px] font-bold mt-1">Dash</span>
        </Button>
        <Button variant="ghost" className="flex flex-col h-auto p-2 text-muted-foreground">
          <Users2 className="w-6 h-6" />
          <span className="text-[10px] font-bold mt-1">Users</span>
        </Button>
        <Button variant="ghost" className="flex flex-col h-auto p-2 text-muted-foreground">
          <ShieldCheck className="w-6 h-6" />
          <span className="text-[10px] font-bold mt-1">Verified</span>
        </Button>
        <Button variant="ghost" className="flex flex-col h-auto p-2 text-muted-foreground">
          <Settings2 className="w-6 h-6" />
          <span className="text-[10px] font-bold mt-1">System</span>
        </Button>
      </nav>
    </div>
  );
}
