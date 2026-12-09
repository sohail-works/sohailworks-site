import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/Navbar";
import CustomCursor from "@/components/CustomCursor";
import WhatsappButton from "@/components/WhatsAppButton";

const spaceGrotesk = localFont({
  src: "./fonts/SpaceGrotesk-VariableFont_wght.woff2",
  display: "swap",
  variable: "--font-display",
  weight: "300 700",
});

const jakarta = localFont({
  src: "./fonts/PlusJakartaSans-VariableFont_wght.woff2",
  display: "swap",
  variable: "--font-body",
  weight: "200 800",
});

const jetbrains = localFont({
  src: "./fonts/JetBrainsMono-VariableFont_wght.woff2",
  display: "swap",
  variable: "--font-mono",
  weight: "100 800",
});

export const metadata = {
  authors: [{ name: "Sohail Ashraf", url: "https://www.sohailworks.com" }],
  creator: "Sohail Ashraf",
  publisher: "SohailWorks",
  metadataBase: new URL("https://www.sohailworks.com"),
  title: "SohailWorks | GoHighLevel Expert, WordPress & Next.js Developer",
  description: "GoHighLevel expert for US & UK small businesses: GHL funnels, automation & CRM, plus WordPress sites and Next.js apps. 5+ years, 100+ orders. Get a quote.",
    alternates: {
    canonical: "https://www.sohailworks.com/",
  },
  openGraph: {
    title: "SohailWorks | GoHighLevel Expert, WordPress & Next.js Developer",
    description: "GoHighLevel expert for US & UK small businesses: GHL funnels, automation & CRM, plus WordPress sites and Next.js apps. 5+ years, 100+ orders. Get a quote.",
    url: "https://www.sohailworks.com",
    siteName: "SohailWorks",
    type: "website",
    images: [
      {
        url: "https://www.sohailworks.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "SohailWorks — GoHighLevel Expert, WordPress & Next.js Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SohailWorks | GoHighLevel Expert, WordPress & Next.js Developer",
    description: "GoHighLevel expert for US & UK small businesses: GHL funnels, automation & CRM, plus WordPress sites and Next.js apps. 5+ years, 100+ orders. Get a quote.",
    images: ["https://www.sohailworks.com/og-image.jpg"],
  },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": "https://www.sohailworks.com/#sohail-ashraf",
    name: "Sohail Ashraf",
    alternateName: "SohailWorks",
    jobTitle: "GoHighLevel Expert, WordPress & Next.js Developer",
    description:
      "I help US and UK small businesses turn more enquiries into booked clients through GoHighLevel automation and websites that convert.",
    image: "https://www.sohailworks.com/images/profile.webp",
    email: "sohail@sohailworks.com",
    telephone: "+44 7512 281222",
    knowsAbout: ["GoHighLevel", "WordPress", "React", "Next.js", "CRM automation"],
    areaServed: ["US", "GB"],
    url: "https://www.sohailworks.com",
    worksFor: { "@id": "https://www.sohailworks.com/#organization" },
    sameAs: [
      "https://www.linkedin.com/in/sohailworksdotcom",
      "https://github.com/sohail-works",
      "https://www.fiverr.com/sohailr20",
      "https://www.crunchbase.com/organization/sohailworks",
      "https://www.skool.com/@muhammad-sohail-ashraf-3315",
      "https://www.peopleperhour.com/freelancer/muhammad-sohail_ashraf-gohighlevel-expert-wordpress-react-zvaynvmq",
      "https://foursquare.com/v/sohailworks/6b127dbc4ee8534962d81764",
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://www.sohailworks.com/#organization",
    name: "SohailWorks",
    url: "https://www.sohailworks.com",
    logo: "https://www.sohailworks.com/images/logo.svg",
    description:
      "I help US and UK small businesses turn more enquiries into booked clients through GoHighLevel automation and websites that convert.",
    founder: { "@id": "https://www.sohailworks.com/#sohail-ashraf" },
    email: "sohail@sohailworks.com",
    telephone: "+44 7512 281222",
    address: {
      "@type": "PostalAddress",
      streetAddress: "3 North Street",
      addressLocality: "Falkirk",
      postalCode: "FK2 7NF",
      addressCountry: "GB",
    },
    sameAs: [
      "https://www.linkedin.com/in/sohailworksdotcom",
      "https://github.com/sohail-works",
      "https://www.fiverr.com/sohailr20",
      "https://www.crunchbase.com/organization/sohailworks",
      "https://www.skool.com/@muhammad-sohail-ashraf-3315",
      "https://www.peopleperhour.com/freelancer/muhammad-sohail_ashraf-gohighlevel-expert-wordpress-react-zvaynvmq",
      "https://foursquare.com/v/sohailworks/6b127dbc4ee8534962d81764",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+44 7512 281222",
      email: "sohail@sohailworks.com",
      contactType: "sales",
      areaServed: ["US", "GB"],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": "https://www.sohailworks.com/#professional-service",
    name: "SohailWorks",
    url: "https://www.sohailworks.com",
    description:
      "I help US and UK small businesses turn more enquiries into booked clients through GoHighLevel automation and websites that convert.",
    founder: { "@id": "https://www.sohailworks.com/#sohail-ashraf" },
    email: "sohail@sohailworks.com",
    telephone: "+44 7512 281222",
    address: {
      "@type": "PostalAddress",
      streetAddress: "3 North Street",
      addressLocality: "Falkirk",
      postalCode: "FK2 7NF",
      addressCountry: "GB",
    },
    areaServed: [
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "United Kingdom" },
    ],
    sameAs: [
      "https://www.linkedin.com/in/sohailworksdotcom",
      "https://github.com/sohail-works",
      "https://www.fiverr.com/sohailr20",
      "https://www.crunchbase.com/organization/sohailworks",
      "https://www.skool.com/@muhammad-sohail-ashraf-3315",
      "https://www.peopleperhour.com/freelancer/muhammad-sohail_ashraf-gohighlevel-expert-wordpress-react-zvaynvmq",
      "https://foursquare.com/v/sohailworks/6b127dbc4ee8534962d81764",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "GoHighLevel Expert Services",
            url: "https://www.sohailworks.com/gohighlevel-expert",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "CRM Consultant",
            url: "https://www.sohailworks.com/crm-consultant",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "WordPress Development Services",
            url: "https://www.sohailworks.com/wordpress-development-services",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Web App Development Services",
            url: "https://www.sohailworks.com/web-app-development-services",
          },
        },
      ],
    },
  },
];



export default function RootLayout({ children }) {
  return (
<html lang="en" data-scroll-behavior="smooth" className={` scroll-smooth ${spaceGrotesk.variable} ${jakarta.variable} ${jetbrains.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
      <Navbar />
      <CustomCursor />
      {children}
      <WhatsappButton />
      </body>
    </html>
  );
}
