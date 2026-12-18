import * as React from "react";
import { Input as InputPrimitive } from "@base-ui/react/input";
import { cn } from "cn";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "bg-background text-foreground file:text-foreground placeholder:text-muted-foreground aria-invalid:border-destructive dark:aria-invalid:border-destructive/50 border-border focus-visible:border-foreground h-11 w-full min-w-0 rounded-xs border px-3.5 py-1 text-sm/5 font-semibold transition-[color,box-shadow] duration-200 outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
