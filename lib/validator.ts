import { BriefResponse, RequirementItem } from "./schema";

export function verifyEvidenceAndMapPositions(
  originalText: string,
  parsed: BriefResponse
): {
  items: RequirementItem[];
  deliverables: string[];
  questions: BriefResponse["questions"];
} {
  const lowerOriginal = originalText.toLowerCase();

  const verifiedItems: RequirementItem[] = parsed.items.map((item) => {
    if (!item.quote || item.status === "Missing") {
      return { ...item, evidenceVerified: item.status === "Missing" };
    }

    const idx = lowerOriginal.indexOf(item.quote.trim().toLowerCase());
    if (idx !== -1) {
      return {
        ...item,
        startIndex: idx,
        endIndex: idx + item.quote.trim().length,
        evidenceVerified: true,
      };
    }

    return {
      ...item,
      status: item.status === "Confirmed" ? "Unclear" : item.status,
      reason: `${item.reason} (Auto-downgraded: exact quote not found in source text.)`,
      evidenceVerified: false,
    };
  });

  return {
    items: verifiedItems,
    deliverables: parsed.deliverables,
    questions: parsed.questions,
  };
}