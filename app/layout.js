import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata = {
  title: "TANTARA — Contemporary Indian Luxury Sarees",
  description:
    "Discover sarees shaped by heritage, artistry and the beauty of Indian craftsmanship.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-[#EAE2D7] font-sans text-[#4A3029] selection:bg-[#A65E43]/20 selection:text-[#4A3029]">
        {children}
      </body>
    </html>
  );
}
