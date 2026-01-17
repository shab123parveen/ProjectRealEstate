import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/auth-context";
import { PropertyProvider } from "@/context/property-context";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "RealEstate Pro | Premium Property Management Platform",
  description: "A luxury real estate management platform for property listings, analytics, and client management. Find your dream property with RealEstate Pro.",
  keywords: "real estate, property, luxury homes, property management, real estate analytics",
  openGraph: {
    title: "RealEstate Pro | Premium Property Management Platform",
    description: "A luxury real estate management platform for property listings, analytics, and client management.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        <AuthProvider>
          <PropertyProvider>
            {children}
            <Toaster />
          </PropertyProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
