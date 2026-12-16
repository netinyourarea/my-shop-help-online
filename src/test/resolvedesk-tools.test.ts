import { describe, expect, it } from "vitest";

import { buildSupportMessage, getReturnDeadlineSummary } from "@/lib/resolvedesk-tools";

describe("getReturnDeadlineSummary", () => {
  it("reports remaining days for a future deadline", () => {
    expect(getReturnDeadlineSummary("2026-12-25", "2026-12-16")).toEqual({
      daysRemaining: 9,
      isPassed: false,
      isToday: false,
    });
  });

  it("handles a deadline on the same day", () => {
    expect(getReturnDeadlineSummary("2026-12-16", "2026-12-16")).toEqual({
      daysRemaining: 0,
      isPassed: false,
      isToday: true,
    });
  });

  it("reports negative days for a past deadline", () => {
    expect(getReturnDeadlineSummary("2026-12-10", "2026-12-16")).toEqual({
      daysRemaining: -6,
      isPassed: true,
      isToday: false,
    });
  });

  it("counts correctly across a month and leap-year boundary", () => {
    expect(getReturnDeadlineSummary("2028-03-01", "2028-02-28")?.daysRemaining).toBe(2);
  });

  it.each([
    ["malformed text", "not-a-date"],
    ["wrong format", "12/25/2026"],
    ["invalid month", "2026-13-01"],
    ["invalid day", "2026-02-30"],
    ["empty string", ""],
  ])("returns null for %s", (_label, value) => {
    expect(getReturnDeadlineSummary(value, "2026-12-16")).toBeNull();
    expect(getReturnDeadlineSummary("2026-12-16", value)).toBeNull();
  });
});

describe("buildSupportMessage", () => {
  it("includes the issue, description, order reference and preferred outcome", () => {
    const message = buildSupportMessage(
      "Order not received",
      "Tracking says delivered but nothing arrived.",
      "ORD-1234",
      "Refund status",
    );

    expect(message).toContain("order not received");
    expect(message).toContain("Tracking says delivered but nothing arrived.");
    expect(message).toContain("My order reference is ORD-1234.");
    expect(message).toContain("refund status");
  });

  it("omits the order reference line when it is empty or whitespace", () => {
    expect(
      buildSupportMessage("Return request", "Wrong size.", "", "Return instructions"),
    ).not.toContain("order reference");
    expect(
      buildSupportMessage("Return request", "Wrong size.", "   ", "Return instructions"),
    ).not.toContain("order reference");
  });

  it("trims the order reference", () => {
    expect(buildSupportMessage("Other", "Details.", "  ABC  ", "Delivery update")).toContain(
      "My order reference is ABC.",
    );
  });

  it("falls back to default text when the description is empty or whitespace", () => {
    for (const description of ["", "   \n "]) {
      const message = buildSupportMessage("Delayed delivery", description, "", "Delivery update");
      expect(message).toContain("I would be happy to provide more details if needed.");
      expect(message).not.toContain("Here is what happened");
    }
  });
});
