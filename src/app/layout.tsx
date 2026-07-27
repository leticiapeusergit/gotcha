import type { Metadata } from "next";
import { almarai, clashDisplay } from "@/lib/fonts";
import { MotionProvider } from "@/components/motion";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Gotcha Studio",
    template: "%s — Gotcha Studio",
  },
  description:
    "Gotcha © es un estudio creativo integral con sede en Córdoba, Argentina.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${almarai.variable} ${clashDisplay.variable}`}
    >
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
