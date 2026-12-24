// One place for the facts that show up in metadata, structured data, the footer and the contact
// section, so a phone number or domain change is a single edit.
export const SITE_URL = "https://www.busiman.org";
export const SITE_NAME = "Busiman";

export const SITE_DESCRIPTION =
  "Busiman is a free app to run your office: calls, attendance, inventory, sales, purchase and service reports in one place, on desktop and mobile.";

export const CONTACT_EMAIL = "team@busiman.org";
export const CONTACT_PHONE_DISPLAY = "+91 75006 73358";
export const CONTACT_PHONE_TEL = "+917500673358";

/** The founder's direct line, shown on the Contact and Team pages. */
export const FOUNDER_PHONE_DISPLAY = "8810501276";
export const FOUNDER_PHONE_TEL = "+918810501276";

export const GITHUB_ORG_URL = "https://github.com/Busiman-official";

export const FOUNDER_NAME = "Vishnu Goswami";
export const FOUNDER_LINKEDIN_URL = "https://www.linkedin.com/in/vishnu-goswami";

export const COFOUNDER_NAME = "Sakshi Dubey";
export const COFOUNDER_LINKEDIN_URL = "https://www.linkedin.com/in/sakshi-dubey-marketer";

export type SocialId = "instagram" | "linkedin" | "youtube" | "facebook" | "github";

/**
 * Busiman's own social accounts, in the order they show in the footer and on the Contact page.
 * Only real, confirmed addresses belong here: an entry shows up as an icon link everywhere at once.
 * To add YouTube, Facebook or the LinkedIn company page, paste its address as one more line.
 */
export const SOCIAL_LINKS: { id: SocialId; label: string; url: string }[] = [
  { id: "instagram", label: "Instagram", url: "https://www.instagram.com/busiman_official/" },
  { id: "github", label: "GitHub", url: GITHUB_ORG_URL },
];

/** Absolute URL for a site path, used inside JSON-LD where relative URLs are not valid. */
export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
