import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import { Brand } from "@/common/components/brand/brand";
import "./globals.css";
import styles from "./layout.module.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: { default: "Ruralia | Casas rurales con alma", template: "%s | Ruralia" },
  description: "Casas rurales singulares para desconectar y volver a lo esencial.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body className={manrope.variable}>
        <AppRouterCacheProvider options={{ enableCssLayer: true }}>
          <header className={styles.header}>
            <Brand />
            <nav aria-label="Navegación principal">
              <a href="#alojamientos">Alojamientos</a>
            </nav>
          </header>
          {children}
          <footer className={styles.footer}>
            <Brand />
            <p>Encuentra tu próxima escapada rural.</p>
            <small>© {new Date().getFullYear()} Ruralia</small>
          </footer>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
