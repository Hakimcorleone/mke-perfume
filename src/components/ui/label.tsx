"use client";

import * as React from "react";
import { Label as LabelPrimitive } from "radix-ui";
import { cn } from "@/lib/utils";

function Label({ className, ...props }: React.ComponentProps<typeof LabelPrimitive.Root>) {
  return (
    <LabelPrimitive.Root
      data-slot="label"
      className={cn(
        "flex flex-col gap-1.5 text-[11px] font-semibold uppercase tracking-[0.07em] select-none [&>input,&>textarea,&>div]:normal-case [&>input,&>textarea,&>div]:tracking-normal [&>input,&>textarea,&>div]:font-normal",
        className
      )}
      {...props}
    />
  );
}

export { Label };
