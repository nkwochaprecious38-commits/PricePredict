import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "PricePredict", template: "%s | PricePredict" },
  description: "Predict the price you should pay, compare supplier quotes against it, and track what you save.",
};

export default function Root({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
