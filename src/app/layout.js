import {
  Geist_Mono,
  Poppins,
  Orbitron,
  Rajdhani,
  Cinzel,
} from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["400", "700"],
  subsets: ["latin"],
});

const orbitron = Orbitron({
  variable: "--font-orbitron",
  weight: ["400", "700"],
  subsets: ["latin"],
});

const rajdhani = Rajdhani({
  variable: "--font-rajdhani",
  weight: ["400", "700"],
  subsets: ["latin"],
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  weight: ["400", "700"],
  subsets: ["latin"],
});

export const metadata = {
  title: "Delta - The Portfolio",
  description: "A portfolio website built with Next.js and Tailwind CSS.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} ${orbitron.variable} ${rajdhani.variable} ${cinzel.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
