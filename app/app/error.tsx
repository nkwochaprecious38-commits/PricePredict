"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return <div className="card"><p>Something went wrong.</p><button className="btn mt-3" onClick={reset}>Try again</button></div>;
}
