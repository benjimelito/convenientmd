import * as React from "react";
import { cn } from "@/lib/utils";
import { link2Variants, type Link2Variants } from "./variants";

/**
 * Link2
 * 
 * Extracted from source site.
 * Original structure:
 * <a class="virtpopbtn" href="https://www.solvhealth.com/book-online/g5r924" target="_blank" rel="noopener">Massachusetts</a>
 * 
 * Observed on: https://convenientmd.com, https://convenientmd.com/locations/portsmouth-nh-urgent-care, https://convenientmd.com/locations/bedford-nh-urgent-care
 * Usage count: 8x
 */
export interface Link2Props
  extends React.HTMLAttributes<HTMLDivElement>,
    Link2Variants {}

export const Link2 = React.forwardRef<HTMLDivElement, Link2Props>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(link2Variants({ variant, size, className }))}
        {...props}
      />
    );
  }
);

Link2.displayName = "Link2";
