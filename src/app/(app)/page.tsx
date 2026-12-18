import Link from "next/link";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { money } from "@/lib/format";
import { Ledger } from "@/components/ledger";

export const metadata = { title: "Dashboard" };

export default async function Dashboard() {
  const userId = (await auth())!.user.id;
  const start = new Date(); start.setDate(1); start.setHours(0, 0, 0, 0);
  const [month, waiting, inFlight, recent] = await Promise.all([
    db.purchase.aggregate({ where: { userId, purchasedAt: { gte: start } }, _sum: { amountCents: true } }),
    db.purchase.count({ where: { userId, status: "REQUESTED" } }),
    db.purchase.count({ where: { userId, status: { in: ["APPROVED", "ORDERED"] } } }),
    db.purchase.findMany({ where: { userId }, orderBy: { purchasedAt: "desc" }, take: 6 }),
  ]);
  const stats = [
    ["Spent this month", money(month._sum.amountCents ?? 0)],
    ["Waiting for approval", String(waiting)],
    ["Approved or on order", String(inFlight)],
  ];
  return (
    <div className="grid gap-8">
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <dl className="grid divide-y divide-rule border-y border-rule sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {stats.map(([k, v]) => (
          <div key={k} className="p-4"><dt className="text-sm text-muted">{k}</dt><dd className="mt-1 text-2xl font-semibold">{v}</dd></div>
        ))}
      </dl>
      <section className="grid gap-3">
        <div className="flex items-baseline justify-between"><h2 className="font-semibold">Recent purchases</h2>
          <Link href="/purchases" className="text-sm text-brand hover:underline">View all</Link></div>
        <Ledger rows={recent} />
      </section>
    </div>
  );
}
