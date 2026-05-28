
"use client";

import { useLanguage } from "@/context/LanguageContext";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import Image from "next/image";
import { BookOpen, Heart, Activity, Baby, Apple } from "lucide-react";

const ARTICLES = [
  { id: "1", category: "Nutrition", title: "Top 5 Superfoods in Ethiopia", author: "Dr. Marta", time: "5 min read", img: "https://picsum.photos/seed/food/600/400" },
  { id: "2", category: "Mental Health", title: "Coping with Stress at Work", author: "Dr. Henok", time: "8 min read", img: "https://picsum.photos/seed/mental2/600/400" },
  { id: "3", category: "Pediatrics", title: "Newborn Care Essentials", author: "Dr. Sara", time: "6 min read", img: "https://picsum.photos/seed/baby/600/400" },
];

export default function BlogTab() {
  const { t } = useLanguage();

  const categories = [
    { name: "General", icon: <Activity className="w-4 h-4" /> },
    { name: "Nutrition", icon: <Apple className="w-4 h-4" /> },
    { name: "Mental Health", icon: <Heart className="w-4 h-4" /> },
    { name: "Pediatrics", icon: <Baby className="w-4 h-4" /> },
  ];

  return (
    <div className="p-6 space-y-6 pt-12 animate-in fade-in duration-500">
      <header>
        <h1 className="text-3xl font-bold text-primary flex items-center gap-3">
          <BookOpen className="w-8 h-8" /> {t("blog")}
        </h1>
        <p className="text-muted-foreground">Expert advice for your wellbeing</p>
      </header>

      <ScrollArea className="w-full whitespace-nowrap pb-2">
        <div className="flex gap-2">
          {categories.map((c) => (
            <Button key={c.name} variant="outline" size="sm" className="rounded-full gap-2 border-none shadow-sm bg-white">
              {c.icon} {c.name}
            </Button>
          ))}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>

      <div className="space-y-6">
        {ARTICLES.map((art) => (
          <Card key={art.id} className="border-none shadow-lg rounded-[2.5rem] overflow-hidden bg-white">
            <div className="relative aspect-video w-full">
              <Image 
                src={art.img} 
                alt={art.title} 
                fill 
                className="object-cover" 
                data-ai-hint="healthy lifestyle"
              />
              <span className="absolute top-4 left-4 bg-primary/90 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest backdrop-blur-sm">
                {art.category}
              </span>
            </div>
            <CardContent className="p-6 space-y-3">
              <h3 className="text-xl font-bold leading-tight">{art.title}</h3>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span className="font-bold">{art.author}</span>
                <span>{art.time}</span>
              </div>
              <Button variant="link" className="p-0 h-auto font-bold text-primary">Read More →</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
