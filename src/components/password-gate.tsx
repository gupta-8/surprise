import { useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { LockKeyhole, ArrowRight, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { unlockSurprise } from "@/lib/gate.functions";
import type { LoveContent } from "@/lib/love-content";

export function PasswordGate({ onUnlocked, hint }: { onUnlocked: (content: LoveContent) => void; hint?: string | null }) {
  const unlock = useServerFn(unlockSurprise);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const password = String(new FormData(event.currentTarget).get("password") ?? "");
    setBusy(true);
    setError("");
    try {
      const result = await unlock({ data: { password } });
      if (result.ok) onUnlocked(result.content);
      else setError("Incorrect password. Try again.");
    } catch { setError("Could not open the surprise. Please try again."); }
    finally { setBusy(false); }
  }
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-8 hearts-bg px-6 text-paper">
      <LockKeyhole aria-hidden className="h-14 w-14" />
      <h1 className="text-center font-pixel text-lg leading-loose">A little surprise</h1>
      <form onSubmit={submit} className="flex w-full max-w-xs flex-col gap-4">
        <label htmlFor="site-password" className="font-silk text-xs">Password</label>
        <Input id="site-password" name="password" type="password" autoComplete="current-password" required maxLength={1024} className="h-12 border-2 border-ink bg-paper font-vt text-xl text-ink" aria-describedby={[hint ? "password-hint" : "", error ? "password-error" : ""].join(" ").trim() || undefined} />
        {hint && (
          <div id="password-hint" className="relative mt-2 rounded-2xl border-4 border-ink bg-bubble-cyan px-4 pb-3 pt-2 text-ink pixel-shadow">
            <span aria-hidden className="absolute -top-[14px] left-8 h-5 w-5 rotate-45 border-l-4 border-t-4 border-ink bg-bubble-cyan" />
            <p className="relative font-silk text-xs font-bold">♥ hint</p>
            <p className="relative break-words font-vt text-2xl leading-tight">{hint}</p>
          </div>
        )}
        {error &&<p id="password-error" role="alert" className="font-vt text-xl">{error}</p>}
        <Button type="submit" disabled={busy} className="h-12 border-2 border-ink bg-bubble-yellow font-silk text-ink pixel-shadow hover:bg-lemon">
          {busy ? <LoaderCircle className="animate-spin" /> : <ArrowRight />} Open
        </Button>
      </form>
    </main>
  );
}
