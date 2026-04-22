import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

function createPublicContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: () => {},
    } as TrpcContext["res"],
  };
}

describe("appointments", () => {
  it("creates an appointment with valid data", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.appointments.create({
      patientName: "John Doe",
      phone: "0123456789",
      email: "john@example.com",
      reasonForVisit: "Medical Dermatology",
      preferredDate: "2026-05-15",
      preferredTime: "14:00",
    });

    expect(result).toBeDefined();
  });

  it("rejects appointment with missing patient name", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.appointments.create({
        patientName: "",
        phone: "0123456789",
        email: "john@example.com",
        reasonForVisit: "Medical Dermatology",
        preferredDate: "2026-05-15",
        preferredTime: "14:00",
      });
      expect.fail("Should have thrown an error");
    } catch (error: any) {
      expect(error.message).toContain("Patient name is required");
    }
  });

  it("rejects appointment with invalid email", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.appointments.create({
        patientName: "John Doe",
        phone: "0123456789",
        email: "invalid-email",
        reasonForVisit: "Medical Dermatology",
        preferredDate: "2026-05-15",
        preferredTime: "14:00",
      });
      expect.fail("Should have thrown an error");
    } catch (error: any) {
      expect(error.message).toContain("Valid email is required");
    }
  });

  it("retrieves list of appointments", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.appointments.list();
    expect(Array.isArray(result)).toBe(true);
  });
});
