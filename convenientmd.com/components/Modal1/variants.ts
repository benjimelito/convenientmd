import { cva, type VariantProps } from "class-variance-authority";

/**
 * Modal1 Variants
 * Extracted from: https://convenientmd.com, https://convenientmd.com/locations/portsmouth-nh-urgent-care, https://convenientmd.com/locations/bedford-nh-urgent-care
 * Usage count: 3x
 */
export const modal1Variants = cva(
  // Base styles observed
  "pum pum-overlay pum-theme-1604 pum-theme-default-theme popmake-overlay pum-click-to-close click_open",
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

export type Modal1Variants = VariantProps<typeof modal1Variants>;
