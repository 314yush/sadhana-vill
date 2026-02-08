import type { Metadata } from "next";
import { Lora, DM_Sans } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sadhana Village | A place which our Special ones can call home",
  description:
    "Adults with special needs and volunteers live and work together as equals in extended family homes. Charitable trust in Pune since 1994.",
  openGraph: {
    title: "Sadhana Village | Community & Care",
    description:
      "A place which our Special ones can call home. Charitable trust supporting intellectually disabled adults and rural development.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${lora.variable} ${dmSans.variable} scroll-pt-20`}>
      <body className="min-h-screen bg-cream font-sans antialiased bg-section-warm">
        <a
          href="#content"
          className="absolute left-4 top-4 z-[100] -translate-y-full rounded-md bg-forest px-4 py-2 text-white transition-transform focus:translate-y-0 focus:outline-none focus:ring-2 focus:ring-forest focus:ring-offset-2"
        >
          Skip to content
        </a>
        <Nav />
        <main id="content" className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
