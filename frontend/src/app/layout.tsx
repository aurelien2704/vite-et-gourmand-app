import Navbar from "@/components/layout/Navbar";
import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "Vite & Gourmand - Traiteur à Bordeaux",
  description: "Traiteur bordelais pour tous vos événements : Anniversaires, mariages, séminaires d'entreprise, Noël, Pâques, ...",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
