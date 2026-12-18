import { auth } from "@/lib/auth";
import { ThemeChoice } from "@/components/theme-choice";
export const metadata = { title: "Settings" };
export default async function SettingsPage() {
  const s = (await auth())!;
  return (
    <div className="grid max-w-xl gap-8">
      <h1 className="text-2xl font-semibold">Settings</h1>
      <section className="grid gap-2"><h2 className="font-semibold">Theme</h2>
        <p className="text-sm text-muted">Your choice is remembered on this device.</p><ThemeChoice /></section>
      <section className="grid gap-1"><h2 className="font-semibold">Account</h2>
        <p className="text-sm text-muted">{s.user.name} · {s.user.email}</p></section>
      <section className="grid gap-1"><h2 className="font-semibold">Install</h2>
        <p className="text-sm text-muted">Chrome, Edge and Android: use the Install button in the header. iPhone and iPad: tap Share, then Add to Home Screen. Safari on macOS: File, then Add to Dock.</p></section>
    </div>
  );
}
