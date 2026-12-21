/**
 * Clinic feature flag. True by default, so clinic tie-ins (Global Apheresis
 * mentions and links) render as they always have. Set
 * NEXT_PUBLIC_SITE_MODE=noncommercial in the environment and rebuild to strip
 * every block wrapped in SHOW_CLINIC.
 *
 * Wrapped so far: the Global Apheresis clause in the /research intro.
 */
export const SHOW_CLINIC = process.env.NEXT_PUBLIC_SITE_MODE !== "noncommercial"
