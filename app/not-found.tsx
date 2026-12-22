import Link from "next/link";
import { Footer, Header } from "@/components/site";
export default function NotFound() {
  return (<><Header /><main className="wrap py-24 text-center"><h1 className="h2">Page not found</h1><Link href="/" className="btn mt-6">Back to home</Link></main><Footer /></>);
}
