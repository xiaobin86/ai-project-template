import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Project Demo",
  description: "AI Native project demo",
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
