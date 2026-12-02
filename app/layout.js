import { Great_Vibes, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const script = Great_Vibes({ weight: "400", subsets: ["latin"], variable: "--font-script" });
const serif = Cormorant_Garamond({
  weight: ["400", "500"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-serif",
});

export const metadata = { title: "ente" };

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#1a0f14",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${script.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
