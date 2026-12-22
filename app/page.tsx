import Link from "next/link";
import { Header } from "@/components/site";

// Interim home page. The full marketing site is designed from the reference audit.
export default function Home() {
  return (<>
    <Header />
    <main className="mx-auto max-w-3xl px-5 py-24 text-center">
      <h1 className="text-4xl font-bold sm:text-5xl">Know the price before the quote arrives</h1>
      <p className="mt-5 text-lg text-forest/70">PricePredict turns your purchase history into a target price, checks every supplier quote against it and records what you save.</p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/signup" className="btn">Get started</Link>
        <Link href="/login" className="btn-alt">Sign in</Link>
      </div>
    </main>
  </>);
}
