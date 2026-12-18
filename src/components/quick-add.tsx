"use client";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { createPurchase } from "@/app/actions";
import { STATUSES, STATUS_LABEL } from "@/lib/format";

export function QuickAdd({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  async function submit(fd: FormData) {
    const r = await createPurchase(fd);
    if (r?.error) {
      toast.error(r.error);
      return;
    }
    toast.success("Purchase added");
    onOpenChange(false);
  }
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogTitle className="mb-4 text-lg font-semibold">Add purchase</DialogTitle>
        <form action={submit} className="grid gap-3">
          <input name="title" className="input" placeholder="What did you buy?" autoFocus required />
          <div className="grid grid-cols-2 gap-3">
            <input name="vendor" className="input" placeholder="Vendor" required />
            <input name="amount" className="input" placeholder="Amount (₹)" type="number" step="0.01" min="0" inputMode="decimal" required />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <input name="category" className="input" placeholder="Category" defaultValue="General" />
            <select name="status" className="input" defaultValue="REQUESTED">
              {STATUSES.map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
            </select>
          </div>
          <textarea name="notes" className="input h-20 py-2" placeholder="Notes (optional)" />
          <div className="flex justify-end gap-2">
            <button type="button" className="btn" onClick={() => onOpenChange(false)}>Cancel</button>
            <button className="btn btn-primary">Save purchase</button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
