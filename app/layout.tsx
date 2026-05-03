import "./globals.css";
import { DesignProvider } from "@/components/sqyid-system/DesignProvider";
import type { ReactNode } from "react";
import { siteBrief } from "@/lib/site-brief";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Austin",
  description: "Generate qualified leads for web development projects"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-sqyid-bg font-body text-sqyid-primary antialiased">
        <DesignProvider brief={siteBrief}>{children}</DesignProvider>
      </body>
    </html>
  );
}
