import "./globals.css";
import Script from "next/script";
import type { Metadata } from "next";
import AdminButton from "@/components/AdminButton";


export const metadata: Metadata = {
  title: "AE Battery Point",
  description: "Daily Stock Count",
  manifest: "/manifest.json",
  themeColor: "#0f172a",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
        <AdminButton />

        <Script id="sw-register" strategy="afterInteractive">
          {`
            if ('serviceWorker' in navigator) {
              navigator.serviceWorker.register('/sw.js');
            }
          `}
        </Script>
      </body>
    </html>
  );
}
