"use server";
import { z } from "zod";
import bcrypt from "bcryptjs";
import { AuthError } from "next-auth";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { auth, signIn, signOut } from "@/lib/auth";
import { STATUSES } from "@/lib/format";

async function uid() {
  const s = await auth();
  if (!s?.user?.id) throw new Error("Unauthorized");
  return s.user.id;
}

export async function login(_: string | undefined, fd: FormData) {
  try {
    await signIn("credentials", { email: fd.get("email"), password: fd.get("password"), redirectTo: "/" });
  } catch (e) {
    if (e instanceof AuthError) return "Email or password is incorrect.";
    throw e; // redirects must propagate
  }
}

export async function register(_: string | undefined, fd: FormData) {
  const p = z.object({
    name: z.string().trim().min(1, "Enter your name."),
    email: z.string().trim().toLowerCase().email("Enter a valid email."),
    password: z.string().min(8, "Use at least 8 characters."),
  }).safeParse(Object.fromEntries(fd));
  if (!p.success) return p.error.issues[0].message;
  if (await db.user.findUnique({ where: { email: p.data.email } })) return "That email already has an account. Sign in instead.";
  await db.user.create({ data: { name: p.data.name, email: p.data.email, passwordHash: await bcrypt.hash(p.data.password, 12) } });
  return login(undefined, fd);
}

export async function logout() { await signOut({ redirectTo: "/login" }); }

export async function createPurchase(fd: FormData) {
  const userId = await uid();
  const p = z.object({
    title: z.string().trim().min(1, "Enter what you bought."),
    vendor: z.string().trim().min(1, "Enter the vendor."),
    amount: z.coerce.number().positive("Enter an amount above zero."),
    category: z.string().trim().default("General"),
    status: z.enum(STATUSES).default("REQUESTED"),
    notes: z.string().trim().optional(),
  }).safeParse(Object.fromEntries(fd));
  if (!p.success) return { error: p.error.issues[0].message };
  const { amount, ...rest } = p.data;
  await db.purchase.create({ data: { ...rest, notes: rest.notes || null, amountCents: Math.round(amount * 100), userId } });
  revalidatePath("/", "layout");
  return { ok: true };
}

export async function setStatus(id: string, status: string) {
  const userId = await uid();
  const s = z.enum(STATUSES).parse(status);
  await db.purchase.updateMany({ where: { id, userId }, data: { status: s } });
  revalidatePath("/", "layout");
}

export async function deletePurchase(id: string) {
  const userId = await uid();
  await db.purchase.deleteMany({ where: { id, userId } });
  revalidatePath("/", "layout");
}
