# ActivitySmith Node.js SDK

[Documentation](https://activitysmith.com/docs/sdks/node)

## Installation

Install the ActivitySmith Node.js SDK with npm:

```bash
npm install activitysmith
```

## Quickstart

1. [Create an API key](https://activitysmith.com/app/keys)
2. Pass the API key as `apiKey` when you create the client.

```js
import ActivitySmith from "activitysmith";

const activitysmith = new ActivitySmith({
  apiKey: process.env.ACTIVITYSMITH_API_KEY,
});
```

## Push Notifications

### Send a Push Notification

Send an immediate notification for a completed task or event.

![Push Notification example for a new subscription event](https://cdn.activitysmith.com/features/new-subscription-push-notification.png)

```js
await activitysmith.notifications.send({
  title: "New subscription 💸",
  message: "Customer upgraded to Pro plan",
});
```

### Custom Push Notification Icons

![Push Notifications with custom icons](https://cdn.activitysmith.com/features/push-notifications-with-custom-icons.png)

Set `icon` to a publicly accessible HTTPS image URL to show a logo or avatar alongside a smaller ActivitySmith app icon. Host the image anywhere, such as on your own website or CDN. With a custom icon, iOS may omit `subtitle` from the notification.

```js
await activitysmith.notifications.send({
  title: "MRR just crossed $10,000 🎉",
  message: "Up 18% this month from 31 new subscriptions.",
  icon: "https://example.com/icons/stripe.png",
});
```

### Rich Push Notifications with Media

![Rich Push Notification with image](https://cdn.activitysmith.com/features/rich-push-notification-with-image-v2.png)

```js
await activitysmith.notifications.send({
  title: "Homepage ready",
  message: "Your agent finished the redesign.",
  media: "https://cdn.example.com/homepage-v2.png",
});
```

Attach images, videos, or audio to your Push Notifications. Press and hold the notification to preview the media.

![Rich Push Notification with audio](https://cdn.activitysmith.com/features/rich-push-notification-with-audio-v2.png)

What will work:

- direct image URL: `.jpg`, `.png`, `.gif`, etc.
- direct audio file URL: `.mp3`, `.m4a`, etc.
- direct video file URL: `.mp4`, `.mov`, etc.
- URL that responds with a proper media `Content-Type`, even if the path has no extension

`media` cannot be combined with `actions`.

### Push Notifications with Redirection

Open a web page, run an iOS Shortcut, or open an app when someone taps the notification. `redirection` supports:

- **HTTP/HTTPS:** Web pages, e.g. `https://example.com`
- **Shortcuts:** Run Jarvis with `shortcuts://run-shortcut?name=Jarvis` <!-- full-width -->
- **App deep links:** Installed apps or specific content within them
  - **Spotify:** A track, e.g. `spotify:track:6rqhFgbbKwnb9MLmUQDhG6`
  - **Termius:** `termius://` to open the app
  - **Claude:** `claude://code` to open the Code tab
  - **ChatGPT:** `chatgpt://` to open the app <!-- Verify ChatGPT URL scheme on iOS before publishing -->

```js
await activitysmith.notifications.send({
  title: "Homepage ready",
  message: "Your agent finished the redesign.",
  redirection: "https://github.com/acme/web/pull/482",
});
```

### Actionable Push Notifications

![Actionable Push Notification with redirection and actions](https://cdn.activitysmith.com/features/actionable-push-notifications-2.png)

`open_url` actions open a web page, run an iOS Shortcut, or open an app when someone taps the button. Supported links:

- **HTTP/HTTPS:** Web pages, e.g. `https://example.com`
- **Shortcuts:** Run Jarvis with `shortcuts://run-shortcut?name=Jarvis` <!-- full-width -->
- **App deep links:** Installed apps or specific content within them
  - **Spotify:** A track, e.g. `spotify:track:6rqhFgbbKwnb9MLmUQDhG6`
  - **Termius:** `termius://` to open the app
  - **Claude:** `claude://code` to open the Code tab
  - **ChatGPT:** `chatgpt://` to open the app <!-- Verify ChatGPT URL scheme on iOS before publishing -->

Webhooks are executed by the ActivitySmith backend and must use HTTPS.

```js
await activitysmith.notifications.send({
  title: "New subscription 💸",
  message: "Customer upgraded to Pro plan",
  actions: [
    {
      title: "Open CRM",
      type: "open_url",
      url: "https://crm.example.com/customers/cus_9f3a1d",
    },
    {
      title: "Chat with Jarvis",
      type: "open_url",
      url: "shortcuts://run-shortcut?name=Jarvis",
    },
    {
      title: "Start Onboarding Workflow",
      type: "webhook",
      url: "https://hooks.example.com/activitysmith/onboarding/start",
      method: "POST",
      body: {
        customer_id: "cus_9f3a1d",
        plan: "pro",
      },
    },
  ],
});
```

### Interruption Levels

![Time Sensitive Push Notification](https://cdn.activitysmith.com/features/time-sensitive-push-notifications-v2.png)

Use `interruption_level` to choose how urgently iOS presents a Push Notification. Omit it for normal delivery. Explicit `active` has the same behavior as the default.

| Value | Behavior |
| --- | --- |
| `passive` | Appears quietly in the notification list, without sound or waking the screen. |
| `active` | Normal delivery, subject to the device's notification settings and Focus. This is the default. |
| `time-sensitive` | Can bypass Scheduled Summary and Focus when the user allows Time Sensitive Notifications for ActivitySmith. |

See Apple's [interruption levels](https://developer.apple.com/documentation/usernotifications/unnotificationinterruptionlevel) for the system behavior.

The SDK also exports these values as `ActivitySmith.pushInterruptionLevels.passive`, `.active`, and `.timeSensitive`.

#### Passive

```js
await activitysmith.notifications.send({
  title: "Daily summary",
  message: "All scheduled jobs completed successfully.",
  interruption_level: "passive",
});
```

#### Active (default)

```js
await activitysmith.notifications.send({
  title: "Deployment complete",
  message: "Your latest changes are live.",
  interruption_level: "active",
});
```

Removing `interruption_level` from this example produces the same delivery behavior.

#### Time Sensitive

```js
await activitysmith.notifications.send({
  title: "🚨 checkout-api is down",
  message: "500 errors on 62% of requests. Customers can't complete payments.",
  interruption_level: "time-sensitive",
});
```

### Push Notification Sounds

Use `sound` to choose the sound a Push Notification plays. Omit it to play the Push Notifications sound picked in the ActivitySmith app under Settings > Sounds.

| Value | Behavior |
| --- | --- |
| `default` | Plays the sound picked on the device. This is the same as omitting `sound`. |
| `none` | Plays no sound. |
| A sound name | Plays one of the sounds bundled with the app: `arrive`, `bell`, `bells`, `bitflip`, `bloom`, `callout`, `chime`, `coin`, `corrupt`, `crest`, `cue`, `ding`, `drop`, `ember`, `emblem`, `flourish`, `glimmer`, `glint`, `glitch`, `lantern`, `nightfall`, `nudge`, `pixel`, `pop`, `signal`, `streak`, `tally`, `wand`, `whoosh`, or `zip`. |

Passive Push Notifications play no sound.

```js
await activitysmith.notifications.send({
  title: "💸 New sale",
  message: "Pro plan, $29/month",
  sound: "coin",
});
```

### Replace a Push Notification

Every send returns a `notification_id`. Pass it to `replace` to update a Push Notification you already sent, for example when an incident you alerted on is resolved. The replacement takes the old notification's place on the Lock Screen and in history instead of stacking a second one. It arrives silently, without sound or waking the screen, and goes to the same recipients as the original.

Omit `metadata` or `tags` to keep their stored values.

```js
const sent = await activitysmith.notifications.send({
  title: "🚨 checkout-api is down",
  message: "500 errors on 62% of requests.",
});

await activitysmith.notifications.replace(sent.notification_id, {
  title: "✅ checkout-api recovered",
  message: "Error rate is back to normal. Incident resolved.",
});
```

### Dismiss a Push Notification

Pass the `notification_id` to `dismiss` when a Push Notification no longer needs attention, for example after you answered an agent's question somewhere else.

Dismissing clears it from the Lock Screen and Notification Center on every device it was sent to. History keeps it.

Devices clear the notification in the background, so it can take a moment.

```js
const sent = await activitysmith.notifications.send({
  title: "🙋 Agent needs your input",
  message: "Approve the database migration?",
});

await activitysmith.notifications.dismiss(sent.notification_id);
```

## Live Activities

Choose the Live Activity type that matches what you want to show:

![Value Live Activity showing revenue with a growth badge](https://cdn.activitysmith.com/features/value-live-activity.png)

**Value**: Show a single value on your Lock Screen, such as revenue, a queue count, or a temperature.

![Stats Live Activity with six labeled sales metrics](https://cdn.activitysmith.com/features/stats-live-activity.png)

**Stats**: Show up to 8 labeled values on your Lock Screen, from revenue and orders to uptime and conversion.

![Alert Live Activity showing a customer reactivation update](https://cdn.activitysmith.com/features/alert-live-activity.png)

**Alert**: Show status updates with a clear message, badge, and icon. When you add an action button, `color` controls the button tint.

![Metrics Live Activity with CPU and memory values](https://cdn.activitysmith.com/features/metrics-live-activity-start.png)

**Metrics**: Track two related values with segmented bars, such as CPU and memory.

![Segmented Progress Live Activity showing a workflow step](https://cdn.activitysmith.com/features/update-live-activity.png)

**Segmented Progress**: Show progress through a known set of steps, like build, test, deploy, and verify.

![Progress Live Activity showing percentage completion](https://cdn.activitysmith.com/features/progress-live-activity.png)

**Progress**: Show percentage progress for jobs that move continuously toward completion.

![Timer Live Activity showing a benchmark run countdown](https://cdn.activitysmith.com/features/timer-live-activity.png)

**Timer**: Count down from a duration, or count up from 00:00 while a job runs.

### Start & Update Live Activity

Use a stable `streamKey` to identify the metric, job, deployment, or system you want to keep visible. The first `stream(...)` call starts the Live Activity. Later calls with the same `streamKey` update it.

> [!WARNING]
> iOS limits how often a Live Activity can update. Short bursts that end, like deployment steps, are fine. If one Live Activity keeps updating more often than every couple of minutes, iOS throttles it until the budget refills, roughly an hour, even though the API still returns `200`. [Learn more](https://activitysmith.com/docs/live-activities#update-frequency-and-ios-limits)

#### Value

![Value Live Activity example](https://cdn.activitysmith.com/features/value-live-activity.png)

```ts
await activitysmith.liveActivities.stream("revenue-today", {
  content_state: ActivitySmith.contentState({
    title: "Revenue",
    type: "value",
    value: "$1,240",
    color: "green",
    icon: ActivitySmith.alertIcon("dollarsign.circle", { color: "green" }),
    badge: ActivitySmith.alertBadge("↑ 18%", { color: "purple" }),
  }),
});
```

Send a string or number in `value`. Strings keep their formatting, including currency symbols, units, and decimal places.

#### Stats

![Stats Live Activity example](https://cdn.activitysmith.com/features/stats-live-activity.png)

```ts
await activitysmith.liveActivities.stream("sales-hourly", {
  content_state: {
    title: "Sales",
    subtitle: "last hour",
    type: "stats",
    metrics: [
      { label: "Revenue", value: "$2430", color: "blue" },
      { label: "Orders", value: "37", color: "green" },
      { label: "Conversion", value: "4.8%", color: "magenta" },
      { label: "Avg Order", value: "$65.68", color: "yellow" },
      { label: "Refunds", value: "$84", color: "red" },
      { label: "New Buyers", value: "18", color: "cyan" },
    ],
  },
});
```

#### Alert

![Alert Live Activity example](https://cdn.activitysmith.com/features/alert-live-activity.png)

```ts
await activitysmith.liveActivities.stream("customer-ops", {
  content_state: ActivitySmith.contentState({
    title: "Reactivation",
    message: "Lumen came back after 2 weeks",
    type: "alert",
    icon: ActivitySmith.alertIcon("cloud.sun", { color: "yellow" }),
    badge: ActivitySmith.alertBadge("Customer", { color: "magenta" }),
  }),
});
```

#### Metrics

![Metrics Live Activity example](https://cdn.activitysmith.com/features/metrics-live-activity-start.png)

```ts
await activitysmith.liveActivities.stream("prod-web-1", {
  content_state: {
    title: "Server Health",
    subtitle: "prod-web-1",
    type: "metrics",
    metrics: [
      { label: "CPU", value: 9, unit: "%" },
      { label: "MEM", value: 45, unit: "%" },
    ],
  },
});
```

#### Segmented Progress

![Segmented Progress Live Activity example](https://cdn.activitysmith.com/features/update-live-activity.png)

```ts
await activitysmith.liveActivities.stream("nightly-backup", {
  content_state: {
    title: "Nightly Backup",
    subtitle: "upload archive",
    type: "segmented_progress",
    number_of_steps: 3,
    current_step: 2,
  },
});
```

#### Progress

![Progress Live Activity example](https://cdn.activitysmith.com/features/progress-live-activity.png)

```ts
await activitysmith.liveActivities.stream("search-reindex", {
  content_state: {
    title: "Search Reindex",
    subtitle: "catalog-v2",
    type: "progress",
    percentage: 42,
  },
});
```

#### Timer

![Timer Live Activity example](https://cdn.activitysmith.com/features/timer-live-activity.png)

```ts
await activitysmith.liveActivities.stream("benchmark-run", {
  content_state: {
    title: "Benchmark Run",
    subtitle: "sampling",
    type: "timer",
    duration_seconds: 300,
    color: "cyan",
  },
});
```

For a countdown, send `duration_seconds`. You can update `title`, `subtitle`, `color`, or any other visible field as the work changes. Leave `duration_seconds` out unless you want to change the timer.

To start at 00:00 and count up, set `counts_down: false` and leave out `duration_seconds`.

To count down to a set time, send `timer_end_at` instead of `duration_seconds`. If the timer started earlier, also send `timer_start_at`. The progress bar then shows the time already gone.

```ts
await activitysmith.liveActivities.stream("nightly-backup", {
  content_state: {
    title: "Nightly Backup",
    subtitle: "uploading archive",
    type: "timer",
    timer_start_at: "2026-11-19T01:00:00Z",
    timer_end_at: "2026-11-19T02:00:00Z",
  },
});
```

### End Live Activity

Call `endStream(...)` with the same `streamKey` to dismiss the Live Activity. You can include final values before it is removed. Set `auto_dismiss_seconds` to dismiss it after a delay in seconds, or `auto_dismiss_minutes` for minutes. Use `0` for immediate dismissal. Seconds take precedence if both are set.

```ts
await activitysmith.liveActivities.endStream("prod-web-1", {
  content_state: {
    title: "Server Health",
    subtitle: "prod-web-1",
    type: "metrics",
    metrics: [
      { label: "CPU", value: 7, unit: "%" },
      { label: "MEM", value: 38, unit: "%" },
    ],
    auto_dismiss_seconds: 30,
  },
});
```

### Icons and Badges

Add more context to Live Activities with icons and badges.

#### Icon

Supported Live Activity types: `value`, `stats`, `alert`, `metrics`, `segmented_progress`, `progress`, and `timer`.

![Metrics Live Activity with an SF Symbol icon on the iPhone Lock Screen](https://cdn.activitysmith.com/features/metrics-live-activity-with-icon.png)

```ts
await activitysmith.liveActivities.stream("prod-web-1", {
  content_state: ActivitySmith.contentState({
    title: "Server Health",
    subtitle: "prod-web-1",
    type: "metrics",
    icon: ActivitySmith.alertIcon("server.rack", { color: "blue" }),
    metrics: [
      { label: "CPU", value: 18, unit: "%" },
      { label: "MEM", value: 42, unit: "%" },
    ],
  }),
});
```

The `icon.symbol` value is an Apple SF Symbol name. Browse the catalog with one of these tools:

- [ActivitySmith app](https://apps.apple.com/us/app/activitysmith/id6752254835) - Open Settings -> SF Symbols to browse 45 hand-picked icons ready to use
- [SF Symbols](https://developer.apple.com/sf-symbols/) - Apple's official macOS app
- [Interactful](https://apps.apple.com/app/interactful/id1528095640) - free third-party iOS app listing all SF Symbols under Foundations -> Iconography

#### Badge

Badges are supported by `value`, `alert`, `segmented_progress`, and `progress` Live Activities.

![Progress Live Activity with a badge on the iPhone Lock Screen](https://cdn.activitysmith.com/features/progress-live-activity-with-badge.png)

```ts
await activitysmith.liveActivities.stream("nightly-database-backup", {
  content_state: ActivitySmith.contentState({
    title: "Nightly Database Backup",
    subtitle: "verify restore",
    type: "progress",
    badge: ActivitySmith.alertBadge("S3", { color: "cyan" }),
    percentage: 62,
  }),
});
```

### Colors

Choose from these colors for the Live Activity accent, including progress bars and action buttons, or apply them to an individual icon or badge:

`lime`, `green`, `cyan`, `blue`, `purple`, `magenta`, `red`, `orange`, `yellow`, `gray`

### Actions

![Metrics Live Activity with action](https://cdn.activitysmith.com/features/metrics-live-activity-action.png)

Live Activities can include an action button.

- `open_url`: Open a web page, run an iOS Shortcut, or open an app
- `webhook`: Trigger a backend GET/POST workflow

#### Open URL action

Open a web page, run an iOS Shortcut, or open an app when someone taps the button. Supported links:

- **HTTP/HTTPS:** Web pages, e.g. `https://example.com`
- **Shortcuts:** Run Jarvis with `shortcuts://run-shortcut?name=Jarvis` <!-- full-width -->
- **App deep links:** Installed apps or specific content within them
  - **Spotify:** A track, e.g. `spotify:track:6rqhFgbbKwnb9MLmUQDhG6`
  - **Termius:** `termius://` to open the app
  - **Claude:** `claude://code` to open the Code tab
  - **ChatGPT:** `chatgpt://` to open the app <!-- Verify ChatGPT URL scheme on iOS before publishing -->

```ts
await activitysmith.liveActivities.stream("prod-web-1", {
  content_state: {
    title: "Server Health",
    subtitle: "prod-web-1",
    type: "metrics",
    metrics: [
      { label: "CPU", value: 76, unit: "%" },
      { label: "MEM", value: 52, unit: "%" },
    ],
  },
  action: {
    title: "Dashboard",
    type: "open_url",
    url: "https://status.example.com/servers/prod-web-1",
  },
});
```

#### Apple Shortcut action

```ts
await activitysmith.liveActivities.stream("prod-web-1", {
  content_state: {
    title: "Server Health",
    subtitle: "prod-web-1",
    type: "metrics",
    metrics: [
      { label: "CPU", value: 76, unit: "%" },
      { label: "MEM", value: 52, unit: "%" },
    ],
  },
  action: {
    title: "Chat with Jarvis",
    type: "open_url",
    url: "shortcuts://run-shortcut?name=Jarvis",
  },
});
```

#### End after the tap

Set `dismiss_after_action` on an `open_url` button to end the Live Activity when someone taps it. The button opens its link, then the Live Activity ends.

```ts
await activitysmith.liveActivities.stream("agent-review", {
  content_state: {
    title: "Review Ready",
    message: "Claude finished the checkout refactor.",
    type: "alert",
    color: "green",
  },
  action: {
    title: "Open Claude",
    type: "open_url",
    url: "claude://code",
    dismiss_after_action: true,
  },
});
```

#### Webhook action

```ts
await activitysmith.liveActivities.stream("search-reindex", {
  content_state: {
    title: "Reindexing product search",
    subtitle: "Shard 7 of 12",
    type: "segmented_progress",
    number_of_steps: 12,
    current_step: 7,
  },
  action: {
    title: "Pause Reindex",
    type: "webhook",
    url: "https://ops.example.com/hooks/search/reindex/pause",
    method: "POST",
    body: {
      job_id: "reindex-2026-03-19",
      requested_by: "activitysmith-node",
    },
  },
});
```

#### Secondary action

![Segmented Progress Live Activity with View Logs and Rollback buttons](https://cdn.activitysmith.com/features/live-activity-guide/secondary-action.png)

Use `secondary_action` when you want a second button beside the primary `action`.

The secondary action button is supported for `value`, `alert`, `segmented_progress`, and `progress` Live Activities. Both buttons use the same `open_url`, `webhook`, and Apple Shortcut payload shapes.

```ts
await activitysmith.liveActivities.stream("deploy-payments-api", {
  content_state: {
    title: "Deploying payments-api",
    subtitle: "Running database migrations",
    type: "segmented_progress",
    number_of_steps: 5,
    current_step: 3,
    color: "blue",
    icon: {
      symbol: "shippingbox",
      color: "purple",
    },
    badge: {
      title: "Prod",
      color: "green",
    },
  },
  action: {
    title: "View Logs",
    type: "open_url",
    url: "https://ci.example.com/deploys/482",
  },
  secondary_action: {
    title: "Rollback",
    type: "webhook",
    url: "https://deploy.example.com/hooks/rollback",
    method: "POST",
    body: {
      service: "payments-api",
      deploy_id: "482",
    },
  },
});
```

### Live Activity Sounds

Starting a Live Activity plays the Live Activities sound picked in the ActivitySmith app. Updates and ends are silent. Set `sound` on a start, update, or end to choose its sound, with the same values as [Push Notification Sounds](#push-notification-sounds). A sound on an update or end plays only while the screen is on. Use it for moments that need attention, such as a failed step.

```ts
await activitysmith.liveActivities.stream("deploy-api", {
  content_state: {
    title: "Deploying API",
    subtitle: "Step 3 failed",
    type: "segmented_progress",
    number_of_steps: 4,
    current_step: 3,
    color: "red",
  },
  sound: "glitch",
});
```

### Live Activity Priority

When several Live Activities run at once, iOS shows one in the Dynamic Island and lists the rest on the Lock Screen. Set `relevance_score` when you start or update a Live Activity to choose the order. Send a number from 0 to 100. Higher numbers show first. Leave it out, and iOS picks the order. The score changes only the order. Every Live Activity is still delivered. A Live Activity keeps its score until you send a new one.

```ts
await activitysmith.liveActivities.stream("deploy-api", {
  content_state: {
    title: "Deploying API",
    subtitle: "Step 2 of 4",
    type: "segmented_progress",
    number_of_steps: 4,
    current_step: 2,
  },
  relevance_score: 90,
});
```

## Lock Screen Widgets

![Lock screen widgets](https://cdn.activitysmith.com/features/lock-screen-widgets.png)

ActivitySmith lets you display any value on your Lock Screen with widgets - SaaS metrics, revenue, signups, uptime, habits, or anything else you want to track. Send a value to a metric key, add a widget to your Lock Screen, and it fetches the latest value automatically.

Use the metric key to update its value. The first value creates the metric.

```ts
await activitysmith.metrics.update("deploy.success_rate", 99.9);
```

String metric values work too.

```ts
await activitysmith.metrics.update("prod.status", "healthy");
```

### Create a metric

Use `create` to set the label and how widgets show the value, such as currency, percent, or a unit. Omitted fields keep their current values, so you can call it every time your app starts.

```ts
await activitysmith.metrics.create("mrr", {
  label: "MRR",
  format: "currency",
  currency_code: "USD",
});

await activitysmith.metrics.update("mrr", 12450);
```

You can also create and edit metrics in the [web app](https://activitysmith.com/app/widgets).

![Create widget metric](https://cdn.activitysmith.com/features/create-widget-metric-v2.png)

## App Icon Badge

![ActivitySmith app icon with an App Icon Badge](https://cdn.activitysmith.com/features/badge-count.png)

Show the number you care about on your ActivitySmith app icon. Track MRR, a customer count, a stock price, or any other value you want to keep in view.

App Icon Badge requires Push Notifications enabled. On your iPhone, open Settings > ActivitySmith > Notifications and turn on Allow Notifications.

### Set or update the badge value

```js
await activitysmith.badgeCount(8333);
```

### Clear the badge

Pass `0` to clear the badge.

```js
await activitysmith.badgeCount(0);
```

## Scheduling

Send a Push Notification or a Live Activity update later instead of right now. ActivitySmith stores the request and sends it at the time you pick, so your script can exit right after it schedules. See [Scheduling](https://activitysmith.com/docs/scheduling) for how scheduled sends work.

### Schedule a Push Notification

Add `send_in_seconds` to send it after a delay:

```js
const scheduled = await activitysmith.notifications.send({
  title: "Standup in 5 minutes",
  send_in_seconds: 300,
});

console.log(scheduled.schedule_id);
```

Nothing is sent yet. The result is the scheduled send. Keep its `schedule_id` to check on it or cancel it.

To send at an exact time, pass `send_at` instead, as a `Date` or an ISO 8601 time with a time zone. Choose a time up to 30 days ahead. Send `send_at` or `send_in_seconds`, not both.

```js
await activitysmith.notifications.send({
  title: "Your trial ends tomorrow",
  send_at: new Date("2027-01-05T09:00:00Z"),
});
```

### Schedule Live Activity Updates

`stream` and `endStream` take the same fields. This starts a 15-minute timer in one minute and ends it 16 minutes from now:

```js
await activitysmith.liveActivities.stream("standup-timer", {
  content_state: {
    title: "Standup",
    type: "timer",
    duration_seconds: 900,
  },
  send_in_seconds: 60,
});

await activitysmith.liveActivities.endStream("standup-timer", {
  send_in_seconds: 960,
});
```

Updates to the same stream go out in order of their send times.

### List and Cancel Scheduled Sends

List what is still waiting:

```js
const { scheduled } = await activitysmith.scheduled.list({ status: "scheduled" });

for (const send of scheduled) {
  console.log(send.schedule_id, send.kind, send.send_at);
}
```

Cancel a scheduled send before it goes out:

```js
await activitysmith.scheduled.cancel("sch_4f2a9c1e7b3d5a8e6c0f1b2d");
```

After it goes out, `get` shows the result, such as the `notification_id` it created:

```js
const send = await activitysmith.scheduled.get("sch_4f2a9c1e7b3d5a8e6c0f1b2d");

console.log(send.status, send.result);
```

## Metadata

Metadata adds extra information to Push Notification and Live Activity details in ActivitySmith. It does not appear in the notification or Live Activity on your device.

```js
await activitysmith.notifications.send({
  title: "New subscription 💸",
  message: "Customer upgraded to Pro plan",
  metadata: {
    customer_id: "382",
    plan: "Pro",
    amount: 29,
    trial: false,
  },
});

await activitysmith.liveActivities.stream("customer-import", {
  content_state: {
    title: "Customer Import",
    type: "progress",
    percentage: 60,
  },
  metadata: {
    job_id: "import-382",
    records: 1200,
  },
});
```

Values can be strings, numbers, or booleans. Metadata supports up to 50 entries and 16 KB of JSON, with keys up to 100 characters and strings up to 4,000 characters. Nested objects, arrays, and null values are not supported.

## Tags

Use `tags` to organize and filter your Push Notification and Live Activity history. Tags are created automatically when you first use them.

```js
await activitysmith.notifications.send({
  title: "New subscription 💸",
  message: "Customer upgraded to Pro plan",
  tags: ["user:382", "billing"],
});
```

When you update or end a Live Activity, omit `tags` to keep existing Tags, supply a list to replace them, or pass `tags: []` to clear them.

```js
await activitysmith.liveActivities.update({
  activity_id: "YOUR_ACTIVITY_ID",
  content_state: { title: "Customer Import", percentage: 60 },
  tags: [],
});
```

## Channels

Use `channels` to target specific team members or devices when sending Push Notifications, Live Activities, or App Icon Badge updates. Omit it for account-wide delivery.

```js
await activitysmith.notifications.send({
  title: "New subscription 💸",
  message: "Customer upgraded to Pro plan",
  channels: ["sales", "customer-success"],
});

await activitysmith.liveActivities.stream("nightly-backup", {
  content_state: {
    title: "Nightly database backup",
    number_of_steps: 3,
    current_step: 1,
    type: "segmented_progress",
  },
  channels: ["ios-builds"],
});

await activitysmith.badgeCount(3, {
  channels: ["sales", "customer-success"],
});
```

To send a Push Notification only to named [team members](https://activitysmith.com/docs/team#send-to-one-team-member), use `users` with the email each one signs in with. It works for Push Notifications only. Do not combine it with `channels`.

```js
await activitysmith.notifications.send({
  title: "Northwind is yours",
  message: "Wants a demo for 25 people.",
  users: ["maria@example.com"],
});
```

## Paired Devices

List the iPhones and iPads paired to your account, for example to check that a device is paired before you send. Active devices come first:

```js
const { devices } = await activitysmith.devices.list();

for (const device of devices) {
  console.log(device.device_name, device.system_name, device.is_active);
}
```

An empty list means no device is paired. Install ActivitySmith on your iPhone, sign in with the same account, and allow notifications. Channel-scoped API keys cannot list devices.

Pass `includeInactive` to also list devices that can no longer receive deliveries:

```js
await activitysmith.devices.list({ includeInactive: true });
```

## Error Handling

SDK calls return promises, so you can wrap API calls with `try/catch`:

```js
try {
  await activitysmith.notifications.send({ title: "Hello" });
} catch (error) {
  console.error(error);
}
```

## Additional Resources

### [NPM Package](https://www.npmjs.com/package/activitysmith)

Install the ActivitySmith Node.js SDK from npm
