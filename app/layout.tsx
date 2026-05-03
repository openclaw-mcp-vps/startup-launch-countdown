import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LaunchLoop — Pre-launch Email Capture with Viral Referral",
  description: "Build your pre-launch waitlist with viral referral mechanics. Unlock features as your signups grow. The smartest way to validate your startup before launch."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="6b8c9480-cd08-4d25-8c9b-4b9f65803b85"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
