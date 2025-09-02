import { notFound } from "next/navigation";
import Script from "next/script";
import type { Metadata, ResolvingMetadata } from "next";
import { apps, type App } from "@/app/apps-data";
import { slugify } from "@/lib/utils";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import Link from "next/link";

export const revalidate = 60 * 60 * 24; // ISR: 24h
export const dynamicParams = true;

// Generate static paths for top apps to ensure they are built at deploy time
export async function generateStaticParams() {
  // Pre-build the first 5 apps for this example
  return apps.slice(0, 5).map((app) => ({
    slug: slugify(app.name),
  }));
}

async function getAppBySlug(slug: string): Promise<App | undefined> {
  return apps.find((app) => slugify(app.name) === slug);
}

export async function generateMetadata(
  { params }: { params: { slug: string } },
  parent: ResolvingMetadata
): Promise<Metadata> {
  const app = await getAppBySlug(params.slug);
  if (!app) {
    return {};
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://appsgu.com';
  const canonical = `/apps/${params.slug}`;
  const title = `${app.name} | Features & Free Download | AppsGrid`;
  const description = `Download ${app.name} for free on iOS & Android. ${app.description}. Get it now from AppsGrid and enhance your experience.`;

  return {
    title: title,
    description: description,
    alternates: {
      canonical: canonical,
    },
    openGraph: {
      url: `${siteUrl}${canonical}`,
      title: title,
      description: description,
      images: [{
        url: app.imageUrl,
        width: 200,
        height: 200,
        alt: `${app.name} App Icon`
      }],
      type: "website",
      siteName: 'AppsGrid'
    },
    twitter: {
      card: "summary_large_image",
      title: title,
      description: description,
      images: [app.imageUrl],
    },
     robots: {
      index: true,
      follow: true,
      googleBot: { 'max-image-preview': 'large', 'max-snippet': -1 }
    }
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
  
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://appsgu.com';
  const pageUrl = `${siteUrl}/apps/${slugify(app.name)}`;

  const softwareJsonLd = {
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
    url: pageUrl,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };
  
  const faqJsonLd = app.faq && app.faq.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: app.faq.map(item => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a
      }
    }))
  } : null;

  const jsonLd = [softwareJsonLd];
  if (faqJsonLd) {
    jsonLd.push(faqJsonLd as any);
  }


  return (
    <>
      <div className="container mx-auto max-w-4xl py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Left Sidebar */}
          <div className="md:col-span-1 flex flex-col items-center">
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
            <div className="text-center mt-4 text-sm text-muted-foreground">
              By {app.author}
            </div>
            <Badge variant="secondary" className="mt-2">{app.category}</Badge>
            <Link href={`/?category=${app.category}`} className="text-primary text-sm mt-2 hover:underline">
              More {app.category} apps
            </Link>
          </div>

          {/* Main Content */}
          <div className="md:col-span-2">
            <h1 className="text-4xl font-bold tracking-tight mb-4">{app.name} for iOS & Android</h1>
            <p className="text-foreground/80 leading-relaxed mb-6">{app.description}</p>
            
            <Separator className="my-6" />

            <article className="prose prose-invert max-w-none">
              <h2 className="text-2xl font-semibold mb-3">About {app.name}</h2>
              <p>
                {app.longDescription || `Learn more about the features and benefits of using ${app.name}. This application is designed to provide a rich experience on both iOS and Android devices, offering unique functionalities tailored to its category.`}
              </p>

              {app.features && app.features.length > 0 && (
                <>
                  <h2 className="text-2xl font-semibold mt-6 mb-3">Key Features</h2>
                  <ul className="list-disc pl-5 space-y-2">
                    {app.features.map((feature, index) => (
                      <li key={index}>{feature}</li>
                    ))}
                  </ul>
                </>
              )}
            </article>

            {app.faq && app.faq.length > 0 && (
               <>
                <Separator className="my-8" />
                <h2 className="text-2xl font-semibold mb-4">Frequently Asked Questions</h2>
                <Accordion type="single" collapsible className="w-full">
                  {app.faq.map((item, index) => (
                     <AccordionItem value={`item-${index}`} key={index}>
                       <AccordionTrigger>{item.q}</AccordionTrigger>
                       <AccordionContent>
                         {item.a}
                       </AccordionContent>
                     </AccordionItem>
                  ))}
                </Accordion>
               </>
            )}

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
