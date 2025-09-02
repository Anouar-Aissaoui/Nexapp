"use client";

import type { App } from "@/app/apps-data";
import { useState } from "react";
import {
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { getCategorySuggestions } from "@/app/actions";
import { Badge } from "@/components/ui/badge";
import { Loader2, Sparkles, Download } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Separator } from "./ui/separator";

export function AppDetailDialog({ app }: { app: App }) {
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSuggestCategories = async () => {
    setIsLoading(true);
    setSuggestions([]);
    const result = await getCategorySuggestions(app.description);
    if (result.error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: result.error,
      });
    } else if (result.categories) {
      setSuggestions(result.categories);
    }
    setIsLoading(false);
  };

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

      <div className="space-y-4">
        <div>
          <Button
            onClick={handleSuggestCategories}
            disabled={isLoading}
            variant="ghost"
            className="text-sm"
          >
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="mr-2 h-4 w-4 text-primary" />
            )}
            Suggest Categories with AI
          </Button>
        </div>

        {suggestions.length > 0 && (
          <div className="space-y-2 animate-in fade-in duration-500">
            <h4 className="font-medium text-sm text-foreground">
              AI Suggestions:
            </h4>
            <div className="flex flex-wrap gap-2">
              {suggestions.map((category) => (
                <Badge key={category} variant="outline" className="border-primary/50 text-primary">
                  {category}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </div>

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
