import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Combo GPT-4.0 | Triple the Intelligence",
  description: "The ultimate SaaS for multi-model AI comparison. ChatGPT, Grok, and Gemini in one interface.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>
        {children}
      </body>
    </html>
  );
}
