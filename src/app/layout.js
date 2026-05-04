import { Montserrat, Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/shared/Navbar";
import { AuthProvider } from "@/context/AuthContext";
import { Toaster } from "react-hot-toast";
import RootWrapper from "@/components/shared/RootWrapper";

const poppins = Poppins({
  variable: "--font-Poppins",
  subsets: ["latin"],
  weight: ["400", '500','600','700']
});
export const montserrat = Montserrat({
  variable: "--font-Montserrat",
  subsets: ["latin"],
  weight: ["400", '500','600','700']
});

export const metadata = {
  title: "QurbaniHat | Premium Livestock Marketplace",
  description: "Secure and seamless platform for buying and selling Qurbani animals.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={` h-full antialiased`}
    >
      <body className={`${poppins.className}min-h-full flex flex-col`}>
        
        <AuthProvider>
          {/* Toaster is placed here to be accessible globally */}
          <Toaster position="top-center" reverseOrder={false} />
          
          <Navbar />
          
          {/* RootWrapper handles the Global Loading logic */}
          <RootWrapper>
            <main className="flex-grow">
              {children}
            </main>
          </RootWrapper>
        </AuthProvider>
        </body>
    </html>
  );
}
