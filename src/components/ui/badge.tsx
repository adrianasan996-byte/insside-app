import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors", {
  variants: {
    variant: {
      default: "bg-[#5A634F] text-white",
      secondary: "bg-[#D4DBBB] text-[#2D3425]",
      orange: "bg-[#FDE8D3] text-[#C45E18]",
      destructive: "bg-red-100 text-red-700",
      outline: "border border-[#5A634F] text-[#5A634F]",
      success: "bg-green-100 text-green-700",
      gray: "bg-gray-100 text-gray-600",
    },
  },
  defaultVariants: { variant: "default" },
});

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}
function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}
export { Badge, badgeVariants };
