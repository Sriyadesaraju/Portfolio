import type { Metadata } from "next";

import "../styles/globals.css";

import localFont from "next/font/local";

const golas = localFont({
  src: "../public/GolosText-Regular.ttf",
  variable: "--font-golas",
  weight: "400",
});

// Degular is not available on Google Fonts, so we'll use Archivo with different weights
// If you have Degular font files, you can add them locally
const degular = localFont({
  src: "../public/DegularDisplay-SemiboldItalic.otf",
  variable: "--font-degular",
  weight: "600",
  style: "italic",
});

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Personal Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${golas.variable} ${degular.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
