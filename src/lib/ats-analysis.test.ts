import { describe, expect, it } from "vitest";

import { analyzeKeywordOverlap } from "@/lib/ats-analysis";

describe("transparent keyword overlap", () => {
  it("counts unique job-description terms and reports their overlap", () => {
    const result = analyzeKeywordOverlap("Python and SQL", "Python, SQL, Python, React");

    expect(result).toMatchObject({
      keywords: ["python", "sql", "react"],
      matched: ["python", "sql"],
      missing: ["react"],
      total: 3,
      percentage: 67,
    });
  });

  it("does not count a partial word as a matching skill", () => {
    const result = analyzeKeywordOverlap("Reacting to customer requests", "React and support");

    expect(result.matched).toEqual([]);
    expect(result.missing).toEqual(["react", "support"]);
  });

  it("returns a zero estimate when no recognized job terms remain", () => {
    const result = analyzeKeywordOverlap("Any CV text", "the role and your work");

    expect(result).toMatchObject({ total: 0, percentage: 0, matched: [], missing: [] });
  });
});