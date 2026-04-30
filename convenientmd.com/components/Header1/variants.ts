import { cva, type VariantProps } from "class-variance-authority";

/**
 * Header1 Variants
 * Extracted from: https://convenientmd.com, https://convenientmd.com/locations/portsmouth-nh-urgent-care, https://convenientmd.com/locations/bedford-nh-urgent-care
 * Usage count: 3x
 */
export const header1Variants = cva(
  // Base styles observed
  "site-header",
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

export type Header1Variants = VariantProps<typeof header1Variants>;
