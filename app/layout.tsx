import type { Metadata } from "next";
import { Inter, Bebas_Neue } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Titan Forge Gym | Premium Fitness Facility",
  description:
    "Forge your body. Forge your life. Premium fitness facility offering specialized body transformation programs, professional personal training, and high-performance equipment.",
  keywords: [
    "gym",
    "fitness",
    "personal training",
    "body transformation",
    "strength training",
    "premium gym",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${bebasNeue.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-[#0a0a0a] text-white font-[var(--font-inter)]" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
