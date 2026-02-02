import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { Architects_Daughter } from "next/font/google";
import "./globals.css";

const fontSans = Architects_Daughter({
  weight: ["400"],
  subsets: ["latin"]
})

export const metadata: Metadata = {
  title: "Work in progress!",
  description: "Six Towers of Tessarion Homebrew Wiki",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body
          className={`${fontSans.className} antialiased min-h-dvh`}
        >
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
