import { Poppins, Rajdhani, Dancing_Script, Roboto } from "next/font/google";
import "./globals.css";
import Header from "@/components/header/Header";
import Footer from '@/components/footer/Footer';




// google fonts start ( i use 4 fonts )
const poppins = Poppins({
  subsets: ["latin"],
  weight: [ "400", "500", "600", "700"],
  variable: "--font-poppins",
});

const rajdhani = Rajdhani({
  subsets: ["latin"],
  weight: [ "400", "500", "600", "700"],
  variable: "--font-rajdhani",
});

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  weight: [ "500", "600", "700"],
  variable: "--font-dancing-script",
});

const roboto = Roboto({
  subsets: ["latin"],
  weight: [ "400", "500", "700"],
  variable: "--font-roboto",
});
// google fonts end---------------------------


// metadata start 
export const metadata = {
  title: "Web Turtle",
  
  description: " dkjfldfjk",
};
// metadata end-----------------



export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${rajdhani.variable} ${dancingScript.variable} ${roboto.variable}`}
    >
      <body className="min-h-full flex flex-col">

        <Header/>

        {children}

        <Footer/>
        
        
        </body>
    </html>
  );
}
