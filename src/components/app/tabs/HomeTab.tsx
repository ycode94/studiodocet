
"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Search, Filter, Stethoscope, MapPin, Star } from "lucide-react";
import Image from "next/image";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

const PHYSICIANS = [
  { id: "1", name: "Dr. Solomon Tadesse", specialty: "Cardiologist", hospital: "Black Lion Hospital", photo: "https://picsum.photos/seed/doc1/400/400", rating: 4.8 },
  { id: "2", name: "Dr. Martha Kebede", specialty: "Pediatrician", hospital: "Yekatit 12 Hospital", photo: "https://picsum.photos/seed/doc2/400/400", rating: 4.9 },
  { id: "3", name: "Dr. Henok Bekele", specialty: "Surgeon", hospital: "St. Paul Hospital", photo: "https://picsum.photos/seed/doc3/400/400", rating: 4.7 },
  { id: "4", name: "Dr. Sara Yohannes", specialty: "Dermatologist", hospital: "Hayat Hospital", photo: "https://picsum.photos/seed/doc4/400/400", rating: 4.6 },
];

export default function HomeTab() {
  const { t } = useLanguage();
  const [search, setSearch] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState("All");

  const specialties = ["All", "General", "Cardiology", "Pediatrics", "Surgery", "Dermatology"];

  const filteredPhysicians = PHYSICIANS.filter(p => 
    (p.name.toLowerCase().includes(search.toLowerCase()) || p.specialty.toLowerCase().includes(search.toLowerCase())) &&
    (selectedSpecialty === "All" || p.specialty.includes(selectedSpecialty))
  );

  return (
    <div className="p-6 space-y-6 animate-in fade-in duration-500">
      <header className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-primary rounded-xl">
            <Stethoscope className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">DocEt</h1>
        </div>
        <p className="text-muted-foreground font-medium">{t("welcome")}</p>
      </header>

      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder={t("search_physician")} 
            className="pl-10 h-12 rounded-2xl bg-white border-none shadow-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Button variant="outline" className="h-12 w-12 rounded-2xl p-0 shadow-sm border-none bg-white">
          <Filter className="w-5 h-5 text-primary" />
        </Button>
      </div>

      <ScrollArea className="w-full whitespace-nowrap pb-2">
        <div className="flex gap-2">
          {specialties.map((s) => (
            <Button
              key={s}
              variant={selectedSpecialty === s ? "default" : "outline"}
              size="sm"
              className="rounded-full px-4 border-none shadow-sm"
              onClick={() => setSelectedSpecialty(s)}
            >
              {s}
            </Button>
          ))}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>

      <div className="grid grid-cols-1 gap-4">
        {filteredPhysicians.map((doc) => (
          <Card key={doc.id} className="border-none shadow-md rounded-[2rem] overflow-hidden group">
            <CardContent className="p-4 flex gap-4">
              <div className="relative w-24 h-24 rounded-2xl overflow-hidden shrink-0">
                <Image 
                  src={doc.photo} 
                  alt={doc.name} 
                  fill 
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                  data-ai-hint="doctor portrait"
                />
              </div>
              <div className="flex flex-col justify-between flex-1">
                <div>
                  <h3 className="font-bold text-lg leading-tight">{doc.name}</h3>
                  <p className="text-primary text-xs font-bold uppercase tracking-wider mt-1">{doc.specialty}</p>
                  <div className="flex items-center gap-1 text-muted-foreground text-xs mt-1">
                    <MapPin className="w-3 h-3" />
                    <span className="truncate">{doc.hospital}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center gap-1 bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full text-[10px] font-bold">
                    <Star className="w-3 h-3 fill-current" /> {doc.rating}
                  </div>
                  <Button size="sm" className="h-8 rounded-xl px-4 text-xs font-bold shadow-sm">
                    {t("book_now")}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
