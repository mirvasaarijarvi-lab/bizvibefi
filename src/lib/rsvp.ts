import type { SupabaseClient } from "@supabase/supabase-js";

export type RsvpStatus = "going" | "maybe" | "cancelled";

/** Saves a member's RSVP. Marketing consent is stored only when they say they're going. */
export async function saveRsvp(
  client: SupabaseClient,
  opts: {
    eventId: string;
    userId: string;
    status: RsvpStatus;
    marketingConsent?: boolean;
    existingId?: string;
  },
) {
  const { eventId, userId, status, marketingConsent, existingId } = opts;
  const table = client.from("event_rsvps");
  if (existingId) {
    if (status === "cancelled") {
      const { error } = await table.delete().eq("id", existingId);
      if (error) throw error;
      return;
    }
    const patch = status === "going" ? { status, marketing_consent: !!marketingConsent } : { status };
    const { error } = await table.update(patch).eq("id", existingId);
    if (error) throw error;
    return;
  }
  const { error } = await table.insert({
    event_id: eventId,
    user_id: userId,
    status,
    marketing_consent: status === "going" && !!marketingConsent,
  });
  if (error) throw error;
}
