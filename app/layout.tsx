import type { ReactNode } from "react";

export const metadata = {
  title: "web-node-nextjs",
  description: "",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
