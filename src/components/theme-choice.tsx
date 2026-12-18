"use client";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
export function ThemeChoice() {
  const { theme, setTheme } = useTheme();
  const [m, setM] = useState(false);
  useEffect(() => setM(true), []);
  return (
    <div className="flex gap-2" role="radiogroup" aria-label="Theme">
      {["light", "dark", "system"].map((t) => (
        <button key={t} role="radio" aria-checked={m && theme === t} onClick={() => setTheme(t)}
          className={cn("btn capitalize", m && theme === t && "btn-primary")}>{t}</button>
      ))}
    </div>
  );
}
