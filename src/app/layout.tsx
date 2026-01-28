import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pritiprasanna Nayak - 3D Portfolio",
  description: "Pritiprasanna Nayak is a Full Stack Developer specializing in Software Development. View projects, skills, and contact details.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
