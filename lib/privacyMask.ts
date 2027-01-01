export interface MaskResult {
  maskedText: string;
  maskMap: Record<string, string>;
}

export function applyPrivacyMask(text: string): MaskResult {
  const maskMap: Record<string, string> = {};
  let maskedText = text;
  const counters = { PHONE: 0, EMAIL: 0, BUDGET: 0 };

  const replaceWithTag = (regex: RegExp, prefix: "PHONE" | "EMAIL" | "BUDGET") => {
    maskedText = maskedText.replace(regex, (match) => {
      counters[prefix] += 1;
      const tag = `[${prefix}_${counters[prefix]}]`;
      maskMap[tag] = match;
      return tag;
    });
  };

  replaceWithTag(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, "EMAIL");
  replaceWithTag(/(\+?\d{1,3}[\s-]?)?\b\d{5}[\s-]?\d{5}\b|\b\d{10}\b/g, "PHONE");
  replaceWithTag(/(₹|Rs\.?|INR|\$)\s?[\d,]+(\.\d{1,2})?/gi, "BUDGET");

  return { maskedText, maskMap };
}

export function restorePrivacyMask(text: string, maskMap: Record<string, string>): string {
  let restored = text;
  for (const [tag, originalValue] of Object.entries(maskMap)) {
    restored = restored.replaceAll(tag, originalValue);
  }
  return restored;
}