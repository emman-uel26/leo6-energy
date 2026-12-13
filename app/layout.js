import "./globals.css";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import Nav from "@/components/Nav";
const d = Bricolage_Grotesque({ subsets: ["latin"], variable: "--d" });
const b = Figtree({ subsets: ["latin"], variable: "--b" });
export const metadata = {
  title: "Leo6 Energy – …providing energy access",
  description: "Solar and renewable energy solutions in Nigeria.",
};
export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};
export default function L({ children }) {
  return (
    <html lang="en" className={d.variable + " " + b.variable}>
      <body>
        <Nav />
        <main>{children}</main>
        <footer className="foot">
          <b>Leo6 Energy</b>
          <p>
            info@leo6technologies.com.ng
            <br />
            +234 803 564 0336, +234 808 069 9426
          </p>
        </footer>
      </body>
    </html>
  );
}
