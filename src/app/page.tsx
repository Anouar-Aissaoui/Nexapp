"use client";

import { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { apps } from "./apps-data";
import { Logo } from "@/components/logo";
import { Search, LayoutGrid, List, SlidersHorizontal, Gamepad2, Film, UtilityPole, PiggyBank, Smile } from "lucide-react";
import { AppCard } from "@/components/app-card";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = useMemo(() => {
    const allCategories = ["All", ...Array.from(new Set(apps.map((app) => app.category)))];
    return allCategories;
  }, []);

  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case 'games': return <Gamepad2 />;
      case 'entertainment': return <Film />;
      case 'utilities': return <UtilityPole />;
      case 'finance': return <PiggyBank />;
      case 'social': return <Smile />;
      default: return <LayoutGrid />;
    }
  }

  const filteredApps = useMemo(() => {
    let filtered = apps;

    if (selectedCategory !== "All") {
      filtered = filtered.filter((app) => app.category === selectedCategory);
    }

    if (searchQuery) {
      filtered = filtered.filter(
        (app) =>
          app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          app.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    return filtered;
  }, [searchQuery, selectedCategory]);

  return (
    <SidebarProvider>
      <div className="min-h-screen bg-background text-foreground">
        <div className="flex">
          <Sidebar collapsible="icon" className="border-r border-border/20">
            <SidebarHeader>
              <div className="flex items-center gap-2 p-2">
                <Logo className="h-8 w-8 text-primary" />
                <span className="font-bold text-lg group-data-[collapsible=icon]:hidden">
                  AppsGrid
                </span>
              </div>
            </SidebarHeader>
            <SidebarContent>
              <SidebarMenu>
                {categories.map((category) => (
                  <SidebarMenuItem key={category}>
                    <SidebarMenuButton
                      onClick={() => setSelectedCategory(category)}
                      isActive={selectedCategory === category}
                      tooltip={{ children: category, side: 'right' }}
                    >
                      {getCategoryIcon(category)}
                      <span>{category}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarContent>
          </Sidebar>
          <SidebarInset>
            <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-4 md:px-6">
              <SidebarTrigger className="md:hidden" />
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search for an app..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-10 w-full rounded-full bg-secondary shadow-none"
                />
              </div>
            </header>

            <main className="container mx-auto py-8 px-4 md:px-6">
              <section>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredApps.map((app) => (
                    <AppCard key={app.name} app={app} />
                  ))}
                </div>
                {filteredApps.length === 0 && (
                   <div className="col-span-full text-center py-20">
                     <p className="text-muted-foreground">No apps found. Try a different search or category.</p>
                   </div>
                )}
              </section>
            </main>
          </SidebarInset>
        </div>
      </div>
    </SidebarProvider>
  );
}
