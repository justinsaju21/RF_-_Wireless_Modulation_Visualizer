import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Signal Visualizer | RF/Wireless Modulation",
  description: "Interactive visualization of AM, FM, BPSK, QPSK, and QAM modulation techniques. Explore how SNR affects signal quality in real-time.",
  keywords: ["5G", "Modulation", "QPSK", "QAM", "Communications", "Signal Processing", "DSP"],
  authors: [{ name: "Justin Jacob Saju" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
