import type { Metadata } from "next";
import "./globals.css";
import ReduxProvider from "@/redux/ReduxProvider";
import TopMenu from "@/components/TopMenu";

export const metadata: Metadata = {
  title: "Venue Explorer",
  description: "Venue booking application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ReduxProvider>
          <TopMenu />
          {children}
        </ReduxProvider>
      </body>
    </html>
  );
}
