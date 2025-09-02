'use client';

import { notFound } from "next/navigation";
import Script from "next/script";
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
import { useEffect, useState } from "react";

// This function can be uncommented for ISR (Incremental Static Regeneration)
// export const revalidate = 60 * 60 * 24; // ISR: 24h
export const dynamicParams = true;

// This can be used to pre-build top pages
// export async function generateStaticParams() {
//   return apps.slice(0, 5).map((app) => ({
//     slug: slugify(app.name),
//   }));
// }

async function getAppBySlug(slug: string): Promise<App | undefined> {
  return apps.find((app) => slugify(app.name) === slug);
}


// NOTE: generateMetadata is a server-only function.
// To use it with a client component, it would need to be moved to a parent layout or page.
// For now, we are managing metadata directly within the client component's effect.

declare global {
  interface Window {
    call_locker?: () => void;
  }
}

export default function AppPage({
  params,
}: {
  params: { slug: string };
}) {
  const [app, setApp] = useState<App | undefined>();
  const [jsonLd, setJsonLd] = useState<object[]>([]);

  useEffect(() => {
    async function loadApp() {
      const appData = await getAppBySlug(params.slug);
      if (appData) {
        setApp(appData);

        const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://appsgu.com';
        const pageUrl = `${siteUrl}/apps/${slugify(appData.name)}`;
        const title = `${appData.name} | Features & Free Download | AppsGrid`;
        const description = `Download ${appData.name} for free on iOS & Android. ${appData.description}. Get it now from AppsGrid and enhance your experience.`;

        // Dynamically update metadata
        document.title = title;
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) metaDesc.setAttribute('content', description);
        
        const softwareJsonLd = {
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: appData.name,
          description: appData.description,
          applicationCategory: appData.category,
          operatingSystem: "iOS, Android",
          author: {
            "@type": "Person",
            name: appData.author,
          },
          image: appData.imageUrl,
          url: pageUrl,
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
          },
        };
        
        const faqJsonLd = appData.faq && appData.faq.length > 0 ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: appData.faq.map(item => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.a
            }
          }))
        } : null;

        const allLd = [softwareJsonLd];
        if (faqJsonLd) {
          allLd.push(faqJsonLd as any);
        }
        setJsonLd(allLd);

      } else {
        // If app not found, you might want to redirect or show a not found component
      }
    }
    loadApp();
  }, [params.slug]);


  if (!app) {
    // You could show a loading skeleton here
    return <div>Loading...</div>;
  }

  const handleGetAppClick = () => {
    if (window.call_locker) {
      window.call_locker();
    } else {
      console.error("call_locker function not found.");
      // Fallback behavior if the script doesn't load, e.g., redirect to app.url
      if(app.url) {
        window.open(app.url, '_blank');
      }
    }
  };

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
             <Button className="w-full mt-4" size="lg" onClick={handleGetAppClick}>
                <Download className="mr-2" />
                Get App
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
      {jsonLd.length > 0 && (
        <Script
          id="ld-json"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
    </>
  );
}
