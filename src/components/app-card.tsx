"use client";

import type { App } from "@/app/apps-data";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "./ui/badge";
import { slugify } from "@/lib/utils";

export function AppCard({ app }: { app: App }) {
  return (
    <Link href={`/apps/${slugify(app.name)}`}>
      <div className="flex flex-col gap-4 p-4 border rounded-xl bg-secondary/30 cursor-pointer hover:bg-secondary/60 hover:shadow-lg transition-all duration-300 group h-full">
        <div className="flex items-start gap-4">
          <Image
            src={app.imageUrl}
            alt={app.name}
            width={64}
            height={64}
            className="rounded-lg object-cover transition-transform duration-300 group-hover:scale-105"
            data-ai-hint="app icon"
          />
          <div className="flex-1 overflow-hidden pt-1">
            <div className="font-semibold text-card-foreground truncate text-base">{app.name}</div>
            <div className="text-sm text-muted-foreground truncate">{app.author}</div>
          </div>
        </div>
        <p className="text-sm text-muted-foreground line-clamp-2 h-10 flex-grow">{app.description}</p>
         <div className="flex items-center justify-between mt-auto pt-2">
          <Badge variant="outline" className="text-xs">{app.category}</Badge>
          <span className="text-xs font-medium text-primary group-hover:underline">View App</span>
        </div>
      </div>
    </Link>
  );
}
