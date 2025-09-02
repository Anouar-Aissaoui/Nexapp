"use client";

import type { App } from "@/app/apps-data";
import {
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Download } from "lucide-react";
import { Separator } from "./ui/separator";

export function AppDetailDialog({ app }: { app: App }) {
  return (
    <DialogContent className="sm:max-w-md bg-background">
      <DialogHeader>
        <div className="flex items-center gap-4 mb-4">
          <Image
            src={app.imageUrl}
            alt={app.name}
            width={96}
            height={96}
            className="rounded-2xl border"
            data-ai-hint="app icon"
          />
          <div className="space-y-1.5">
            <DialogTitle className="text-2xl font-bold">{app.name}</DialogTitle>
            <DialogDescription>
              By <span className="font-semibold text-foreground">{app.author}</span>
            </DialogDescription>
             <Badge variant="secondary">{app.category}</Badge>
          </div>
        </div>
        <p className="text-sm text-muted-foreground pt-2">{app.description}</p>
      </DialogHeader>

      <Separator className="my-4" />

      <DialogFooter className="pt-4">
        <Button asChild className="w-full" size="lg" disabled={!app.url}>
          <a href={app.url} target="_blank" rel="noopener noreferrer">
            <Download className="mr-2" />
            Get App
          </a>
        </Button>
      </DialogFooter>
    </DialogContent>
  );
}
