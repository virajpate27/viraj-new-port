
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

export const metadata = {
  title: {
    default: "Viraj Pate | Website Designer & Developer",
    template: "%s | Viraj Pate",
  },
  description:
    "Viraj Pate is a website designer and developer specialising in Shopify, WooCommerce, UI/UX design and SEO.",
  keywords: [
    "Viraj Pate",
    "Website Designer",
    "Website Developer",
    "Shopify Developer",
    "WooCommerce Developer",
    "E-commerce Website Development",
    "UI UX Design",
    "SEO Services",
  ],
  openGraph: {
    title: "Viraj Pate | Website Designer & Developer",
    description:
      "Professional website design, development and e-commerce solutions.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
