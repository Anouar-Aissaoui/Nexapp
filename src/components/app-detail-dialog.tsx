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
import { Loader2, Wand2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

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
    <DialogContent className="sm:max-w-[425px]">
      <DialogHeader>
        <div className="flex items-center gap-4 mb-4">
          <Image
            src={app.imageUrl}
            alt={app.name}
            width={80}
            height={80}
            className="rounded-2xl"
            data-ai-hint="app icon"
          />
          <div className="space-y-1">
            <DialogTitle className="text-2xl font-bold">{app.name}</DialogTitle>
            <DialogDescription className="text-accent font-semibold">
              {app.author.toUpperCase()}
            </DialogDescription>
          </div>
        </div>
        <p className="text-sm text-muted-foreground">{app.description}</p>
      </DialogHeader>

      <div className="space-y-4 py-4">
        <div>
          <Button
            onClick={handleSuggestCategories}
            disabled={isLoading}
            variant="outline"
          >
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Wand2 className="mr-2 h-4 w-4" />
            )}
            Suggest Categories with AI
          </Button>
        </div>

        {suggestions.length > 0 && (
          <div className="space-y-2">
            <h4 className="font-medium text-sm text-foreground">
              Suggested Categories:
            </h4>
            <div className="flex flex-wrap gap-2">
              {suggestions.map((category) => (
                <Badge key={category} variant="secondary">
                  {category}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </div>

      <DialogFooter>
        <Button asChild className="w-full" size="lg" disabled={!app.url}>
          <a href={app.url} target="_blank" rel="noopener noreferrer">
            Get App
          </a>
        </Button>
      </DialogFooter>
    </DialogContent>
  );
}
