import { money, STATUS_LABEL, STATUS_RULE } from "@/lib/format";
import { RowActions } from "./row-actions";

type Row = { id: string; title: string; vendor: string; category: string; amountCents: number; status: string; purchasedAt: Date };

export function Ledger({ rows, editable = false }: { rows: Row[]; editable?: boolean }) {
  if (!rows.length) return <p className="border border-dashed border-rule p-8 text-center text-muted">No purchases here yet. Press N to add one.</p>;
  return (
    <ul className="divide-y divide-rule border-y border-rule">
      {rows.map((r) => (
        <li key={r.id} className={`flex flex-wrap items-center gap-x-4 gap-y-2 border-l-4 bg-card px-4 py-3 ${STATUS_RULE[r.status]}`}>
          <div className="min-w-0 flex-1 basis-48">
            <div className="truncate font-medium">{r.title}</div>
            <div className="truncate text-sm text-muted">{r.vendor} · {r.category} · {r.purchasedAt.toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</div>
          </div>
          <div className="text-right font-medium">{money(r.amountCents)}</div>
          {editable ? <RowActions id={r.id} status={r.status} title={r.title} /> : <span className="w-24 text-right text-sm text-muted">{STATUS_LABEL[r.status]}</span>}
        </li>
      ))}
    </ul>
  );
}
