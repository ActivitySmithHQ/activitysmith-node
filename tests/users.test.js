import { createRequire } from "node:module";
import { afterEach, describe, expect, it, vi } from "vitest";

const require = createRequire(import.meta.url);
const ActivitySmith = require("../dist/src/index.js");
const generated = require("../dist/generated/index.js");

function spyOnSend() {
  return vi
    .spyOn(generated.PushNotificationsApi.prototype, "sendPushNotification")
    .mockResolvedValue({ success: true });
}

function mockFetch(status, json) {
  const calls = [];
  vi.spyOn(globalThis, "fetch").mockImplementation(async (url, init) => {
    calls.push({ url: String(url), method: init.method, body: init.body ? JSON.parse(init.body) : undefined });
    return new Response(JSON.stringify(json), { status, headers: { "content-type": "application/json" } });
  });
  return calls;
}

describe("team member targeting", () => {
  afterEach(() => vi.restoreAllMocks());

  it("maps top-level users to target.users for notifications.send", async () => {
    const sendSpy = spyOnSend();
    const activitysmith = new ActivitySmith({ apiKey: "test" });

    await activitysmith.notifications.send({
      title: "Build Failed",
      users: ["alex@example.com", "sam@example.com"],
    });

    expect(sendSpy).toHaveBeenCalledWith(
      {
        pushNotificationRequest: {
          title: "Build Failed",
          target: { users: ["alex@example.com", "sam@example.com"] },
        },
      },
      undefined,
    );
  });

  it("passes an explicit target.users through", async () => {
    const sendSpy = spyOnSend();
    const activitysmith = new ActivitySmith({ apiKey: "test" });

    await activitysmith.notifications.send({
      title: "Build Failed",
      target: { users: ["alex@example.com"] },
    });

    expect(sendSpy).toHaveBeenCalledWith(
      {
        pushNotificationRequest: {
          title: "Build Failed",
          target: { users: ["alex@example.com"] },
        },
      },
      undefined,
    );
  });

  it.each([
    ["shortcut", { users: [] }],
    ["explicit target", { target: { users: [] } }],
    ["shortcut with an explicit target", { users: [], target: {} }],
  ])("rejects an empty users list (%s) before sending", (_label, audience) => {
    const sendSpy = spyOnSend();
    const activitysmith = new ActivitySmith({ apiKey: "test" });

    expect(() => activitysmith.notifications.send({ title: "Build Failed", ...audience })).toThrow(
      "ActivitySmith: users must contain at least one email",
    );
    expect(sendSpy).not.toHaveBeenCalled();
  });

  it("rejects the users shortcut next to an explicit target before sending", () => {
    const sendSpy = spyOnSend();
    const activitysmith = new ActivitySmith({ apiKey: "test" });

    expect(() =>
      activitysmith.notifications.send({
        title: "Build Failed",
        users: ["alex@example.com"],
        target: { users: ["sam@example.com"] },
      }),
    ).toThrow("ActivitySmith: pass users either as users or inside target, not both");
    expect(sendSpy).not.toHaveBeenCalled();
  });

  it("rejects an empty target.users in the generated-style aliases", () => {
    const sendSpy = spyOnSend();
    const rawSpy = vi
      .spyOn(generated.PushNotificationsApi.prototype, "sendPushNotificationRaw")
      .mockResolvedValue({});
    const activitysmith = new ActivitySmith({ apiKey: "test" });
    const requestParameters = { pushNotificationRequest: { title: "x", target: { users: [] } } };

    expect(() => activitysmith.notifications.sendPushNotification(requestParameters)).toThrow(
      "ActivitySmith: users must contain at least one email",
    );
    expect(() => activitysmith.notifications.sendPushNotificationRaw(requestParameters)).toThrow(
      "ActivitySmith: users must contain at least one email",
    );
    expect(sendSpy).not.toHaveBeenCalled();
    expect(rawSpy).not.toHaveBeenCalled();
  });

  it("still drops an empty channels list", async () => {
    const sendSpy = spyOnSend();
    const activitysmith = new ActivitySmith({ apiKey: "test" });

    await activitysmith.notifications.send({ title: "Build Failed", channels: [] });

    expect(sendSpy).toHaveBeenCalledWith({ pushNotificationRequest: { title: "Build Failed" } }, undefined);
  });

  it("sends users on the wire as target.users", async () => {
    const calls = mockFetch(200, { success: true, devices_notified: 1 });
    const activitysmith = new ActivitySmith({ apiKey: "test" });

    await activitysmith.notifications.send({ title: "Deploy Finished", users: ["alex@example.com"] });

    expect(calls[0].url).toBe("https://activitysmith.com/api/push-notification");
    expect(calls[0].body).toEqual({ title: "Deploy Finished", target: { users: ["alex@example.com"] } });
  });

  it("schedules a Push Notification for team members", async () => {
    const calls = mockFetch(202, {
      success: true,
      scheduled: true,
      schedule_id: "sch_1",
      kind: "push_notification",
      status: "scheduled",
      send_at: "2027-01-05T09:00:00.000Z",
      message: "Scheduled for 2027-01-05T09:00:00.000Z.",
    });
    const activitysmith = new ActivitySmith({ apiKey: "test" });

    const result = await activitysmith.notifications.send({
      title: "Standup",
      users: ["alex@example.com"],
      send_at: new Date("2027-01-05T09:00:00Z"),
    });

    expect(calls[0].body).toEqual({
      title: "Standup",
      send_at: "2027-01-05T09:00:00.000Z",
      target: { users: ["alex@example.com"] },
    });
    expect(result.schedule_id).toBe("sch_1");
  });

  it.each([
    ["both shortcuts", { users: ["alex@example.com"], channels: ["ops"] }],
    ["both in target", { target: { users: ["alex@example.com"], channels: ["ops"] } }],
    ["users shortcut with target.channels", { users: ["alex@example.com"], target: { channels: ["ops"] } }],
    ["channels shortcut with target.users", { channels: ["ops"], target: { users: ["alex@example.com"] } }],
  ])("rejects users together with channels (%s) before sending", (_label, audience) => {
    const sendSpy = spyOnSend();
    const activitysmith = new ActivitySmith({ apiKey: "test" });

    expect(() => activitysmith.notifications.send({ title: "x", ...audience })).toThrow(
      "ActivitySmith: send either channels or users, not both",
    );
    expect(sendSpy).not.toHaveBeenCalled();
  });

  it("rejects users together with channels in the generated-style alias", () => {
    const activitysmith = new ActivitySmith({ apiKey: "test" });

    expect(() =>
      activitysmith.notifications.sendPushNotification({
        pushNotificationRequest: { title: "x", target: { users: ["alex@example.com"], channels: ["ops"] } },
      }),
    ).toThrow(/not both/);
  });

  it("allows an empty channels list next to users", async () => {
    const sendSpy = spyOnSend();
    const activitysmith = new ActivitySmith({ apiKey: "test" });

    await activitysmith.notifications.send({ title: "x", users: ["alex@example.com"], channels: [] });

    expect(sendSpy).toHaveBeenCalledWith(
      { pushNotificationRequest: { title: "x", target: { users: ["alex@example.com"] } } },
      undefined,
    );
  });
});
