import { cva, type VariantProps } from "class-variance-authority";

/**
 * Link1 Variants
 * Extracted from: https://convenientmd.com
 * Usage count: 1x
 */
export const link1Variants = cva(
  // Base styles observed
  "vc_general vc_btn3 vc_btn3-size-md vc_btn3-shape-rounded vc_btn3-style-modern vc_btn3-color-grey",
  {
    variants: {
      variant: {
        default: "",
        // Add more variants based on observed patterns
      },
      size: {
        default: "",
        // Add size variants if detected
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export type Link1Variants = VariantProps<typeof link1Variants>;
