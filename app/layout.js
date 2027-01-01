
import "./globals.css";
import Header from "./components/Header";

export const metadata = {
  title: "Viraj Pate | Website Designer & Developer",
  description:
    "Viraj Pate is a professional website designer and developer specializing in Shopify, WooCommerce and Ecommerce website development.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        
      </body>
    </html>
  );
}
