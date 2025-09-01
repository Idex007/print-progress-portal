import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PrintProgress | 3D Волонтери",
  description: "Портал відстеження прогресу друку деталей"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk">
      <body className="min-h-screen">
        {children}
      </body>
    </html>
  );
}
