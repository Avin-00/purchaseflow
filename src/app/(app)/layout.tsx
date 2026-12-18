import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { Shell } from "@/components/shell";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const s = await auth();
  if (!s?.user) redirect("/login");
  return <Shell name={s.user.name ?? s.user.email ?? "Account"}>{children}</Shell>;
}
