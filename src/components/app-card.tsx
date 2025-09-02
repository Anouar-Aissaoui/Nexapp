"use client";

import { useState } from "react";
import type { App } from "@/app/apps-data";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import Image from "next/image";
import { AppDetailDialog } from "./app-detail-dialog";

export function AppCard({ app }: { app: App }) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <div className="flex items-center gap-4 p-4 border rounded-lg bg-card cursor-pointer hover:shadow-md transition-shadow duration-200">
          <Image
            src={app.imageUrl}
            alt={app.name}
            width={64}
            height={64}
            className="rounded-xl object-cover"
            data-ai-hint="app icon"
          />
          <div className="flex-1 overflow-hidden">
            <div className="text-xs text-accent font-semibold">{app.author.toUpperCase()}</div>
            <div className="font-bold text-card-foreground truncate">{app.name}</div>
            <div className="text-sm text-muted-foreground truncate">{app.description}</div>
          </div>
        </div>
      </DialogTrigger>
      {open && <AppDetailDialog app={app} />}
    </Dialog>
  );
}
