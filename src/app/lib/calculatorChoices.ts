import { WEBSITE, cleanChoices, type Choices, type ServiceId } from "./pricing";

/*
 * Step 5F: what happens when someone changes one choice in a price calculator.
 * Shared by the public service pages and the dashboard calculators, so both behave the same.
 * (Prices themselves are worked out only in pricing.ts.)
 */
export function applyChoice(service: ServiceId, prev: Choices, cardId: string, value: Choices[string]): Choices {
  const next: Choices = { ...prev, [cardId]: value };
  // Website: a new type starts with the pages it already includes.
  // If the person had added extra pages, keep that number (never below what's included).
  if (service === "website" && cardId === "type") {
    const types = WEBSITE.cards[0].options!;
    const oldIncluded = types.find((o) => o.id === prev.type)?.includedPages ?? 1;
    const newIncluded = types.find((o) => o.id === value)?.includedPages ?? 1;
    const hadExtra = Number(prev.pages) > oldIncluded;
    next.pages = hadExtra ? Math.max(newIncluded, Number(prev.pages)) : newIncluded;
  }
  // Marketing: picking a package means monthly.
  if (service === "marketing" && cardId === "package" && value !== "none") next.billing = "monthly";
  return cleanChoices(service, next);
}
