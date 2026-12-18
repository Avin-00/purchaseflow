import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { Ledger } from "@/components/ledger";
import { STATUSES, STATUS_LABEL } from "@/lib/format";
import type { Status } from "@prisma/client";

export const metadata = { title: "Purchases" };

export default async function Purchases({ searchParams }: { searchParams: Promise<{ q?: string; status?: string }> }) {
  const { q = "", status = "" } = await searchParams;
  const userId = (await auth())!.user.id;
  const rows = await db.purchase.findMany({
    where: {
      userId,
      ...(status && (STATUSES as readonly string[]).includes(status) ? { status: status as Status } : {}),
      ...(q ? { OR: [{ title: { contains: q, mode: "insensitive" } }, { vendor: { contains: q, mode: "insensitive" } }, { category: { contains: q, mode: "insensitive" } }] } : {}),
    },
    orderBy: { purchasedAt: "desc" }, take: 200,
  });
  return (
    <div className="grid gap-6">
      <h1 className="text-2xl font-semibold">Purchases</h1>
      <form className="flex gap-2">
        <input name="q" defaultValue={q} className="input max-w-xs" placeholder="Search title, vendor or category" />
        <select name="status" defaultValue={status} className="input w-auto">
          <option value="">All statuses</option>
          {STATUSES.map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
        </select>
        <button className="btn">Filter</button>
      </form>
      <Ledger rows={rows} editable />
    </div>
  );
}
