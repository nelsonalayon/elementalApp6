import type { Metadata } from "next";

import { geistSans, cinzel, flavors } from "@/app/ui/fonts";
import "@/app/ui/globals.css"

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
      className={`${geistSans.variable} ${cinzel.variable} ${flavors.variable}  h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}