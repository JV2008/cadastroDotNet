import Footer from "./components/Footer";
import Header from "./components/Header";
import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Sistema",
  description: "Sistema de Usuários",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>

        <Header />

        <div className="flex min-h-screen">

          {/* SIDEBAR */}
        

          {/* CONTEÚDO */}
          <div className="flex-1 flex flex-col">

          

            {/* MAIN */}
            <main className="flex-1 p-6 flex items-center justify-center">
              {children}
            </main>

          </div>

        </div>

        <Footer />

      </body>
    </html>
  );
}