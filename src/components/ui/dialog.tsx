"use client";
import * as D from "@radix-ui/react-dialog";
import { cn } from "@/lib/utils";
export const Dialog = D.Root;
export const DialogTitle = D.Title;
export function DialogContent({ className, children, ...p }: D.DialogContentProps) {
  return (
    <D.Portal>
      <D.Overlay className="fixed inset-0 z-50 bg-ink/40" />
      <D.Content {...p} aria-describedby={undefined} className={cn(
        "fixed z-50 border border-rule bg-card p-5 shadow-xl",
        "inset-x-0 bottom-0 rounded-t-xl pb-[calc(1.25rem+env(safe-area-inset-bottom))]", // bottom sheet on mobile
        "md:inset-auto md:left-1/2 md:top-1/2 md:w-[28rem] md:-translate-x-1/2 md:-translate-y-1/2 md:rounded-xl md:pb-5",
        className)}>{children}</D.Content>
    </D.Portal>
  );
}
