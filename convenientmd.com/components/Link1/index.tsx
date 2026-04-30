import * as React from "react";
import { cn } from "@/lib/utils";
import { link1Variants, type Link1Variants } from "./variants";

/**
 * Link1
 * 
 * Extracted from source site.
 * Original structure:
 * <a class="vc_general vc_btn3 vc_btn3-size-md vc_btn3-shape-rounded vc_btn3-style-modern vc_btn3-color-grey" href="https://convenientmd.com/locations" title="">Find your nearest location</a>
 * 
 * Observed on: https://convenientmd.com
 * Usage count: 1x
 */
export interface Link1Props
  extends React.HTMLAttributes<HTMLDivElement>,
    Link1Variants {}

export const Link1 = React.forwardRef<HTMLDivElement, Link1Props>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(link1Variants({ variant, size, className }))}
        {...props}
      />
    );
  }
);

Link1.displayName = "Link1";
