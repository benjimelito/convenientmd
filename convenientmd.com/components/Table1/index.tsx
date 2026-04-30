import * as React from "react";
import { cn } from "@/lib/utils";
import { table1Variants, type Table1Variants } from "./variants";

/**
 * Table1
 * 
 * Extracted from source site.
 * Original structure:
 * <table><tbody><tr><td><kbd aria-label="Left arrow">←</kbd></td><td aria-label="Move left.">Move left</td></tr><tr><td><kbd aria-label="Right arrow">→</kbd></td><td aria-label="Move right.">Move right<
 * 
 * Observed on: https://convenientmd.com/locations/portsmouth-nh-urgent-care, https://convenientmd.com/locations/bedford-nh-urgent-care
 * Usage count: 2x
 */
export interface Table1Props
  extends React.HTMLAttributes<HTMLDivElement>,
    Table1Variants {}

export const Table1 = React.forwardRef<HTMLDivElement, Table1Props>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(table1Variants({ variant, size, className }))}
        {...props}
      />
    );
  }
);

Table1.displayName = "Table1";
