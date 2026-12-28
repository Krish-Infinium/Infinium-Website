
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Footer from "./components/Footer";
import Header from "./components/Header";
import GlobalBackToTop from "./components/ui/GlobalBackToTop";
import RevealObserver from "./components/ui/RevealObserver";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://infinium-solution.com"),
  applicationName: "Infinium Solution",
  title: {
    default: "Infinium Solution | Digital Engineering Partner",
    template: "%s | Infinium Solution",
  },
  description:
    "Infinium Solution helps businesses build digital products, AI-powered systems, software solutions and modern commerce experiences.",
  openGraph: {
    type: "website",
    siteName: "Infinium Solution",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col overflow-x-clip font-sans">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Header />
        <div id="main-content" tabIndex={-1} className="flex flex-1 flex-col outline-none">
          {children}
        </div>
        <Footer />
        <GlobalBackToTop />
        <RevealObserver />
      </body>
    </html>
  );
}
