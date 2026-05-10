import { Outfit, Inter, Pacifico } from "next/font/google";
import "./globals.css";
import ClientLayout from "./ClientLayout";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const pacifico = Pacifico({
  variable: "--font-handwriting",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "Red Chilli Restaurant | Spice Up Your Taste Buds",
  description: "Red Chilli Restaurant is a vibrant dining destination known for its rich North Indian and Indo-Chinese flavors, warm hospitality, and affordable pricing in Paschim Vihar, Delhi.",
  keywords: "restaurant, Indian food, North Indian, Indo-Chinese, Tandoori, Delhi, Paschim Vihar, Red Chilli",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable} ${pacifico.variable}`}>
      <body>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
