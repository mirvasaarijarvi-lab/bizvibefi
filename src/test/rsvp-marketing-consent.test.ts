import { describe, expect, it, vi } from "vitest";
import type { SupabaseClient } from "@supabase/supabase-js";
import { saveRsvp } from "@/lib/rsvp";

function mockClient() {
  const eq = vi.fn().mockResolvedValue({ error: null });
  const insert = vi.fn().mockResolvedValue({ error: null });
  const update = vi.fn(() => ({ eq }));
  const del = vi.fn(() => ({ eq }));
  const from = vi.fn(() => ({ insert, update, delete: del }));
  return { client: { from } as unknown as SupabaseClient, from, insert, update };
}

describe("member RSVP marketing consent", () => {
  it("saves consent when a member ticks the box and signs up", async () => {
    const m = mockClient();
    await saveRsvp(m.client, { eventId: "e1", userId: "u1", status: "going", marketingConsent: true });
    expect(m.from).toHaveBeenCalledWith("event_rsvps");
    expect(m.insert).toHaveBeenCalledWith(expect.objectContaining({ event_id: "e1", user_id: "u1", status: "going", marketing_consent: true }));
  });

  it("saves no consent when the box is left unticked", async () => {
    const m = mockClient();
    await saveRsvp(m.client, { eventId: "e1", userId: "u1", status: "going", marketingConsent: false });
    expect(m.insert).toHaveBeenCalledWith(expect.objectContaining({ marketing_consent: false }));
  });

  it("updates consent when an existing RSVP becomes going", async () => {
    const m = mockClient();
    await saveRsvp(m.client, { eventId: "e1", userId: "u1", status: "going", marketingConsent: true, existingId: "r1" });
    expect(m.update).toHaveBeenCalledWith({ status: "going", marketing_consent: true });
  });
});
