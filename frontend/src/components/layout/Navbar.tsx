"use client"

import { Logo } from "@/components/common/Logo";
import { useMediaQuery } from "@/components/hooks/use-media-query";
import { navlinks } from "@/components/layout/navlinks";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer";
import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

/*Barre de Navigation responsive : Barre horizontale pour la version desktop, et burger menu pour la version mobile
*/

export default function Navbar() {
  /*On appelle la fonction useMediaQuery depuis "@/components/hooks/use-media-queries.tsx" 
  afin de changer le comportement de la barre de navigation lors du changement de la taille de la fenêtre*/
  //Mode desktop à partir de 1024px
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  //Fonction native Next.js pour détecter le lien actif
  const pathname = usePathname();

  //Permet de gérer l'ouverture et la fermeture du menu latéral sur mobile
  const [open, setOpen] = useState(false)

  return (
    <>
      <header className="sticky top-0 w-full bg-ink border-b border-copper">
        <div className="max-w-[1280px] mx-auto px-6 md:px-14 py-4 flex justify-between">
          {/*Composant Logo importé de @/components/common/Logo.tsx*/}
          <Logo />

          {/*Si on est sur desktop, on affiche la barre de navigation desktop*/}
          {isDesktop
            ? <nav className="flex items-center gap-9" aria-label="Navigation principale">

              {/*Récupère les liens et labels de navigation depuis navlinks.ts afin d'éviter la duplication de code */}
              {navlinks.map((navlink) => (
                <Link
                  key={navlink.href} href={navlink.href}
                  className={`text-[16px] tracking-[10%] uppercase 
                  hover:text-copperlight 
                  link ${pathname === navlink.href ? 'text-copperlight' : 'text-white'} `} // Application de la couleur copperlight sur le lien actif
                >
                  {navlink.label}
                </Link>
              ))}

              {/*Bouton Connexion */}
              <Link
                href="/pages/page-connexion"
                className="text-[16px] tracking-[10%] uppercase bg-copper px-6 py-3
                hover:bg-copperlight">
                Connexion
              </Link>
            </nav>

            //Sinon, on affiche le burger menu sur mobile
            : <nav className="flex justify-between items-center px-3">
              {/*Composant Shadcn "Drawer" qui permet  d'afficher un panneau latéral*/}
              <Drawer direction="right" open={open} onOpenChange={setOpen} > {/*Gère l'état d'ouverture et de fermeture du menu latéral sur mobile*/}
                <DrawerTrigger asChild >
                  <button className="text-white">
                    <Menu size={30} /> {/*Icône menu de Lucide React*/}
                  </button>
                </DrawerTrigger>

                <DrawerContent className="bg-ink">
                  <DrawerHeader>
                    <DrawerTitle className="py-6 text-center">
                      <Logo />{/*Composant Logo importé de @/components/common/Logo.tsx*/}
                    </DrawerTitle>
                  </DrawerHeader>

                  {/*Récupère les liens et labels de navigation depuis navlinks.ts afin d'éviter la duplication de code */}
                  <div className="flex flex-col gap-5 px-6 py-4">
                    {navlinks.map((navlink) => (
                      <Link
                        key={navlink.href} href={navlink.href}
                        className={`text-[16px] tracking-[10%] uppercase 
                        active:text-copperlight 
                        link ${pathname === navlink.href ? 'text-copperlight' : 'text-white'} `}// Application de la couleur copperlight sur le lien actif
                        onClick={() => setOpen(false)} //Ecouteur d'évènement qui ferme le panneau au clic sur un lien
                      >
                        {navlink.label}
                      </Link>
                    ))}
                  </div>

                  {/*Bouton Connexion */}
                  <Link
                    href="/pages/page-connexion"
                    className="text-[16px] tracking-[10%] uppercase bg-copper mx-6 px-6 py-3 text-center
                    active:bg-copperlight"
                    onClick={() => setOpen(false)} //Ecouteur d'évènement qui ferme le panneau au clic sur un lien
                  >
                    Connexion
                  </Link>
                </DrawerContent>
              </Drawer>
            </nav>
          }
        </div>
      </header >
    </>
  );
}