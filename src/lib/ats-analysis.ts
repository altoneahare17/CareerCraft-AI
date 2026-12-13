const stopWords = new Set(
  "a about an and are as at be been by can candidate candidates company for from has have in into is it its job of on or our role roles should skills the their this to with work your years required preferred responsibilities excellent strong ability including looking seeking".split(
    " ",
  ),
);

export type KeywordOverlap = {
  keywords: string[];
  matched: string[];
  missing: string[];
  total: number;
  percentage: number;
};

export function analyzeKeywordOverlap(cvText: string, jobDescription: string): KeywordOverlap {
  const keywords = extractTerms(jobDescription).filter((term) => !stopWords.has(term));
  const cvTerms = new Set(extractTerms(cvText));
  const matched = keywords.filter((term) => cvTerms.has(term));
  const missing = keywords.filter((term) => !cvTerms.has(term));
  const total = keywords.length;

  return {
    keywords,
    matched,
    missing,
    total,
    percentage: total === 0 ? 0 : Math.round((matched.length / total) * 100),
  };
}

function extractTerms(text: string) {
  return [...new Set(text.toLowerCase().match(/[a-z0-9][a-z0-9+#.-]{1,}/g) ?? [])];
}