import { asc } from "drizzle-orm";
import { db } from "@/db";
import { destinations } from "@/db/schema";
import {
  DESTINATIONS,
  decorate,
  type Destination,
  type DestinationRow,
  type VisaType,
  type DocsKind,
} from "@/lib/data";

/** Loads destinations from Postgres (seeding on first use); falls back to static data. */
export async function getDestinations(): Promise<Destination[]> {
  if (!db) return decorate(DESTINATIONS);
  try {
    let rows = await db
      .select()
      .from(destinations)
      .orderBy(asc(destinations.position));
    if (rows.length === 0) {
      await db.insert(destinations).values(DESTINATIONS).onConflictDoNothing();
      rows = await db
        .select()
        .from(destinations)
        .orderBy(asc(destinations.position));
    }
    const mapped: DestinationRow[] = rows.map((r) => ({
      code: r.code,
      slug: r.slug,
      name: r.name,
      visaType: r.visaType as VisaType,
      validity: r.validity,
      fee: r.fee,
      etaHours: r.etaHours,
      docs: r.docs as DocsKind,
      position: r.position,
    }));
    return decorate(mapped);
  } catch {
    return decorate(DESTINATIONS);
  }
}
