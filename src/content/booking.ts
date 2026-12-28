export const opportunities = ["Concert", "Wedding", "Corporate", "Party", "Recording", "Other"] as const;

/** Inquiries tied to an event: date and place are needed to answer. */
export const eventTypes = new Set<string>(["Concert", "Wedding", "Corporate", "Party"]);
