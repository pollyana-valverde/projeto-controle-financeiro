import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import { cn } from "@/lib/utils";

const textVariants = cva("", {
  variants: {
    variant: {
      display:
        "text-4xl/11 font-extrabold tracking-tight tabular-nums font-heading",
      input:
        "text-5xl/12 font-extrabold tracking-tight tabular-nums font-heading",
      cents: "text-[0.6em] text-neutral-500",
      title: "text-3xl/9 font-extrabold tracking-tight font-heading",
      heading: "text-lg/6 font-extrabold font-heading",
      button: "text-lg/6 font-extrabold",
      body: "text-sm/5 font-semibold text-foreground",
      label: "text-[13px]/4.5 font-semibold text-muted-foreground",
      caption: "text-xs/4 font-medium text-muted-foreground",
    },
  },
  defaultVariants: {
    variant: "body",
  },
});

interface TextProps
  extends React.HTMLAttributes<HTMLElement>, VariantProps<typeof textVariants> {
  as?: keyof React.JSX.IntrinsicElements;
}

function Text({
  children,
  as = "span",
  className,
  variant,
  ...rest
}: TextProps) {
  return React.createElement(
    as,
    { className: cn(textVariants({ variant }), className), ...rest },
    children,
  );
}

export { Text, textVariants, type TextProps };
