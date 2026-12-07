import type { Metadata } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";
import { THEME_BOOT_SCRIPT } from "@/components/ThemeToggle";

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });
const poppins = Poppins({ subsets: ["latin"], weight: ["300", "400", "600"], variable: "--font-poppins" });

export const metadata: Metadata = {
  title: "Marguin & María — ¡Nos casamos!",
  description: "Acompáñanos a celebrar la boda de Marguin & María.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${playfair.variable} ${poppins.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT_SCRIPT }} />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
