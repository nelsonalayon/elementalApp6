import type { Metadata } from "next";

import { geistSans, cinzel, flavors } from "@/app/ui/fonts";
import "@/app/ui/globals.css"
import { Inter, Nunito_Sans } from "next/font/google";
import { cn } from "@/lib/utils";

const interHeading = Inter({subsets:['latin'],variable:'--font-heading'});

const nunitoSans = Nunito_Sans({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: "Elemental Apartamentos",
  description: "Dashboard con la información de los apartamentos de Elemental",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={cn("h-full", "antialiased", geistSans.variable, cinzel.variable, flavors.variable, "font-sans", nunitoSans.variable, interHeading.variable)}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}