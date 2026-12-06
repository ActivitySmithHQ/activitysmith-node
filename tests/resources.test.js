import { createRequire } from "node:module";
import { afterEach, describe, expect, it, vi } from "vitest";

const require = createRequire(import.meta.url);

describe("resource wrappers", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("sends Live Activity app URLs and dismiss_after_action in the request body", async () => {
    const ActivitySmith = require("../dist/src/index.js");
    let body;
    vi.spyOn(globalThis, "fetch").mockImplementation(async (_url, init) => {
      body = JSON.parse(init.body);
      return new Response(JSON.stringify({ success: true }), {
        status: 200,
        headers: { "content-type": "application/json" },
      });
    });

    const client = new ActivitySmith({ apiKey: "test" });
    const action = {
      title: "Open Claude",
      type: "open_url",
      url: "claude://code",
      dismiss_after_action: true,
    };
    await client.liveActivities.stream("agent-review", {
      content_state: { title: "Review Ready", type: "alert", message: "Done." },
      action,
    });

    expect(body.action).toEqual(action);
  });

  it("wraps push payload for notifications.send", async () => {
    const ActivitySmith = require("../dist/src/index.js");
    const generated = require("../dist/generated/index.js");

    const sendSpy = vi
      .spyOn(generated.PushNotificationsApi.prototype, "sendPushNotification")
      .mockResolvedValue({ success: true });

    const client = new ActivitySmith({ apiKey: "test" });
    const payload = { title: "Build Failed" };
    const result = await client.notifications.send(payload);

    expect(result).toEqual({ success: true });
    expect(sendSpy).toHaveBeenCalledWith({ pushNotificationRequest: payload }, undefined);
  });

  it("maps top-level channels to target.channels for notifications.send", async () => {
    const ActivitySmith = require("../dist/src/index.js");
    const generated = require("../dist/generated/index.js");

    const sendSpy = vi
      .spyOn(generated.PushNotificationsApi.prototype, "sendPushNotification")
      .mockResolvedValue({ success: true });

    const client = new ActivitySmith({ apiKey: "test" });
    await client.notifications.send({
      title: "Build Failed",
      channels: ["devs", "ops"],
    });

    expect(sendSpy).toHaveBeenCalledWith(
      {
        pushNotificationRequest: {
          title: "Build Failed",
          target: { channels: ["devs", "ops"] },
        },
      },
      undefined,
    );
  });

  it("passes tags through notifications.send", async () => {
    const ActivitySmith = require("../dist/src/index.js");
    const generated = require("../dist/generated/index.js");

    const sendSpy = vi
      .spyOn(generated.PushNotificationsApi.prototype, "sendPushNotification")
      .mockResolvedValue({ success: true });

    const client = new ActivitySmith({ apiKey: "test" });
    await client.notifications.send({
      title: "Build Failed",
      tags: ["user:382", "environment:production"],
    });

    expect(sendSpy).toHaveBeenCalledWith(
      {
        pushNotificationRequest: {
          title: "Build Failed",
          tags: ["user:382", "environment:production"],
        },
      },
      undefined,
    );
  });

  it("preserves media and redirection for notifications.send", async () => {
    const ActivitySmith = require("../dist/src/index.js");
    const generated = require("../dist/generated/index.js");

    const sendSpy = vi
      .spyOn(generated.PushNotificationsApi.prototype, "sendPushNotification")
      .mockResolvedValue({ success: true });

    const client = new ActivitySmith({ apiKey: "test" });
    const payload = {
      title: "Voice Over Generated",
      media: "https://cdn.activitysmith.com/voice_over.mp3",
      redirection: "https://studio.acme.com/voice-overs/482/review",
    };

    await client.notifications.send(payload);

    expect(sendSpy).toHaveBeenCalledWith({ pushNotificationRequest: payload }, undefined);
  });

  it("preserves shortcuts redirection for notifications.send", async () => {
    const ActivitySmith = require("../dist/src/index.js");
    const generated = require("../dist/generated/index.js");

    const sendSpy = vi
      .spyOn(generated.PushNotificationsApi.prototype, "sendPushNotification")
      .mockResolvedValue({ success: true });

    const client = new ActivitySmith({ apiKey: "test" });
    const payload = {
      title: "Task finished",
      redirection: "shortcuts://run-shortcut?name=Jarvis",
    };

    await client.notifications.send(payload);

    expect(sendSpy).toHaveBeenCalledWith({ pushNotificationRequest: payload }, undefined);
  });

  it("preserves shortcuts open_url actions for notifications.send", async () => {
    const ActivitySmith = require("../dist/src/index.js");
    const generated = require("../dist/generated/index.js");

    const sendSpy = vi
      .spyOn(generated.PushNotificationsApi.prototype, "sendPushNotification")
      .mockResolvedValue({ success: true });

    const client = new ActivitySmith({ apiKey: "test" });
    const payload = {
      title: "Task finished",
      actions: [
        {
          title: "Run Shortcut",
          type: "open_url",
          url: "shortcuts://run-shortcut?name=Jarvis",
        },
      ],
    };

    await client.notifications.send(payload);

    expect(sendSpy).toHaveBeenCalledWith({ pushNotificationRequest: payload }, undefined);
  });

  it("rejects media with actions for notifications.send", async () => {
    const ActivitySmith = require("../dist/src/index.js");

    const client = new ActivitySmith({ apiKey: "test" });

    expect(() =>
      client.notifications.send({
        title: "Voice Over Generated",
        media: "https://cdn.activitysmith.com/voice_over.mp3",
        actions: [{ title: "Open", type: "open_url", url: "https://example.com" }],
      }),
    ).toThrow("ActivitySmith: media cannot be combined with actions");
  });

  it("wraps notification id and payload for notifications.replace", async () => {
    const ActivitySmith = require("../dist/src/index.js");
    const generated = require("../dist/generated/index.js");

    const replaceSpy = vi
      .spyOn(generated.PushNotificationsApi.prototype, "replacePushNotification")
      .mockResolvedValue({ success: true, notification_id: "pn1" });

    const client = new ActivitySmith({ apiKey: "test" });
    const payload = { title: "Answered from desk" };
    const result = await client.notifications.replace("pn1", payload);

    expect(result).toEqual({ success: true, notification_id: "pn1" });
    expect(replaceSpy).toHaveBeenCalledWith(
      { notificationId: "pn1", pushNotificationReplaceRequest: payload },
      undefined,
    );
  });

  it("rejects media with actions for notifications.replace", async () => {
    const ActivitySmith = require("../dist/src/index.js");

    const client = new ActivitySmith({ apiKey: "test" });

    expect(() =>
      client.notifications.replace("pn1", {
        title: "Done",
        media: "https://cdn.activitysmith.com/voice_over.mp3",
        actions: [{ title: "Open", type: "open_url", url: "https://example.com" }],
      }),
    ).toThrow("ActivitySmith: media cannot be combined with actions");
  });

  it("wraps notification id for notifications.dismiss", async () => {
    const ActivitySmith = require("../dist/src/index.js");
    const generated = require("../dist/generated/index.js");

    const response = { success: true, notification_id: "pn1", dismissed_at: "2026-11-07T09:00:00.000Z" };
    const dismissSpy = vi
      .spyOn(generated.PushNotificationsApi.prototype, "dismissPushNotification")
      .mockResolvedValue(response);

    const client = new ActivitySmith({ apiKey: "test" });

    expect(await client.notifications.dismiss("pn1")).toEqual(response);
    expect(await client.notifications.dismissPushNotification({ notificationId: "pn2" })).toEqual(response);
    expect(dismissSpy).toHaveBeenNthCalledWith(1, { notificationId: "pn1" }, undefined);
    expect(dismissSpy).toHaveBeenNthCalledWith(2, { notificationId: "pn2" }, undefined);
  });

  it("sends notifications.dismiss as POST /push-notification/{id}/dismiss", async () => {
    const ActivitySmith = require("../dist/src/index.js");
    let request;
    vi.stubGlobal("fetch", async (url, init) => {
      request = { url: String(url), method: init.method, body: init.body };
      return new Response(
        JSON.stringify({ success: true, notification_id: "pn_123", dismissed_at: "2026-11-07T09:00:00.000Z" }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      );
    });

    try {
      const client = new ActivitySmith({ apiKey: "test" });
      const response = await client.notifications.dismiss("pn_123");

      expect(request).toEqual({
        url: "https://activitysmith.com/api/push-notification/pn_123/dismiss",
        method: "POST",
        body: undefined,
      });
      expect(response).toEqual({
        success: true,
        notification_id: "pn_123",
        dismissed_at: "2026-11-07T09:00:00.000Z",
      });
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it("keeps long notification alias working", async () => {
    const ActivitySmith = require("../dist/src/index.js");
    const generated = require("../dist/generated/index.js");

    const sendSpy = vi
      .spyOn(generated.PushNotificationsApi.prototype, "sendPushNotification")
      .mockResolvedValue({ success: true });

    const client = new ActivitySmith({ apiKey: "test" });
    const request = { pushNotificationRequest: { title: "Build Failed" } };
    await client.notifications.sendPushNotification(request);

    expect(sendSpy).toHaveBeenCalledWith(request, undefined);
  });

  it("rejects media with actions for the long notification alias", async () => {
    const ActivitySmith = require("../dist/src/index.js");

    const client = new ActivitySmith({ apiKey: "test" });

    expect(() =>
      client.notifications.sendPushNotification({
        pushNotificationRequest: {
          title: "Voice Over Generated",
          media: "https://cdn.activitysmith.com/voice_over.mp3",
          actions: [{ title: "Open", type: "open_url", url: "https://example.com" }],
        },
      }),
    ).toThrow("ActivitySmith: media cannot be combined with actions");
  });

  it("passes zero through to clear the app icon badge count", async () => {
    const ActivitySmith = require("../dist/src/index.js");
    const generated = require("../dist/generated/index.js");

    const updateSpy = vi
      .spyOn(generated.AppIconBadgesApi.prototype, "updateAppIconBadgeCount")
      .mockResolvedValue({ success: true, badge: 0 });

    const client = new ActivitySmith({ apiKey: "test" });
    const result = await client.badgeCount(0);

    expect(result).toEqual({ success: true, badge: 0 });
    expect(updateSpy).toHaveBeenCalledWith(
      { appIconBadgeCountUpdateRequest: { badge: 0 } },
      undefined,
    );
  });

  it("maps channels to target.channels for badgeCount", async () => {
    const ActivitySmith = require("../dist/src/index.js");
    const generated = require("../dist/generated/index.js");

    const updateSpy = vi
      .spyOn(generated.AppIconBadgesApi.prototype, "updateAppIconBadgeCount")
      .mockResolvedValue({ success: true, badge: 3 });

    const client = new ActivitySmith({ apiKey: "test" });
    await client.badgeCount(3, { channels: ["sales", "customer-success"] });

    expect(updateSpy).toHaveBeenCalledWith(
      {
        appIconBadgeCountUpdateRequest: {
          badge: 3,
          target: { channels: ["sales", "customer-success"] },
        },
      },
      undefined,
    );
  });

  it("wraps live activity payloads for short methods", async () => {
    const ActivitySmith = require("../dist/src/index.js");
    const generated = require("../dist/generated/index.js");

    const startSpy = vi
      .spyOn(generated.LiveActivitiesApi.prototype, "startLiveActivity")
      .mockResolvedValue({ activity_id: "act-1" });
    const updateSpy = vi
      .spyOn(generated.LiveActivitiesApi.prototype, "updateLiveActivity")
      .mockResolvedValue({ success: true });
    const endSpy = vi
      .spyOn(generated.LiveActivitiesApi.prototype, "endLiveActivity")
      .mockResolvedValue({ success: true });

    const client = new ActivitySmith({ apiKey: "test" });
    const startPayload = {
      content_state: {
        title: "Deploy",
        number_of_steps: 4,
        current_step: 1,
        type: "segmented_progress",
      },
    };

    await client.liveActivities.start(startPayload);
    await client.liveActivities.update({
      activity_id: "act-1",
      content_state: { title: "Deploy", current_step: 2 },
    });
    await client.liveActivities.end({
      activity_id: "act-1",
      content_state: { title: "Deploy", current_step: 4 },
    });

    expect(startSpy).toHaveBeenCalledWith({ liveActivityStartRequest: startPayload }, undefined);
    expect(updateSpy).toHaveBeenCalledWith(
      {
        liveActivityUpdateRequest: {
          activity_id: "act-1",
          content_state: { title: "Deploy", current_step: 2 },
        },
      },
      undefined,
    );
    expect(endSpy).toHaveBeenCalledWith(
      {
        liveActivityEndRequest: {
          activity_id: "act-1",
          content_state: { title: "Deploy", current_step: 4 },
        },
      },
      undefined,
    );
  });

  it("maps top-level channels to target.channels for liveActivities.start", async () => {
    const ActivitySmith = require("../dist/src/index.js");
    const generated = require("../dist/generated/index.js");

    const startSpy = vi
      .spyOn(generated.LiveActivitiesApi.prototype, "startLiveActivity")
      .mockResolvedValue({ activity_id: "act-1" });

    const client = new ActivitySmith({ apiKey: "test" });
    await client.liveActivities.start({
      content_state: {
        title: "Deploy",
        number_of_steps: 4,
        current_step: 1,
        type: "segmented_progress",
      },
      channels: ["devs", "ops"],
    });

    expect(startSpy).toHaveBeenCalledWith(
      {
        liveActivityStartRequest: {
          content_state: {
            title: "Deploy",
            number_of_steps: 4,
            current_step: 1,
            type: "segmented_progress",
          },
          target: { channels: ["devs", "ops"] },
        },
      },
      undefined,
    );
  });

  it("passes tags through liveActivities.start", async () => {
    const ActivitySmith = require("../dist/src/index.js");
    const generated = require("../dist/generated/index.js");

    const startSpy = vi
      .spyOn(generated.LiveActivitiesApi.prototype, "startLiveActivity")
      .mockResolvedValue({ activity_id: "act-1" });

    const client = new ActivitySmith({ apiKey: "test" });
    await client.liveActivities.start({
      content_state: {
        title: "Deploy",
        number_of_steps: 4,
        current_step: 1,
        type: "segmented_progress",
      },
      tags: ["user:382", "deployment"],
    });

    expect(startSpy).toHaveBeenCalledWith(
      {
        liveActivityStartRequest: {
          content_state: {
            title: "Deploy",
            number_of_steps: 4,
            current_step: 1,
            type: "segmented_progress",
          },
          tags: ["user:382", "deployment"],
        },
      },
      undefined,
    );
  });

  it("passes through progress content_state without segmented fields", async () => {
    const ActivitySmith = require("../dist/src/index.js");
    const generated = require("../dist/generated/index.js");

    const startSpy = vi
      .spyOn(generated.LiveActivitiesApi.prototype, "startLiveActivity")
      .mockResolvedValue({ activity_id: "act-1" });

    const client = new ActivitySmith({ apiKey: "test" });
    const payload = {
      content_state: {
        title: "Render export",
        subtitle: "encoding frames",
        type: "progress",
        percentage: 67,
        color: "purple",
      },
    };

    await client.liveActivities.start(payload);

    expect(startSpy).toHaveBeenCalledWith({ liveActivityStartRequest: payload }, undefined);
  });

  it("passes through timer content_state fields", async () => {
    const ActivitySmith = require("../dist/src/index.js");
    const generated = require("../dist/generated/index.js");

    const startSpy = vi
      .spyOn(generated.LiveActivitiesApi.prototype, "startLiveActivity")
      .mockResolvedValue({ activity_id: "act-1" });

    const client = new ActivitySmith({ apiKey: "test" });
    const payload = {
      content_state: ActivitySmith.contentState({
        title: "Benchmark Run",
        subtitle: "sampling performance",
        type: ActivitySmith.liveActivityTypes.timer,
        duration_seconds: 300,
        counts_down: true,
        color: "cyan",
      }),
    };

    await client.liveActivities.start(payload);

    expect(payload.content_state).toEqual({
      title: "Benchmark Run",
      subtitle: "sampling performance",
      type: "timer",
      duration_seconds: 300,
      counts_down: true,
      color: "cyan",
    });
    expect(startSpy).toHaveBeenCalledWith({ liveActivityStartRequest: payload }, undefined);
  });

  it("passes through stats content_state with metric accent colors", async () => {
    const ActivitySmith = require("../dist/src/index.js");
    const generated = require("../dist/generated/index.js");

    const startSpy = vi
      .spyOn(generated.LiveActivitiesApi.prototype, "startLiveActivity")
      .mockResolvedValue({ activity_id: "act-1" });

    const client = new ActivitySmith({ apiKey: "test" });
    const payload = {
      content_state: {
        title: "Sales",
        subtitle: "last hour",
        type: ActivitySmith.liveActivityTypes.stats,
        metrics: [
          { label: "Revenue", value: "$2430", color: "blue" },
          { label: "Orders", value: "37", color: "green" },
          { label: "Conversion", value: "4.8%", color: "magenta" },
        ],
      },
    };

    await client.liveActivities.start(payload);

    expect(startSpy).toHaveBeenCalledWith({ liveActivityStartRequest: payload }, undefined);
  });

  it("passes through alert content_state with icon and badge colors", async () => {
    const ActivitySmith = require("../dist/src/index.js");
    const generated = require("../dist/generated/index.js");

    const streamSpy = vi
      .spyOn(generated.LiveActivitiesApi.prototype, "reconcileLiveActivityStream")
      .mockResolvedValue({ operation: "started", stream_key: "customer-ops" });

    const client = new ActivitySmith({ apiKey: "test" });
    const payload = {
      content_state: ActivitySmith.contentState({
        title: "Reactivation",
        message: "Lumen came back after 2 weeks",
        type: ActivitySmith.liveActivityTypes.alert,
        color: "red",
        icon: ActivitySmith.alertIcon("cloud.sun", { color: "yellow" }),
        badge: ActivitySmith.alertBadge("Customer", { color: "magenta" }),
      }),
    };

    await client.liveActivities.stream("customer-ops", payload);

    expect(streamSpy).toHaveBeenCalledWith(
      {
        streamKey: "customer-ops",
        liveActivityStreamRequest: {
          content_state: {
            title: "Reactivation",
            message: "Lumen came back after 2 weeks",
            type: ActivitySmith.liveActivityTypes.alert,
            color: "red",
            icon: { symbol: "cloud.sun", color: "yellow" },
            badge: { title: "Customer", color: "magenta" },
          },
        },
      },
      undefined,
    );
  });

  it("passes through icon and badge on non-alert live activity types", async () => {
    const ActivitySmith = require("../dist/src/index.js");
    const generated = require("../dist/generated/index.js");

    const streamSpy = vi
      .spyOn(generated.LiveActivitiesApi.prototype, "reconcileLiveActivityStream")
      .mockResolvedValue({ operation: "started", stream_key: "prod-web-1" });

    const client = new ActivitySmith({ apiKey: "test" });
    await client.liveActivities.stream("prod-web-1", {
      content_state: ActivitySmith.contentState({
        title: "Server Health",
        subtitle: "prod-web-1",
        type: ActivitySmith.liveActivityTypes.metrics,
        icon: ActivitySmith.alertIcon("server.rack", { color: "blue" }),
        metrics: [{ label: "CPU", value: 18, unit: "%" }],
      }),
    });
    await client.liveActivities.stream("nightly-database-backup", {
      content_state: ActivitySmith.contentState({
        title: "Nightly Database Backup",
        subtitle: "verify restore",
        type: ActivitySmith.liveActivityTypes.progress,
        badge: ActivitySmith.alertBadge("S3", { color: "cyan" }),
        percentage: 62,
      }),
    });

    expect(streamSpy).toHaveBeenNthCalledWith(
      1,
      {
        streamKey: "prod-web-1",
        liveActivityStreamRequest: {
          content_state: {
            title: "Server Health",
            subtitle: "prod-web-1",
            type: ActivitySmith.liveActivityTypes.metrics,
            icon: { symbol: "server.rack", color: "blue" },
            metrics: [{ label: "CPU", value: 18, unit: "%" }],
          },
        },
      },
      undefined,
    );
    expect(streamSpy).toHaveBeenNthCalledWith(
      2,
      {
        streamKey: "nightly-database-backup",
        liveActivityStreamRequest: {
          content_state: {
            title: "Nightly Database Backup",
            subtitle: "verify restore",
            type: ActivitySmith.liveActivityTypes.progress,
            badge: { title: "S3", color: "cyan" },
            percentage: 62,
          },
        },
      },
      undefined,
    );
  });

  it("wraps live activity stream payloads for short methods", async () => {
    const ActivitySmith = require("../dist/src/index.js");
    const generated = require("../dist/generated/index.js");

    const streamSpy = vi
      .spyOn(generated.LiveActivitiesApi.prototype, "reconcileLiveActivityStream")
      .mockResolvedValue({ operation: "started", stream_key: "prod-web-1" });
    const endStreamSpy = vi
      .spyOn(generated.LiveActivitiesApi.prototype, "endLiveActivityStream")
      .mockResolvedValue({ operation: "ended", stream_key: "prod-web-1" });

    const client = new ActivitySmith({ apiKey: "test" });
    await client.liveActivities.stream("prod-web-1", {
      content_state: {
        title: "Server Health",
        subtitle: "prod-web-1",
        type: "metrics",
        metrics: [
          { label: "CPU", value: 9, unit: "%" },
          { label: "MEM", value: 45, unit: "%" },
        ],
      },
      channels: ["ops"],
    });
    await client.liveActivities.endStream("prod-web-1");

    expect(streamSpy).toHaveBeenCalledWith(
      {
        streamKey: "prod-web-1",
        liveActivityStreamRequest: {
          content_state: {
            title: "Server Health",
            subtitle: "prod-web-1",
            type: "metrics",
            metrics: [
              { label: "CPU", value: 9, unit: "%" },
              { label: "MEM", value: 45, unit: "%" },
            ],
          },
          target: { channels: ["ops"] },
        },
      },
      undefined,
    );
    expect(endStreamSpy).toHaveBeenCalledWith({ streamKey: "prod-web-1" }, undefined);
  });

  it("passes tags through liveActivities.stream", async () => {
    const ActivitySmith = require("../dist/src/index.js");
    const generated = require("../dist/generated/index.js");

    const streamSpy = vi
      .spyOn(generated.LiveActivitiesApi.prototype, "reconcileLiveActivityStream")
      .mockResolvedValue({ operation: "started", stream_key: "prod-web-1" });

    const client = new ActivitySmith({ apiKey: "test" });
    await client.liveActivities.stream("prod-web-1", {
      content_state: {
        title: "Server Health",
        type: "metrics",
        metrics: [{ label: "CPU", value: 9, unit: "%" }],
      },
      tags: ["user:382", "environment:production"],
    });

    expect(streamSpy).toHaveBeenCalledWith(
      {
        streamKey: "prod-web-1",
        liveActivityStreamRequest: {
          content_state: {
            title: "Server Health",
            type: "metrics",
            metrics: [{ label: "CPU", value: 9, unit: "%" }],
          },
          tags: ["user:382", "environment:production"],
        },
      },
      undefined,
    );
  });

  it("keeps long stream aliases working", async () => {
    const ActivitySmith = require("../dist/src/index.js");
    const generated = require("../dist/generated/index.js");

    const streamSpy = vi
      .spyOn(generated.LiveActivitiesApi.prototype, "reconcileLiveActivityStream")
      .mockResolvedValue({ operation: "started", stream_key: "prod-web-1" });

    const client = new ActivitySmith({ apiKey: "test" });
    const request = {
      streamKey: "prod-web-1",
      liveActivityStreamRequest: {
        content_state: {
          title: "Server Health",
          subtitle: "prod-web-1",
          type: "metrics",
          metrics: [{ label: "CPU", value: 9, unit: "%" }],
        },
      },
    };

    await client.liveActivities.reconcileLiveActivityStream(request);
    expect(streamSpy).toHaveBeenCalledWith(request);
  });

  it("passes through live activity actions for short methods", async () => {
    const ActivitySmith = require("../dist/src/index.js");
    const generated = require("../dist/generated/index.js");

    const startSpy = vi
      .spyOn(generated.LiveActivitiesApi.prototype, "startLiveActivity")
      .mockResolvedValue({ activity_id: "act-1" });
    const updateSpy = vi
      .spyOn(generated.LiveActivitiesApi.prototype, "updateLiveActivity")
      .mockResolvedValue({ success: true });
    const endSpy = vi
      .spyOn(generated.LiveActivitiesApi.prototype, "endLiveActivity")
      .mockResolvedValue({ success: true });

    const client = new ActivitySmith({ apiKey: "test" });

    const startPayload = {
      content_state: {
        title: "Deploying payments-api",
        subtitle: "Running database migrations",
        number_of_steps: 5,
        current_step: 3,
        type: "segmented_progress",
      },
      action: {
        title: "Open Workflow",
        type: "open_url",
        url: "shortcuts://run-shortcut?name=Deploy%20Status",
      },
      secondary_action: {
        title: "Deny",
        type: "webhook",
        url: "https://ops.example.com/hooks/deploy/deny",
        method: "POST",
      },
    };

    const updatePayload = {
      activity_id: "act-1",
      content_state: {
        title: "Reindexing product search",
        subtitle: "Shard 7 of 12",
        number_of_steps: 12,
        current_step: 7,
      },
      action: {
        title: "Pause Reindex",
        type: "webhook",
        url: "https://ops.example.com/hooks/search/reindex/pause",
        method: "POST",
        body: { job_id: "reindex-2026-03-19" },
      },
      secondary_action: {
        title: "Open Runbook",
        type: "open_url",
        url: "https://ops.example.com/runbooks/search-reindex",
      },
    };

    const endPayload = {
      activity_id: "act-1",
      content_state: {
        title: "Deploying payments-api",
        subtitle: "Production rollout complete",
        number_of_steps: 5,
        current_step: 5,
      },
      action: {
        title: "Open Workflow",
        type: "open_url",
        url: "shortcuts://run-shortcut?name=Deploy%20Status",
      },
      secondary_action: {
        title: "Archive",
        type: "webhook",
        url: "https://ops.example.com/hooks/deploy/archive",
      },
    };

    await client.liveActivities.start(startPayload);
    await client.liveActivities.update(updatePayload);
    await client.liveActivities.end(endPayload);

    expect(startSpy).toHaveBeenCalledWith({ liveActivityStartRequest: startPayload }, undefined);
    expect(updateSpy).toHaveBeenCalledWith({ liveActivityUpdateRequest: updatePayload }, undefined);
    expect(endSpy).toHaveBeenCalledWith({ liveActivityEndRequest: endPayload }, undefined);
  });

  it("keeps long live activity aliases working", async () => {
    const ActivitySmith = require("../dist/src/index.js");
    const generated = require("../dist/generated/index.js");

    const startSpy = vi
      .spyOn(generated.LiveActivitiesApi.prototype, "startLiveActivity")
      .mockResolvedValue({ activity_id: "act-1" });

    const client = new ActivitySmith({ apiKey: "test" });
    const request = {
      liveActivityStartRequest: {
        content_state: {
          title: "Deploy",
          number_of_steps: 4,
          current_step: 1,
          type: "segmented_progress",
        },
      },
    };

    await client.liveActivities.startLiveActivity(request);
    expect(startSpy).toHaveBeenCalledWith(request);
  });

  it("wraps metric values for metrics.update", async () => {
    const ActivitySmith = require("../dist/src/index.js");
    const generated = require("../dist/generated/index.js");

    const updateSpy = vi
      .spyOn(generated.MetricsApi.prototype, "updateMetricValue")
      .mockResolvedValue({ metric: { key: "deploy.success_rate", latest_value: 99.9 } });

    const client = new ActivitySmith({ apiKey: "test" });

    await client.metrics.update("deploy.success_rate", 99.9, {
      timestamp: "2026-05-03T12:30:00.000Z",
    });
    await client.metrics.update("prod.status", { value: "healthy" });

    expect(updateSpy).toHaveBeenNthCalledWith(
      1,
      {
        key: "deploy.success_rate",
        metricValueUpdateRequest: {
          value: 99.9,
          timestamp: "2026-05-03T12:30:00.000Z",
        },
      },
      undefined,
    );
    expect(updateSpy).toHaveBeenNthCalledWith(
      2,
      {
        key: "prod.status",
        metricValueUpdateRequest: { value: "healthy" },
      },
      undefined,
    );
  });

  it("wraps metric definitions for metrics.create", async () => {
    const ActivitySmith = require("../dist/src/index.js");
    const generated = require("../dist/generated/index.js");

    const upsertSpy = vi
      .spyOn(generated.MetricsApi.prototype, "upsertMetric")
      .mockResolvedValue({ metric: { key: "mrr", format: "currency" } });

    const client = new ActivitySmith({ apiKey: "test" });

    await client.metrics.create("mrr", { label: "MRR", format: "currency", currency_code: "USD" });
    await client.metrics.create("deploy.success_rate");

    expect(upsertSpy).toHaveBeenNthCalledWith(
      1,
      {
        key: "mrr",
        metricUpsertRequest: { label: "MRR", format: "currency", currency_code: "USD" },
      },
      undefined,
    );
    expect(upsertSpy).toHaveBeenNthCalledWith(2, { key: "deploy.success_rate" }, undefined);
  });

  it("sends metrics.create as PUT /metrics/{key}", async () => {
    const ActivitySmith = require("../dist/src/index.js");
    let request;
    vi.stubGlobal("fetch", async (url, init) => {
      request = { url: String(url), method: init.method, body: init.body ? JSON.parse(init.body) : undefined };
      return new Response(
        JSON.stringify({
          metric: {
            public_id: "abc",
            key: "latency",
            label: "Latency",
            format: "unit",
            currency_code: null,
            unit: "ms",
            unit_spacing: "space",
            latest_value: null,
            latest_value_at: null,
            created_at: "2026-10-26T09:00:00.000Z",
            updated_at: "2026-10-26T09:00:00.000Z",
          },
        }),
        { status: 201, headers: { "Content-Type": "application/json" } },
      );
    });

    try {
      const client = new ActivitySmith({ apiKey: "test" });
      const response = await client.metrics.create("latency", { format: "unit", unit: "ms", unit_spacing: "space" });

      expect(request).toEqual({
        url: "https://activitysmith.com/api/metrics/latency",
        method: "PUT",
        body: { format: "unit", unit: "ms", unit_spacing: "space" },
      });
      expect(response.metric.unit).toBe("ms");
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it("sends devices.list as GET /account/devices", async () => {
    const ActivitySmith = require("../dist/src/index.js");
    const requests = [];
    vi.stubGlobal("fetch", async (url, init) => {
      const parsed = new URL(String(url));
      requests.push({
        path: parsed.pathname,
        query: Object.fromEntries(parsed.searchParams),
        method: init.method,
        body: init.body,
      });
      return new Response(
        JSON.stringify({
          devices: [
            {
              user_email: "owner@example.com",
              device_id: "dev_1",
              device_type: "ios",
              is_active: true,
              token_status: { push: true, start_live_activity: true },
              app_version: "1.17.0",
              device_name: "iPhone",
              system_name: "iOS",
              system_version: "27.0",
              created_at: "2026-11-01T09:00:00.000Z",
              updated_at: "2026-11-07T09:00:00.000Z",
            },
          ],
          meta: { total: 1, limit: 50, offset: 0, has_more: false, next_offset: null, include_inactive: false },
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      );
    });

    try {
      const client = new ActivitySmith({ apiKey: "test" });
      const response = await client.devices.list();
      await client.devices.list({ includeInactive: true, limit: 10 });
      await client.devices.list({ offset: 20 });
      await client.devices.listAccountDevices({ includeInactive: false });

      expect(requests).toEqual([
        { path: "/api/account/devices", query: {}, method: "GET", body: undefined },
        { path: "/api/account/devices", query: { include_inactive: "true", limit: "10" }, method: "GET", body: undefined },
        { path: "/api/account/devices", query: { offset: "20" }, method: "GET", body: undefined },
        { path: "/api/account/devices", query: { include_inactive: "false" }, method: "GET", body: undefined },
      ]);
      expect(response.devices[0].device_name).toBe("iPhone");
      expect(response.meta.next_offset).toBeNull();
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it("runs the dismissal, devices, and metrics doc examples", async () => {
    const ActivitySmith = require("../dist/src/index.js");
    const requests = [];
    vi.stubGlobal("fetch", async (url, init) => {
      const parsed = new URL(String(url));
      const path = parsed.pathname.replace(/^\/api/, "");
      requests.push(`${init.method} ${path}${parsed.search}`);
      const json = (body, status = 200) =>
        new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

      if (init.method === "POST" && path === "/push-notification") {
        return json({ success: true, notification_id: "pn_123", devices_notified: 1, users_notified: 1 });
      }
      if (init.method === "POST" && path === "/push-notification/pn_123/dismiss") {
        return json({ success: true, notification_id: "pn_123", dismissed_at: "2026-11-07T09:00:00.000Z" });
      }
      if (init.method === "GET" && path === "/account/devices") {
        return json({
          devices: [
            {
              user_email: "owner@example.com",
              device_id: "dev_1",
              device_type: "ios",
              is_active: true,
              token_status: { push: true },
              app_version: "1.17.0",
              device_name: "Adam's iPhone",
              system_name: "iOS",
              system_version: "27.0",
              created_at: null,
              updated_at: null,
            },
          ],
          meta: { total: 1, limit: 50, offset: 0, has_more: false, next_offset: null, include_inactive: false },
        });
      }
      if (init.method === "PUT" && path === "/metrics/mrr") {
        return json({ metric: { key: "mrr", label: "MRR", format: "currency", currency_code: "USD" } }, 201);
      }
      if (init.method === "POST" && path === "/metrics/mrr/value") {
        return json({ metric: { key: "mrr", latest_value: 12450 } });
      }
      throw new Error(`unexpected request ${init.method} ${url}`);
    });
    const log = vi.spyOn(console, "log").mockImplementation(() => {});

    try {
      const activitysmith = new ActivitySmith({ apiKey: "test" });

      const sent = await activitysmith.notifications.send({ title: "🙋 Agent needs your input", message: "Approve the database migration?" });
      await activitysmith.notifications.dismiss(sent.notification_id);
      const { devices } = await activitysmith.devices.list();
      for (const device of devices) { console.log(device.device_name, device.system_name, device.is_active); }
      await activitysmith.devices.list({ includeInactive: true });
      await activitysmith.metrics.create("mrr", { label: "MRR", format: "currency", currency_code: "USD" });
      await activitysmith.metrics.update("mrr", 12450);

      expect(log).toHaveBeenCalledWith("Adam's iPhone", "iOS", true);
      expect(requests).toEqual([
        "POST /push-notification",
        "POST /push-notification/pn_123/dismiss",
        "GET /account/devices",
        "GET /account/devices?include_inactive=true",
        "PUT /metrics/mrr",
        "POST /metrics/mrr/value",
      ]);
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it("keeps long metric aliases working", async () => {
    const ActivitySmith = require("../dist/src/index.js");
    const generated = require("../dist/generated/index.js");

    const updateSpy = vi
      .spyOn(generated.MetricsApi.prototype, "updateMetricValue")
      .mockResolvedValue({ metric: { key: "deploy.success_rate", latest_value: 42 } });

    const client = new ActivitySmith({ apiKey: "test" });
    const request = {
      key: "deploy.success_rate",
      metricValueUpdateRequest: { value: 42 },
    };

    await client.metrics.updateMetricValue(request);
    expect(updateSpy).toHaveBeenCalledWith(request, undefined);
  });
});


describe("legacy Tags serialization", () => {
  afterEach(() => vi.unstubAllGlobals());
  for (const method of ["update", "end"]) {
    for (const tags of [undefined, ["billing"], []]) {
      it(`${method} serializes Tags ${JSON.stringify(tags)}`, async () => {
        const ActivitySmith = require("../dist/src/index.js");
        let body;
        vi.stubGlobal("fetch", async (_url, init) => {
          body = JSON.parse(init.body);
          return new Response(JSON.stringify({success: true}), {status: 200, headers: {"Content-Type": "application/json"}});
        });
        const client = new ActivitySmith({ apiKey: "test" });
        await client.liveActivities[method]({activity_id: "activity-1", content_state: {title: "Job"}, tags});
        expect(Object.hasOwn(body, "tags")).toBe(tags !== undefined);
        expect(body.tags).toEqual(tags);
      });
    }
  }
});


describe("Metadata serialization", () => {
  afterEach(() => vi.unstubAllGlobals());
  for (const method of ["send", "start", "update", "end", "stream", "endStream"]) {
    for (const metadata of [undefined, {}, { order: "382", ready: false, count: 0, empty: "", ratio: 1.25 }]) {
      it(`${method} preserves Metadata ${JSON.stringify(metadata)}`, async () => {
        const ActivitySmith = require("../dist/src/index.js");
        let body;
        vi.stubGlobal("fetch", async (_url, init) => {
          body = JSON.parse(init.body);
          return new Response(JSON.stringify({success: true}), {status: 200, headers: {"Content-Type": "application/json"}});
        });
        const client = new ActivitySmith({apiKey: "test"});
        if (method === "send") await client.notifications.send({title: "Job", metadata});
        else {
          const request = {activity_id: "activity-1", content_state: {title: "Job"}, metadata};
          if (method === "stream" || method === "endStream") await client.liveActivities[method]("job", request);
          else await client.liveActivities[method](request);
        }
        expect(Object.hasOwn(body, "metadata")).toBe(metadata !== undefined);
        expect(body.metadata).toEqual(metadata);
        expect(body.content_state?.metadata).toBeUndefined();
      });
    }
  }
});


describe("External URLs and final stream fields", () => {
  afterEach(() => vi.unstubAllGlobals());
  it("preserves custom destinations and explicit empty final history fields", async () => {
    const ActivitySmith = require("../dist/src/index.js");
    let body;
    vi.stubGlobal("fetch", async (_url, init) => {
      body = JSON.parse(init.body);
      return new Response(JSON.stringify({success:true}), {status:200, headers:{"Content-Type":"application/json"}});
    });
    const client = new ActivitySmith({apiKey:"test"});
    for (const url of ["http://example.com", "https://example.com", "shortcuts://run-shortcut?name=Test", "spotify://", "spotify:track:123"]) {
      await client.notifications.send({title:"Job",redirection:url,actions:[{title:"Open",type:"open_url",url}]});
      expect(body.redirection).toBe(url); expect(body.actions[0].url).toBe(url);
    }
    for (const tags of [undefined, [], ["finished"]]) {
      await client.liveActivities.endStream("job", {tags, metadata:{}});
      expect(body.tags).toEqual(tags); expect(body.metadata).toEqual({});
    }
  });
});


describe("Push Notification icons and interruption levels", () => {
  afterEach(() => vi.unstubAllGlobals());

  async function sentBody(request) {
    const ActivitySmith = require("../dist/src/index.js");
    let body;
    vi.stubGlobal("fetch", async (_url, init) => {
      body = JSON.parse(init.body);
      return new Response(JSON.stringify({success: true}), {status: 200, headers: {"Content-Type": "application/json"}});
    });
    await new ActivitySmith({apiKey: "test"}).notifications.send(request);
    return body;
  }

  it("serializes a custom icon URL", async () => {
    const body = await sentBody({title: "New Download", icon: "https://cdn.example.com/avatar.png"});
    expect(body.icon).toBe("https://cdn.example.com/avatar.png");
  });

  for (const level of ["passive", "active", "time-sensitive"]) {
    it(`serializes interruption_level ${level}`, async () => {
      const body = await sentBody({title: "Deploy", interruption_level: level});
      expect(body.interruption_level).toBe(level);
    });
  }

  it("omits interruption_level when not set", async () => {
    const body = await sentBody({title: "Deploy"});
    expect(Object.hasOwn(body, "interruption_level")).toBe(false);
  });

  it("exposes interruption level constants", () => {
    const ActivitySmith = require("../dist/src/index.js");
    expect(ActivitySmith.pushInterruptionLevels).toEqual({
      passive: "passive",
      active: "active",
      timeSensitive: "time-sensitive",
    });
  });

  for (const level of ["critical", "timeSensitive", "default"]) {
    it(`rejects unsupported interruption_level ${level}`, () => {
      const ActivitySmith = require("../dist/src/index.js");
      const client = new ActivitySmith({apiKey: "test"});
      expect(() => client.notifications.send({title: "Outage", interruption_level: level}))
        .toThrow("ActivitySmith: interruption_level must be passive, active, or time-sensitive");
    });
  }
});


describe("Sound serialization", () => {
  afterEach(() => vi.unstubAllGlobals());

  const longAliases = {
    send: (client, request) => client.notifications.sendPushNotification({pushNotificationRequest: request}),
    start: (client, request) => client.liveActivities.startLiveActivity({liveActivityStartRequest: request}),
    update: (client, request) => client.liveActivities.updateLiveActivity({liveActivityUpdateRequest: request}),
    end: (client, request) => client.liveActivities.endLiveActivity({liveActivityEndRequest: request}),
    stream: (client, request) => client.liveActivities.reconcileLiveActivityStream({streamKey: "job", liveActivityStreamRequest: request}),
    endStream: (client, request) => client.liveActivities.endLiveActivityStream({streamKey: "job", liveActivityStreamDeleteRequest: request}),
  };

  for (const method of ["send", "start", "update", "end", "stream", "endStream"]) {
    for (const sound of [undefined, "chime", "default", "none"]) {
      for (const form of ["short", "long"]) {
        it(`${method} (${form}) serializes sound ${JSON.stringify(sound)}`, async () => {
          const ActivitySmith = require("../dist/src/index.js");
          let body;
          vi.stubGlobal("fetch", async (_url, init) => {
            body = JSON.parse(init.body);
            return new Response(JSON.stringify({success: true}), {status: 200, headers: {"Content-Type": "application/json"}});
          });
          const client = new ActivitySmith({apiKey: "test"});
          const request = method === "send"
            ? {title: "Deploy", sound}
            : {content_state: {title: "Deploy", type: "progress", percentage: 50}, sound};
          if (method === "update" || method === "end") request.activity_id = "activity-1";
          if (form === "long") await longAliases[method](client, request);
          else if (method === "send") await client.notifications.send(request);
          else if (method === "stream" || method === "endStream") await client.liveActivities[method]("job", request);
          else await client.liveActivities[method](request);
          expect(Object.hasOwn(body, "sound")).toBe(sound !== undefined);
          expect(body.sound).toBe(sound);
          expect(body.content_state?.sound).toBeUndefined();
        });
      }
    }
  }
});


describe("Timer window serialization", () => {
  afterEach(() => vi.unstubAllGlobals());

  for (const method of ["start", "update", "stream", "endStream"]) {
    it(`${method} serializes timer_start_at and timer_end_at`, async () => {
      const ActivitySmith = require("../dist/src/index.js");
      let body;
      vi.stubGlobal("fetch", async (_url, init) => {
        body = JSON.parse(init.body);
        return new Response(JSON.stringify({success: true}), {status: 200, headers: {"Content-Type": "application/json"}});
      });
      const client = new ActivitySmith({apiKey: "test"});
      const request = {
        content_state: {
          title: "Nightly backup",
          type: "timer",
          timer_start_at: "2026-11-19T01:00:00Z",
          timer_end_at: "2026-11-19T02:00:00Z",
        },
      };
      if (method === "update") request.activity_id = "activity-1";
      if (method === "stream" || method === "endStream") await client.liveActivities[method]("job", request);
      else await client.liveActivities[method](request);
      expect(body.content_state.timer_start_at).toBe("2026-11-19T01:00:00Z");
      expect(body.content_state.timer_end_at).toBe("2026-11-19T02:00:00Z");
    });
  }
});


describe("Relevance score serialization", () => {
  afterEach(() => vi.unstubAllGlobals());

  for (const method of ["start", "update", "stream"]) {
    for (const relevance_score of [undefined, 0, 80]) {
      it(`${method} serializes relevance_score ${JSON.stringify(relevance_score)}`, async () => {
        const ActivitySmith = require("../dist/src/index.js");
        let body;
        vi.stubGlobal("fetch", async (_url, init) => {
          body = JSON.parse(init.body);
          return new Response(JSON.stringify({success: true}), {status: 200, headers: {"Content-Type": "application/json"}});
        });
        const client = new ActivitySmith({apiKey: "test"});
        const request = {content_state: {title: "Deploy", type: "progress", percentage: 50}, relevance_score};
        if (method === "update") request.activity_id = "activity-1";
        if (method === "stream") await client.liveActivities.stream("job", request);
        else await client.liveActivities[method](request);
        expect(Object.hasOwn(body, "relevance_score")).toBe(relevance_score !== undefined);
        expect(body.relevance_score).toBe(relevance_score);
      });
    }
  }
});
