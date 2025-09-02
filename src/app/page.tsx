"use client";

import { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { apps } from "./apps-data";
import { Logo } from "@/components/logo";
import { Search } from "lucide-react";
import { AppCard } from "@/components/app-card";
import { Toaster } from "@/components/ui/toaster";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredApps = useMemo(() => {
    if (!searchQuery) return apps;
    return apps.filter(
      (app) =>
        app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        app.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="py-12 bg-primary text-primary-foreground">
        <div className="container mx-auto flex flex-col items-center justify-center text-center px-4">
          <Logo className="h-20 w-20 mb-4 text-accent" />
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter">
            AppsGrid
          </h1>
          <p className="text-lg text-primary-foreground/80 mt-2 max-w-2xl">
            #1 Free Mods Store for iOS & Android. Get any tweaked app with
            unlimited features.
          </p>
        </div>
      </header>

      <main className="container mx-auto py-10 px-4">
        <section className="mb-10 flex justify-center">
          <div className="relative w-full max-w-xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search for an app..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 h-12 text-lg rounded-full shadow-sm"
            />
          </div>
        </section>

        <section>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredApps.map((app) => (
              <AppCard key={app.name} app={app} />
            ))}
          </div>
        </section>
      </main>
      <Toaster />
      <footer className="py-6 mt-10 border-t">
        <div className="container mx-auto text-center text-muted-foreground text-sm">
          &copy; {new Date().getFullYear()} AppsGrid. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
