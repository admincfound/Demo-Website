import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BIOFIX Healthcare | Advanced Care. Stronger Lives.",
  description: "BIOFIX Healthcare — prosthetic, orthotic, physiotherapy and rehabilitation solutions in Thuckalay, Kanyakumari.",
  metadataBase: new URL("https://biofixhealthcare.in"),
  openGraph: {
    title: "BIOFIX Healthcare | Advanced Care. Stronger Lives.",
    description: "Prosthetic, orthotic, physiotherapy and rehabilitation support in Thuckalay, Kanyakumari.",
    url: "https://biofixhealthcare.in",
    siteName: "BIOFIX Healthcare",
    type: "website",
  },
};

export default function RootLayout({children}:{children:React.ReactNode}){
  return <html lang="en"><body>{children}</body></html>;
}
