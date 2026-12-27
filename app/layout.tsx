import type { Metadata, Viewport } from "next";
import { Bellota, Mulish } from "next/font/google";
import "./globals.css";

const bellota = Bellota({
  variable: "--font-bellota",
  weight: ["400", "700"],
  subsets: ["latin"],
});

const mulish = Mulish({
  variable: "--font-mulish",
  subsets: ["latin"],
});

const title = "Sereno Fluir | Bienestar, armonía y conexión interior";
const description =
  "Limpieza y armonización energética, acompañamiento angelical y mensajes del oráculo. Un espacio de María José para reconectar con tu esencia.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, locale: "es_AR", type: "website" },
};

export const viewport: Viewport = { themeColor: "#f8bfae" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-AR"
      className={`${bellota.variable} ${mulish.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
