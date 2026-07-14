import type { Metadata } from "next";
import { Roboto_Mono } from "next/font/google";
import "./globals.css";

const robotoMono = Roboto_Mono({
  variable: "--font-roboto-mono",
  subsets: ["latin"],
  weight: ["100", "300", "400"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Unordinary Software",
  description: "Useful software for uncommon problems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${robotoMono.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
