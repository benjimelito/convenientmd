import { cva, type VariantProps } from "class-variance-authority";

/**
 * Link2 Variants
 * Extracted from: https://convenientmd.com, https://convenientmd.com/locations/portsmouth-nh-urgent-care, https://convenientmd.com/locations/bedford-nh-urgent-care
 * Usage count: 8x
 */
export const link2Variants = cva(
  // Base styles observed
  "virtpopbtn",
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

export type Link2Variants = VariantProps<typeof link2Variants>;
