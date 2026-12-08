
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Blue Way Bus Information System",
  description:
    "Travel information made simple with Blue Way Bus Information System.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
