import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { CartProvider } from "./components/store";
import { MotionEffects } from "./components/motion-effects";
const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"] });
const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"] });
export const metadata: Metadata = { title: "ANAHION · Bolsos artesanales", description: "Bolsos y tote bags personalizados, tejidos en Guayaquil.", icons: { icon: "/logo.jpg", apple: "/logo.jpg" }, openGraph: { title: "ANAHION · Bolsos artesanales", description: "Bolsos y tote bags personalizados, tejidos en Guayaquil.", images: ["/logo.jpg"] } };
export default function RootLayout({ children }: LayoutProps<"/">) { return <html lang="es" className={`${playfair.variable} ${jakarta.variable} scroll-smooth`}><body className="bg-[#fcf9f8] text-[#1c1b1b] antialiased"><CartProvider><MotionEffects />{children}</CartProvider></body></html>; }
