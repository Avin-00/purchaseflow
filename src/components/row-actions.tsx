"use client";
import { toast } from "sonner";
import { Trash2 } from "lucide-react";
import { deletePurchase, setStatus } from "@/app/actions";
import { STATUSES, STATUS_LABEL } from "@/lib/format";

export function RowActions({ id, status, title }: { id: string; status: string; title: string }) {
  return (
    <div className="flex items-center gap-2">
      <select aria-label={`Status of ${title}`} defaultValue={status} className="input h-8 w-auto"
        onChange={async (e) => { await setStatus(id, e.target.value); toast.success(`Marked ${STATUS_LABEL[e.target.value].toLowerCase()}`); }}>
        {STATUSES.map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
      </select>
      <button className="btn h-8 px-2 text-danger" aria-label={`Delete ${title}`}
        onClick={async () => { if (confirm(`Delete “${title}”? This can't be undone.`)) { await deletePurchase(id); toast.success("Purchase deleted"); } }}>
        <Trash2 size={14} />
      </button>
    </div>
  );
}
