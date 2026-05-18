import { Geist, Cinzel, Story_Script } from "next/font/google";

export const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
}); 

export const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: "400",
});

export const flavors = Story_Script({
  variable: "--font-flavors",
  subsets: ["latin-ext"],
  weight: "400",
});