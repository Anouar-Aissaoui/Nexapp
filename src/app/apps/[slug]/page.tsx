import { notFound } from "next/navigation";
import Script from "next/script";
import type { Metadata, ResolvingMetadata } from "next";
import { apps, type App } from "@/app/apps-data";
import { slugify } from "@/lib/utils";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Download, Star } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export const revalidate = 60 * 60 * 24; // ISR: 24h
export const dynamicParams = false;

// Generate static paths for all apps
export async function generateStaticParams() {
  return apps.map((app) => ({
    slug: slugify(app.name),
  }));
}

// Find app by slug
async function getAppBySlug(slug: string): Promise<App | undefined> {
  return apps.find((app) => slugify(app.name) === slug);
}

// Generate metadata for each app page
export async function generateMetadata(
  { params }: { params: { slug: string } },
  parent: ResolvingMetadata
): Promise<Metadata> {
  const app = await getAppBySlug(params.slug);
  if (!app) {
    return {};
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com';
  const canonical = `/apps/${params.slug}`;

  return {
    title: `${app.name} - App Details`,
    description: app.description,
    alternates: {
      canonical: canonical,
    },
    openGraph: {
      url: `${siteUrl}${canonical}`,
      title: app.name,
      description: app.description,
      images: [app.imageUrl],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: app.name,
      description: app.description,
      images: [app.imageUrl],
    },
  };
}

export default async function AppPage({
  params,
}: {
  params: { slug: string };
}) {
  const app = await getAppBySlug(params.slug);

  if (!app) {
    return notFound();
  }
  
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com';

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: app.name,
    description: app.description,
    applicationCategory: app.category,
    operatingSystem: "iOS, Android",
    author: {
      "@type": "Person",
      name: app.author,
    },
    image: app.imageUrl,
    url: `${siteUrl}/apps/${slugify(app.name)}`,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  return (
    <>
      <div className="container mx-auto max-w-4xl py-12">
        <div className="flex flex-col md:flex-row items-start gap-8">
          <div className="w-full md:w-1/3 flex flex-col items-center">
            <Image
              src={app.imageUrl}
              alt={`${app.name} icon`}
              width={200}
              height={200}
              className="rounded-3xl border-2 border-secondary shadow-lg mb-4"
              data-ai-hint="app icon"
            />
             <Button asChild className="w-full mt-4" size="lg" disabled={!app.url}>
              <a href={app.url} target="_blank" rel="noopener noreferrer">
                <Download className="mr-2" />
                Get App
              </a>
            </Button>
          </div>
          <div className="w-full md:w-2/3">
            <Badge variant="secondary" className="mb-2">{app.category}</Badge>
            <h1 className="text-4xl font-bold tracking-tight mb-2">{app.name}</h1>
            <p className="text-lg text-muted-foreground">
              By <span className="font-semibold text-foreground">{app.author}</span>
            </p>
            <Separator className="my-6" />
            <h2 className="text-2xl font-semibold mb-3">Description</h2>
            <p className="text-foreground/80 leading-relaxed">{app.description}</p>
          </div>
        </div>
      </div>
      <Script
        id="ld-json"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
