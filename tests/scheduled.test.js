import { createRequire } from "node:module";
import { afterEach, describe, expect, it, vi } from "vitest";

const require = createRequire(import.meta.url);
const ActivitySmith = require("../dist/src/index.js");

const accepted = {
  success: true,
  scheduled: true,
  schedule_id: "sch_1",
  kind: "push_notification",
  status: "scheduled",
  send_at: "2027-01-05T09:00:00.000Z",
  message: "Scheduled for 2027-01-05T09:00:00.000Z.",
};

function mockFetch(status, json) {
  const calls = [];
  vi.spyOn(globalThis, "fetch").mockImplementation(async (url, init) => {
    calls.push({ url: String(url), method: init.method, body: init.body ? JSON.parse(init.body) : undefined });
    return new Response(JSON.stringify(json), { status, headers: { "content-type": "application/json" } });
  });
  return calls;
}

describe("scheduling", () => {
  afterEach(() => vi.restoreAllMocks());

  it("schedules a Push Notification with send_in_seconds and returns the scheduled send", async () => {
    const calls = mockFetch(202, accepted);
    const activitysmith = new ActivitySmith({ apiKey: "test" });

    const result = await activitysmith.notifications.send({ title: "Standup", send_in_seconds: 300, channels: ["ops"] });

    expect(calls[0].url).toBe("https://activitysmith.com/api/push-notification");
    expect(calls[0].body).toEqual({ title: "Standup", send_in_seconds: 300, target: { channels: ["ops"] } });
    expect(result.schedule_id).toBe("sch_1");
    expect(result.scheduled).toBe(true);
  });

  it("sends a Date send_at as an ISO 8601 time", async () => {
    const calls = mockFetch(202, accepted);
    const activitysmith = new ActivitySmith({ apiKey: "test" });

    await activitysmith.notifications.send({ title: "Trial", send_at: new Date("2027-01-05T09:00:00Z") });

    expect(calls[0].body.send_at).toBe("2027-01-05T09:00:00.000Z");
  });

  it("rejects send_at together with send_in_seconds", () => {
    const activitysmith = new ActivitySmith({ apiKey: "test" });
    expect(() =>
      activitysmith.notifications.send({ title: "x", send_at: "2027-01-05T09:00:00Z", send_in_seconds: 5 }),
    ).toThrow(/not both/);
  });

  it("schedules stream updates and stream ends", async () => {
    const calls = mockFetch(202, { ...accepted, kind: "live_activity_stream_set", stream_key: "deploy" });
    const activitysmith = new ActivitySmith({ apiKey: "test" });

    await activitysmith.liveActivities.stream("deploy", {
      content_state: { title: "Deploy", type: "timer", duration_seconds: 900 },
      send_in_seconds: 60,
    });
    await activitysmith.liveActivities.endStream("deploy", { send_at: new Date("2027-01-05T09:30:00Z") });

    expect(calls[0].method).toBe("PUT");
    expect(calls[0].body.send_in_seconds).toBe(60);
    expect(calls[1].method).toBe("DELETE");
    expect(calls[1].url).toBe("https://activitysmith.com/api/live-activity/stream/deploy");
    expect(calls[1].body).toEqual({ send_at: "2027-01-05T09:30:00.000Z" });
  });

  it("lists, reads, and cancels scheduled sends", async () => {
    const calls = mockFetch(200, { success: true });
    const activitysmith = new ActivitySmith({ apiKey: "test" });

    await activitysmith.scheduled.list({ status: "scheduled", streamKey: "deploy", limit: 10 });
    await activitysmith.scheduled.list();
    await activitysmith.scheduled.get("sch_1");
    await activitysmith.scheduled.cancel("sch_1");

    const listUrl = new URL(calls[0].url);
    expect(listUrl.pathname).toBe("/api/scheduled");
    expect(Object.fromEntries(listUrl.searchParams)).toEqual({ status: "scheduled", stream_key: "deploy", limit: "10" });
    expect(calls[1].url).toBe("https://activitysmith.com/api/scheduled");
    expect(calls[2]).toMatchObject({ url: "https://activitysmith.com/api/scheduled/sch_1", method: "GET" });
    expect(calls[3]).toMatchObject({ url: "https://activitysmith.com/api/scheduled/sch_1", method: "DELETE" });
  });
});
