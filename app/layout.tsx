import type { Metadata } from "next"; import "./globals.css";
export const metadata: Metadata={title:"WinFly | Technology. Intelligence. Growth.",description:"Explore WinFly's technology, financial services and digital wellness ecosystem."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}