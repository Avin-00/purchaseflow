export const money = (cents: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(cents / 100);
export const STATUSES = ["REQUESTED", "APPROVED", "ORDERED", "RECEIVED"] as const;
export const STATUS_LABEL: Record<string, string> = {
  REQUESTED: "Requested", APPROVED: "Approved", ORDERED: "Ordered", RECEIVED: "Received" };
export const STATUS_RULE: Record<string, string> = {
  REQUESTED: "border-warn", APPROVED: "border-brand", ORDERED: "border-ink", RECEIVED: "border-rule" };
