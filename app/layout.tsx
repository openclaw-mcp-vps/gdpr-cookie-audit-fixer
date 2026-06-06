import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GDPR Cookie Audit & Fixer — Auto-fix Cookie Compliance Violations",
  description: "Scan your website for GDPR cookie violations and get auto-generated compliant cookie banners and legal documentation in minutes."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="d85b2fb1-5d0f-4346-995a-2dfcab223e8b"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
