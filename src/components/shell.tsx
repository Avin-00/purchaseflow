"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Command } from "cmdk";
import { useTheme } from "next-themes";
import { toast } from "sonner";
import { LayoutDashboard, ReceiptText, Settings, Plus, Search, Download, LogOut } from "lucide-react";
import { QuickAdd } from "./quick-add";
import { logout } from "@/app/actions";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/purchases", label: "Purchases", icon: ReceiptText },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function Shell({ name, children }: { name: string; children: React.ReactNode }) {
  const path = usePathname();
  const router = useRouter();
  const { setTheme } = useTheme();
  const [adding, setAdding] = useState(false);
  const [palette, setPalette] = useState(false);
  const [query, setQuery] = useState("");
  const [installEvt, setInstallEvt] = useState<any>(null);

  // Install prompt
  useEffect(() => {
    const onPrompt = (e: Event) => { e.preventDefault(); setInstallEvt(e); };
    const onInstalled = () => { setInstallEvt(null); toast.success("PurchaseFlow installed"); };
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => { window.removeEventListener("beforeinstallprompt", onPrompt); window.removeEventListener("appinstalled", onInstalled); };
  }, []);

  // Service worker + update notification
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    const notify = (w: ServiceWorker) => toast("A new version is ready", {
      duration: Infinity, action: { label: "Update", onClick: () => w.postMessage("SKIP_WAITING") } });
    navigator.serviceWorker.register("/sw.js").then((reg) => {
      if (reg.waiting && navigator.serviceWorker.controller) notify(reg.waiting);
      reg.addEventListener("updatefound", () => {
        const w = reg.installing;
        w?.addEventListener("statechange", () => { if (w.state === "installed" && navigator.serviceWorker.controller) notify(w); });
      });
    });
    let reloaded = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => { if (!reloaded) { reloaded = true; location.reload(); } });
  }, []);

  // Keyboard shortcuts: Ctrl/Cmd+K or "/" search, "n" new purchase
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      const typing = /INPUT|TEXTAREA|SELECT/.test(t.tagName) || t.isContentEditable;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setPalette((o) => !o); }
      else if (!typing && !e.metaKey && !e.ctrlKey) {
        if (e.key === "/") { e.preventDefault(); setPalette(true); }
        if (e.key === "n") { e.preventDefault(); setAdding(true); }
      }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, []);

  const go = useCallback((href: string) => { setPalette(false); setQuery(""); router.push(href); }, [router]);
  const active = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  return (
    <div className="min-h-dvh md:grid md:grid-cols-[15rem_1fr]">
      <aside className="sticky top-0 hidden h-dvh flex-col border-r border-rule bg-card p-4 md:flex">
        <div className="mb-6 border-l-4 border-brand pl-3 text-lg font-semibold">PurchaseFlow</div>
        <nav className="grid gap-1">
          {NAV.map(({ href, label, icon: I }) => (
            <Link key={href} href={href} className={cn("flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors hover:bg-rule/40",
              active(href) && "bg-brand/10 font-medium text-brand")}><I size={16} />{label}</Link>
          ))}
        </nav>
        <form action={logout} className="mt-auto">
          <div className="mb-2 truncate px-3 text-sm text-muted">{name}</div>
          <button className="btn w-full"><LogOut size={14} />Sign out</button>
        </form>
      </aside>

      <div className="min-w-0 pb-20 md:pb-0">
        <header className="sticky top-0 z-30 flex items-center gap-2 border-b border-rule bg-bg/90 px-4 pb-3 pt-[calc(0.75rem+env(safe-area-inset-top))] backdrop-blur md:px-8">
          <span className="font-semibold md:hidden">PurchaseFlow</span>
          <button onClick={() => setPalette(true)} className="btn ml-auto w-full max-w-sm justify-start text-muted md:ml-0">
            <Search size={14} /><span className="truncate">Search or jump to…</span>
            <kbd className="ml-auto hidden text-xs md:inline">Ctrl K</kbd>
          </button>
          {installEvt && (
            <button className="btn hidden sm:inline-flex" onClick={() => installEvt.prompt()}><Download size={14} />Install</button>
          )}
          <button className="btn btn-primary ml-auto" onClick={() => setAdding(true)} aria-label="Add purchase">
            <Plus size={16} /><span className="hidden sm:inline">Add purchase</span>
          </button>
        </header>
        <main className="mx-auto max-w-5xl px-4 py-6 md:px-8">{children}</main>
      </div>

      <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-3 border-t border-rule bg-card pb-[env(safe-area-inset-bottom)] md:hidden">
        {NAV.map(({ href, label, icon: I }) => (
          <Link key={href} href={href} className={cn("flex flex-col items-center gap-1 py-2 text-xs text-muted", active(href) && "text-brand")}>
            <I size={18} />{label}</Link>
        ))}
      </nav>

      <QuickAdd open={adding} onOpenChange={setAdding} />

      <Command.Dialog open={palette} onOpenChange={setPalette} label="Command palette"
        overlayClassName="fixed inset-0 z-50 bg-ink/40"
        contentClassName="fixed left-1/2 top-[15vh] z-50 w-[92vw] max-w-lg -translate-x-1/2 overflow-hidden rounded-xl border border-rule bg-card shadow-xl">
        <Command.Input value={query} onValueChange={setQuery} placeholder="Search purchases or run a command…" className="h-12 w-full border-b border-rule bg-transparent px-4 text-sm outline-none" />
        <Command.List className="max-h-80 overflow-auto p-2 text-sm">
          <Command.Empty className="p-4 text-muted">No matching commands.</Command.Empty>
          {query.trim() && <Command.Item value={`search ${query}`} onSelect={() => go(`/purchases?q=${encodeURIComponent(query.trim())}`)} className="pf-item">Search purchases for “{query.trim()}”</Command.Item>}
          <Command.Group heading="Go to">
            {NAV.map((n) => <Command.Item key={n.href} onSelect={() => go(n.href)} className="pf-item">{n.label}</Command.Item>)}
          </Command.Group>
          <Command.Group heading="Actions">
            <Command.Item onSelect={() => { setPalette(false); setAdding(true); }} className="pf-item">Add purchase <kbd className="ml-auto text-xs text-muted">N</kbd></Command.Item>
            {(["light", "dark", "system"] as const).map((t) => (
              <Command.Item key={t} onSelect={() => { setTheme(t); setPalette(false); }} className="pf-item">Use {t} theme</Command.Item>
            ))}
            {installEvt && <Command.Item onSelect={() => { setPalette(false); installEvt.prompt(); }} className="pf-item">Install app</Command.Item>}
          </Command.Group>
        </Command.List>
      </Command.Dialog>
      <style>{`.pf-item{display:flex;align-items:center;padding:.5rem .75rem;border-radius:.375rem;cursor:pointer}.pf-item[data-selected=true]{background:rgb(var(--brand)/.12)}[cmdk-group-heading]{padding:.5rem .75rem;font-size:.75rem;color:rgb(var(--muted))}`}</style>
    </div>
  );
}
