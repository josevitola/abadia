import type { Metadata } from "next";
import { Alegreya_Sans } from "next/font/google";
import "./globals.css";
import { ApolloWrapper } from "@/lib/apollo/wrapper";
import { Navbar } from "@/components/Navbar";

const alegreyaSans = Alegreya_Sans({
  weight: "500",
});

export const metadata: Metadata = {
  title: "Abadía | Catálogo de obras, ediciones y libros",
  description: "Explora obras, ediciones, ejemplares y personas en el catálogo Abadía.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <html lang="es">
        <body style={{ ...alegreyaSans.style }}>
          <ApolloWrapper>
            <div>
              <Navbar />
              {children}
            </div>
          </ApolloWrapper>
        </body>
      </html>
    </>
  );
}
