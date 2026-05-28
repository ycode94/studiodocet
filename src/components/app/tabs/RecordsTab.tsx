
"use client";

import { useLanguage } from "@/context/LanguageContext";
import { Card, CardContent } from "@/components/ui/card";
import { FileText, ClipboardList, Thermometer, FlaskConical, Clock } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const RECORDS = [
  { id: "1", type: "Prescription", title: "Amoxicillin 500mg", date: "Oct 12, 2024", provider: "Dr. Solomon T.", icon: <ClipboardList className="text-blue-500" /> },
  { id: "2", type: "Lab Result", title: "Blood Test - Normal", date: "Sep 25, 2024", provider: "Yekatit 12 Lab", icon: <FlaskConical className="text-purple-500" /> },
  { id: "3", type: "Note", title: "Post-Surgery Routine", date: "Aug 30, 2024", provider: "Dr. Henok B.", icon: <FileText className="text-green-500" /> },
  { id: "4", type: "Vital", title: "BP: 120/80 mmHg", date: "Aug 15, 2024", provider: "General Checkup", icon: <Thermometer className="text-red-500" /> },
];

export default function RecordsTab() {
  const { t } = useLanguage();

  return (
    <div className="p-6 space-y-6 pt-12 animate-in fade-in duration-500">
      <header>
        <h1 className="text-3xl font-bold text-primary">{t("records")}</h1>
        <p className="text-muted-foreground">Manage your medical history</p>
      </header>

      <Tabs defaultValue="patient" className="w-full">
        <TabsList className="grid w-full grid-cols-2 rounded-2xl h-12 p-1 bg-muted">
          <TabsTrigger value="patient" className="rounded-xl font-bold">Patient View</TabsTrigger>
          <TabsTrigger value="physician" className="rounded-xl font-bold">Physician Log</TabsTrigger>
        </TabsList>

        <TabsContent value="patient" className="space-y-4 mt-6">
          {RECORDS.map((rec) => (
            <Card key={rec.id} className="border-none shadow-md rounded-[2rem] overflow-hidden bg-white hover:bg-muted/5 transition-colors">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="p-3 bg-muted rounded-2xl">
                  {rec.icon}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-lg">{rec.title}</h3>
                    <span className="text-[10px] bg-muted px-2 py-0.5 rounded-full font-bold text-muted-foreground uppercase">{rec.type}</span>
                  </div>
                  <div className="flex items-center gap-3 mt-1">
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="w-3 h-3" /> {rec.date}
                    </div>
                    <span className="text-xs text-muted-foreground">• {rec.provider}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="physician" className="mt-6 text-center py-20 bg-muted/20 rounded-[3rem]">
          <p className="text-muted-foreground font-medium">Please login as a physician to see specialized clinical notes.</p>
        </TabsContent>
      </Tabs>
    </div>
  );
}
