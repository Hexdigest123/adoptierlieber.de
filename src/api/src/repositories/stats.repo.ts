import { between, desc, eq, sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/d1";
import { getDb, type Env } from "../config/env";
import type { DayRange } from "../lib/day";
import type { VisitSection } from "../lib/visit-sections";
import {
  donationClicksDailyTable,
  loginsDailyTable,
  pageVisitsDailyTable,
  sheltersTable,
  statsReportsTable,
} from "../schema";

export function createStatsRepo(env: Env) {
  const db = drizzle(getDb(env), {
    schema: {
      donationClicksDailyTable,
      loginsDailyTable,
      pageVisitsDailyTable,
      sheltersTable,
      statsReportsTable,
    },
  });

  return {
    incrementVisit(day: string, section: VisitSection) {
      return db
        .insert(pageVisitsDailyTable)
        .values({ day, section, count: 1 })
        .onConflictDoUpdate({
          target: [pageVisitsDailyTable.day, pageVisitsDailyTable.section],
          set: { count: sql`${pageVisitsDailyTable.count} + 1` },
        })
        .run();
    },

    incrementLogin(day: string) {
      return db
        .insert(loginsDailyTable)
        .values({ day, count: 1 })
        .onConflictDoUpdate({
          target: loginsDailyTable.day,
          set: { count: sql`${loginsDailyTable.count} + 1` },
        })
        .run();
    },

    incrementDonationClick(shelterId: string, day: string) {
      return db
        .insert(donationClicksDailyTable)
        .values({ shelterId, day, count: 1 })
        .onConflictDoUpdate({
          target: [donationClicksDailyTable.day, donationClicksDailyTable.shelterId],
          set: { count: sql`${donationClicksDailyTable.count} + 1` },
        })
        .run();
    },

    listVisits({ start, end }: DayRange) {
      const count = sql<number>`sum(${pageVisitsDailyTable.count})`;
      return db
        .select({ section: pageVisitsDailyTable.section, count })
        .from(pageVisitsDailyTable)
        .where(between(pageVisitsDailyTable.day, start, end))
        .groupBy(pageVisitsDailyTable.section)
        .orderBy(desc(count), pageVisitsDailyTable.section)
        .all();
    },

    sumLogins({ start, end }: DayRange) {
      return db
        .select({ count: sql<number>`coalesce(sum(${loginsDailyTable.count}), 0)` })
        .from(loginsDailyTable)
        .where(between(loginsDailyTable.day, start, end))
        .get();
    },

    listDonationClicks({ start, end }: DayRange) {
      const count = sql<number>`sum(${donationClicksDailyTable.count})`;
      return db
        .select({
          orgName: sheltersTable.orgName,
          city: sheltersTable.city,
          count,
        })
        .from(donationClicksDailyTable)
        .innerJoin(sheltersTable, eq(sheltersTable.id, donationClicksDailyTable.shelterId))
        .where(between(donationClicksDailyTable.day, start, end))
        .groupBy(donationClicksDailyTable.shelterId)
        .orderBy(desc(count), sheltersTable.orgName)
        .all();
    },

    async claimReport(key: string): Promise<boolean> {
      const rows = await db
        .insert(statsReportsTable)
        .values({ day: key })
        .onConflictDoNothing()
        .returning({ day: statsReportsTable.day })
        .all();
      return rows.length > 0;
    },

    releaseReport(key: string) {
      return db.delete(statsReportsTable).where(eq(statsReportsTable.day, key)).run();
    },
  };
}
