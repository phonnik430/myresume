import type { Metadata } from "next";
import { IBM_Plex_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "../components/theme-provider";
import { BackgroundMusic } from "../components/BackgroundMusic";
import Motion from "../components/Motion";
import SiteNav from "../components/SiteNav";
import { resumeConfig } from "../config/resumeConfig";

const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: resumeConfig.siteMetadata.title,
  description: resumeConfig.siteMetadata.description,
  icons: {
    icon: resumeConfig.siteMetadata.favicon,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${plexSans.variable} ${jetbrains.variable} antialiased`}
        suppressHydrationWarning
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Motion />
          <SiteNav />
          {children}
          <BackgroundMusic />
        </ThemeProvider>
      </body>
    </html>
  );
}
