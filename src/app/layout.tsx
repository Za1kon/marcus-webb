import type { Metadata } from "next";
import { Plus_Jakarta_Sans, DM_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Marcus Webb — Executive Coach & Leadership Advisor",
  description:
    "Helping founders and executives build with intention. 1:1 coaching, group programs, and keynote speaking.",
  openGraph: {
    title: "Marcus Webb — Executive Coach & Leadership Advisor",
    description: "Helping founders and executives build with intention.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Marcus Webb — Executive Coach & Leadership Advisor",
    description: "Helping founders and executives build with intention.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${jakarta.variable} ${dmSans.variable}`}>
        {children}
      </body>
    </html>
  );
}
