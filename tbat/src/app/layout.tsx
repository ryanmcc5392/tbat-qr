import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tennessee Businesses Against Trafficking",
  description: "Tennessee Businesses Against Trafficking",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
