import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { CartProvider } from "./components/store";
const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"] });
const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"] });
export const metadata: Metadata = { title: "ANAHION · Bolsos artesanales", description: "Bolsos y tote bags personalizados, tejidos en Guayaquil." };
export default function RootLayout({ children }: LayoutProps<"/">) { return <html lang="es" className={`${playfair.variable} ${jakarta.variable}`}><body><CartProvider>{children}</CartProvider></body></html>; }
