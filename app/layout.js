import { Montserrat } from "next/font/google";
import "./globals.css";
import AuthProvider from "../components/AuthProvider";
import LoginModalProvider from "../components/LoginModalProvider";

const montserrat = Montserrat({ subsets: ["latin"] });

export const metadata = {
  title: "D'Naina's dreamland & Baarish Restaurant",
  description:
    "Discover romantic lakeside dining & luxury stays near Pawna Lake, Lonavala. Private gazebos, French cottages, adventure activities & celebrations at budget-friendly prices.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="!scroll-smooth" suppressHydrationWarning>
      <body className={`relative w-full ${montserrat.className}`}>
        <AuthProvider>
          <LoginModalProvider>
            {children}
          </LoginModalProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
