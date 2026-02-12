export const metadata = {
  title: "Global Payroll Calculator",
  description: "Estimate employee costs accurately across different countries",
};

import { Anton, Inter } from "next/font/google";
import "../styles/globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${anton.variable} ${inter.variable}`}>
        {children}
      </body>
    </html>
  );
}
