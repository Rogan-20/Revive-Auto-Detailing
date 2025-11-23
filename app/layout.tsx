import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./Components/Navbar"; // Import is here

export const metadata: Metadata = {
  title: "Revive Auto Detailing",
  description: "Benoni's Premier Auto Care",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-neutral-950 text-white">
        <Navbar />  {/* Navbar sits on top of everything */}
        {children}
      </body>
    </html>
  );
}