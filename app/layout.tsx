
import type { Metadata } from "next";
import "./globals.css";
export const metadata:Metadata={title:"ASOLAD Fabrics and Style",description:"Shop premium fabrics, uniforms and stylish fashion at ASOLAD. Dress Better, Live Stylish."};
export default function RootLayout({children}:{children:React.ReactNode}){
return <html lang="en"><body>{children}</body></html>;
}
