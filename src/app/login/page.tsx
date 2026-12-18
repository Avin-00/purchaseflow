"use client";
import { useActionState, useState } from "react";
import { login, register } from "@/app/actions";

export default function LoginPage() {
  const [mode, setMode] = useState<"in" | "up">("in");
  const [lErr, lAct, lBusy] = useActionState(login, undefined);
  const [rErr, rAct, rBusy] = useActionState(register, undefined);
  const err = mode === "in" ? lErr : rErr;
  return (
    <main className="grid min-h-dvh place-items-center p-4">
      <form action={mode === "in" ? lAct : rAct} className="grid w-full max-w-sm gap-3 border-l-4 border-brand bg-card p-6">
        <h1 className="text-xl font-semibold">{mode === "in" ? "Sign in to PurchaseFlow" : "Create your account"}</h1>
        {mode === "up" && <input name="name" className="input" placeholder="Name" autoComplete="name" required />}
        <input name="email" type="email" className="input" placeholder="Email" autoComplete="email" required />
        <input name="password" type="password" className="input" placeholder="Password" minLength={8}
          autoComplete={mode === "in" ? "current-password" : "new-password"} required />
        {err && <p role="alert" className="text-sm text-danger">{err}</p>}
        <button className="btn btn-primary" disabled={lBusy || rBusy}>{mode === "in" ? "Sign in" : "Create account"}</button>
        <button type="button" className="text-sm text-brand hover:underline" onClick={() => setMode(mode === "in" ? "up" : "in")}>
          {mode === "in" ? "New here? Create an account" : "Have an account? Sign in"}</button>
      </form>
    </main>
  );
}
