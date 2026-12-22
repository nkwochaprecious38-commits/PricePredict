import Link from "next/link";
import { saveSettings } from "../actions";
import { Notice } from "@/components/site";
import { Submit } from "@/components/ui";
import { account } from "@/lib/data";

export default async function Settings({ searchParams }: { searchParams: Promise<{ error?: string; message?: string }> }) {
  const { user, profile } = await account();
  return (<>
    <h1 className="text-2xl font-bold">Settings</h1>
    <Notice {...await searchParams} />
    <form action={saveSettings} className="card grid max-w-lg gap-3 text-sm">
      <p>Signed in as <strong>{user.email}</strong></p>
      <label>Full name<input className="input mt-1" name="full_name" defaultValue={profile?.full_name ?? ""} /></label>
      <label>Company<input className="input mt-1" name="company" defaultValue={profile?.company ?? ""} /></label>
      <label>Currency<select className="input mt-1" name="currency" defaultValue={profile?.currency ?? "USD"}>
        {["USD", "EUR", "GBP", "NGN", "CAD", "AUD"].map((c) => <option key={c}>{c}</option>)}</select></label>
      <Submit>Save</Submit>
    </form>
    <p className="text-sm"><Link className="underline" href="/reset-password">Change password</Link></p>
  </>);
}
