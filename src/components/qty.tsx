"use client";

import { Minus, Plus } from "lucide-react";

export function Qty({ value, onChange, min = 1 }: { value: number; onChange: (n: number) => void; min?: number }) {
  return (
    <div className="inline-flex w-max items-center border border-border">
      <button type="button" className="grid size-[38px] place-items-center" aria-label="Less" onClick={() => onChange(Math.max(min - 1, value - 1))}>
        <Minus className="size-3.5 stroke-[1.4]" />
      </button>
      <span className="min-w-7 text-center text-[13.5px]" aria-live="polite">{value}</span>
      <button type="button" className="grid size-[38px] place-items-center" aria-label="More" onClick={() => onChange(value + 1)}>
        <Plus className="size-3.5 stroke-[1.4]" />
      </button>
    </div>
  );
}
