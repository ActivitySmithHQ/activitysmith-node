import {
  AppIconBadgesApi,
  Configuration,
  DevicesApi,
  LiveActivitiesApi,
  MetricsApi,
  PushInterruptionLevel,
  PushNotificationsApi,
  SchedulingApi,
} from "../generated/index";
import type {
  LiveActivityStreamDeleteResponse,
  LiveActivityStreamPutResponse,
  ListScheduledSendsKindEnum,
  ListScheduledSendsStatusEnum,
  PushNotificationResponse,
  ScheduledSendAcceptedResponse,
} from "../generated/index";

const SDK_VERSION = "1.20.0";
const SDK_HEADER_NAME = "X-ActivitySmith-SDK";
const DEFAULT_SDK_NAME = "node";
const SDK_HEADER_VALUE = `${DEFAULT_SDK_NAME}-v${SDK_VERSION}`;

export interface ActivitySmithOptions {
  apiKey: string;
  sdk?: {
    name: string;
    version: string;
  };
}

type PushRequestBody = Parameters<PushNotificationsApi["sendPushNotification"]>[0]["pushNotificationRequest"];
type PushSendParameters = Parameters<PushNotificationsApi["sendPushNotification"]>[0];
type PushRawParameters = Parameters<PushNotificationsApi["sendPushNotificationRaw"]>[0];
type SendInitOverrides = Parameters<PushNotificationsApi["sendPushNotification"]>[1];
type PushReplaceRequestBody =
  Parameters<PushNotificationsApi["replacePushNotification"]>[0]["pushNotificationReplaceRequest"];
type PushReplaceParameters = Parameters<PushNotificationsApi["replacePushNotification"]>[0];
type PushDismissParameters = Parameters<PushNotificationsApi["dismissPushNotification"]>[0];
type StartRequestBody = Parameters<LiveActivitiesApi["startLiveActivity"]>[0]["liveActivityStartRequest"];
type UpdateRequestBody = Parameters<LiveActivitiesApi["updateLiveActivity"]>[0]["liveActivityUpdateRequest"];
type EndRequestBody = Parameters<LiveActivitiesApi["endLiveActivity"]>[0]["liveActivityEndRequest"];
type StreamRequestBody =
  Parameters<LiveActivitiesApi["reconcileLiveActivityStream"]>[0]["liveActivityStreamRequest"];
type StreamDeleteRequestBody = NonNullable<
  Parameters<LiveActivitiesApi["endLiveActivityStream"]>[0]["liveActivityStreamDeleteRequest"]
>;
type LiveInitOverrides = Parameters<LiveActivitiesApi["startLiveActivity"]>[1];
type MetricUpdateParameters = Parameters<MetricsApi["updateMetricValue"]>[0];
type MetricRawParameters = Parameters<MetricsApi["updateMetricValueRaw"]>[0];
type MetricUpdateRequestBody = MetricUpdateParameters["metricValueUpdateRequest"];
type MetricValue = MetricUpdateRequestBody["value"];
type MetricUpdateOptions = Omit<MetricUpdateRequestBody, "value">;
type MetricInitOverrides = Parameters<MetricsApi["updateMetricValue"]>[1];
type MetricUpsertParameters = Parameters<MetricsApi["upsertMetric"]>[0];
type MetricUpsertRawParameters = Parameters<MetricsApi["upsertMetricRaw"]>[0];
type MetricDefinition = NonNullable<MetricUpsertParameters["metricUpsertRequest"]>;
type AppIconBadgeRequestBody =
  Parameters<AppIconBadgesApi["updateAppIconBadgeCount"]>[0]["appIconBadgeCountUpdateRequest"];
type DeviceListParameters = NonNullable<Parameters<DevicesApi["listAccountDevices"]>[0]>;
type DeviceListInitOverrides = Parameters<DevicesApi["listAccountDevices"]>[1];
type AppIconBadgeInitOverrides = Parameters<AppIconBadgesApi["updateAppIconBadgeCount"]>[1];
type ChannelTargetInput = { channels?: string[] };
type PushSendRequest = Omit<PushRequestBody, "send_at"> & {
  channels?: string[];
  /** Emails of team members on the account. Only their devices get the Push Notification. Cannot be combined with channels. */
  users?: string[];
  send_at?: string | Date;
};

/** Send later instead of now: `send_at` (a time with a time zone, or a Date) or `send_in_seconds`, not both. */
export type ScheduleTiming =
  | { send_at: string | Date; send_in_seconds?: undefined }
  | { send_in_seconds: number; send_at?: undefined };
type Scheduled<T> = Omit<T, "send_at" | "send_in_seconds"> & ScheduleTiming;
type ScheduledInitOverrides = Parameters<SchedulingApi["listScheduledSends"]>[1];
type ScheduledListParameters = NonNullable<Parameters<SchedulingApi["listScheduledSends"]>[0]>;

export type ScheduledListOptions = {
  /** Only scheduled sends with this status. Use "scheduled" for what is still waiting. */
  status?: ListScheduledSendsStatusEnum | `${ListScheduledSendsStatusEnum}`;
  /** Only this kind of scheduled send. */
  kind?: ListScheduledSendsKindEnum | `${ListScheduledSendsKindEnum}`;
  /** Only updates for this Live Activity stream. */
  streamKey?: string;
  /** Maximum number to return, 1 to 100. */
  limit?: number;
  /** Number to skip, for paging. Use meta.next_offset from the previous page. */
  offset?: number;
};

export type BadgeCountOptions = {
  channels?: string[];
};

export type DeviceListOptions = {
  /** Maximum number of devices to return. */
  limit?: number;
  /** Number of devices to skip, for paging. */
  offset?: number;
  /** Include devices that can no longer receive Push Notifications or Live Activities. */
  includeInactive?: boolean;
};

const LiveActivityTypes = {
  segmentedProgress: "segmented_progress",
  progress: "progress",
  metrics: "metrics",
  stats: "stats",
  alert: "alert",
  timer: "timer",
  value: "value",
} as const;

export type LiveActivityType = (typeof LiveActivityTypes)[keyof typeof LiveActivityTypes];

export type LiveActivityAlertIcon = {
  symbol: string;
  color?: string;
};

export type LiveActivityAlertBadge = {
  title: string;
  color?: string;
};

export type LiveActivityContentState = Record<string, unknown> & {
  title?: string;
  subtitle?: string;
  type?: LiveActivityType | string;
  message?: string;
  value?: string | number;
  icon?: LiveActivityAlertIcon;
  badge?: LiveActivityAlertBadge;
  color?: string;
  duration_seconds?: number;
  counts_down?: boolean;
  timer_start_at?: string;
  timer_end_at?: string;
};

type LiveActivityAlertIconOptions = {
  color?: string;
};

type LiveActivityAlertBadgeOptions = {
  color?: string;
};

type LiveStartSendRequest = Omit<StartRequestBody, "content_state"> & {
  content_state: LiveActivityContentState;
  channels?: string[];
};
type LiveUpdateSendRequest = Omit<UpdateRequestBody, "content_state"> & {
  content_state: LiveActivityContentState;
};
type LiveEndSendRequest = Omit<EndRequestBody, "content_state"> & {
  content_state: LiveActivityContentState;
};
type LiveStreamSendRequest = Omit<StreamRequestBody, "content_state" | "send_at"> & {
  content_state: LiveActivityContentState;
  channels?: string[];
  send_at?: string | Date;
};
type LiveStreamDeleteSendRequest = Omit<StreamDeleteRequestBody, "content_state" | "send_at"> & {
  content_state?: LiveActivityContentState;
  send_at?: string | Date;
};

function withTargetChannels<T extends object>(
  request: T & { target?: ChannelTargetInput; channels?: string[] },
): T {
  const channels = request.channels;
  if (!channels || channels.length === 0 || request.target) {
    const { channels: _ignored, ...rest } = request;
    return rest as T;
  }

  const { channels: _ignored, ...rest } = request;
  return {
    ...rest,
    target: { channels },
  } as T;
}

function withTargetUsers<T extends object>(request: T & { target?: object; users?: string[] }): T {
  const { users, ...rest } = request;
  if (!users || users.length === 0 || request.target) {
    return rest as T;
  }

  return {
    ...rest,
    target: { users },
  } as T;
}

function isEmptyList(list: unknown): boolean {
  return Array.isArray(list) && list.length === 0;
}

function hasEntries(list: unknown): boolean {
  return Array.isArray(list) && list.length > 0;
}

function assertSingleAudience(request: {
  channels?: unknown;
  users?: unknown;
  target?: { channels?: unknown; users?: unknown } | null;
}) {
  const target = request.target ?? undefined;
  // An empty users list would otherwise reach the whole account, so it is never dropped.
  if (isEmptyList(request.users) || isEmptyList(target?.users)) {
    throw new Error("ActivitySmith: users must contain at least one email");
  }
  const hasChannels = hasEntries(request.channels) || hasEntries(target?.channels);
  const hasUsers = hasEntries(request.users) || hasEntries(target?.users);
  if (hasChannels && hasUsers) {
    throw new Error("ActivitySmith: send either channels or users, not both");
  }
  // A users shortcut next to an explicit target would be ignored, so refuse it instead.
  if (request.users !== undefined && target !== undefined) {
    throw new Error("ActivitySmith: pass users either as users or inside target, not both");
  }
}

function compactObject<T extends Record<string, unknown>>(value: T): T {
  return Object.fromEntries(
    Object.entries(value).filter(([, entryValue]) => entryValue !== undefined),
  ) as T;
}

function sdkHeaderValue(sdk: ActivitySmithOptions["sdk"]): string {
  if (!sdk) {
    return SDK_HEADER_VALUE;
  }

  const name = sdk.name.trim().toLowerCase();
  const version = sdk.version.trim();

  if (!/^[a-z][a-z0-9]*$/.test(name)) {
    throw new Error("ActivitySmith: sdk.name must start with a letter and contain only letters and numbers");
  }
  if (!version) {
    throw new Error("ActivitySmith: sdk.version is required");
  }

  return `${name}-v${version}`;
}

function contentState(value: LiveActivityContentState): LiveActivityContentState {
  return compactObject(value);
}

function alertIcon(
  symbol: string,
  options: LiveActivityAlertIconOptions = {},
): LiveActivityAlertIcon {
  return compactObject({ symbol, color: options.color });
}

function alertBadge(
  title: string,
  options: LiveActivityAlertBadgeOptions = {},
): LiveActivityAlertBadge {
  return compactObject({ title, color: options.color });
}

function hasMediaValue(media: unknown): boolean {
  if (typeof media === "string") {
    return media.trim().length > 0;
  }

  return media !== null && media !== undefined;
}

function hasActionsValue(actions: unknown): boolean {
  if (Array.isArray(actions)) {
    return actions.length > 0;
  }

  return actions !== null && actions !== undefined;
}

const PUSH_INTERRUPTION_LEVELS: readonly string[] = Object.values(PushInterruptionLevel);

function assertValidPushRequest(request: {
  media?: unknown;
  actions?: unknown;
  interruption_level?: unknown;
  target?: { channels?: unknown; users?: unknown } | null;
}) {
  assertSingleAudience(request);
  if (request.interruption_level !== undefined && !PUSH_INTERRUPTION_LEVELS.includes(request.interruption_level as string)) {
    throw new Error("ActivitySmith: interruption_level must be passive, active, or time-sensitive");
  }
  if (hasMediaValue(request.media) && hasActionsValue(request.actions)) {
    throw new Error("ActivitySmith: media cannot be combined with actions");
  }
}

function withScheduleTiming<T extends { send_at?: string | Date; send_in_seconds?: number }>(
  request: T,
): Omit<T, "send_at"> & { send_at?: string } {
  const { send_at: sendAt, send_in_seconds: sendInSeconds } = request;
  if (sendAt !== undefined && sendInSeconds !== undefined) {
    throw new Error("ActivitySmith: send either send_at or send_in_seconds, not both");
  }
  if (!(sendAt instanceof Date)) {
    return request as Omit<T, "send_at"> & { send_at?: string };
  }
  if (Number.isNaN(sendAt.getTime())) {
    throw new Error("ActivitySmith: send_at is not a valid date");
  }
  return { ...request, send_at: sendAt.toISOString() };
}

function toMetricUpdateRequest(
  valueOrRequest: MetricValue | MetricUpdateRequestBody,
  options?: MetricUpdateOptions,
): MetricUpdateRequestBody {
  if (
    typeof valueOrRequest === "object" &&
    valueOrRequest !== null &&
    "value" in valueOrRequest
  ) {
    return {
      ...valueOrRequest,
      ...options,
    };
  }

  return {
    value: valueOrRequest as MetricValue,
    ...options,
  };
}

export class NotificationsResource {
  private readonly api: PushNotificationsApi;

  constructor(api: PushNotificationsApi) {
    this.api = api;
  }

  /**
   * Sends a Push Notification. With send_at or send_in_seconds it is scheduled instead:
   * the result is the scheduled send, with its schedule_id, and nothing is sent yet.
   * Pass users (team member emails) to send it only to those people, or channels to send it
   * only to those channels; not both.
   */
  send(request: Scheduled<PushSendRequest>, initOverrides?: SendInitOverrides): Promise<ScheduledSendAcceptedResponse>;
  send(request: PushSendRequest, initOverrides?: SendInitOverrides): Promise<PushNotificationResponse>;
  send(
    request: PushSendRequest,
    initOverrides?: SendInitOverrides,
  ): Promise<PushNotificationResponse | ScheduledSendAcceptedResponse> {
    assertSingleAudience(request);
    const normalized = withScheduleTiming(withTargetUsers(withTargetChannels(request))) as PushRequestBody;
    assertValidPushRequest(normalized);

    // A scheduled request returns 202 with the scheduled send; the generated client passes its JSON through.
    return this.api.sendPushNotification(
      { pushNotificationRequest: normalized },
      initOverrides,
    ) as Promise<PushNotificationResponse | ScheduledSendAcceptedResponse>;
  }

  /**
   * Silently replaces a sent Push Notification, using the notification_id returned by send().
   * The replacement takes the original's place on the Lock Screen and in history.
   */
  replace(notificationId: string, request: PushReplaceRequestBody, initOverrides?: SendInitOverrides) {
    assertValidPushRequest(request);

    return this.api.replacePushNotification(
      { notificationId, pushNotificationReplaceRequest: request },
      initOverrides,
    );
  }

  /**
   * Clears a sent Push Notification from the Lock Screen and Notification Center,
   * using the notification_id returned by send(). Notification history keeps it.
   */
  dismiss(notificationId: string, initOverrides?: SendInitOverrides) {
    return this.api.dismissPushNotification({ notificationId }, initOverrides);
  }

  // Generated-style alias.
  dismissPushNotification(requestParameters: PushDismissParameters, initOverrides?: SendInitOverrides) {
    return this.api.dismissPushNotification(requestParameters, initOverrides);
  }

  // Generated-style alias.
  replacePushNotification(requestParameters: PushReplaceParameters, initOverrides?: SendInitOverrides) {
    assertValidPushRequest(requestParameters.pushNotificationReplaceRequest);
    return this.api.replacePushNotification(requestParameters, initOverrides);
  }

  // Backward-compatible alias.
  sendPushNotification(requestParameters: PushSendParameters, initOverrides?: SendInitOverrides) {
    assertValidPushRequest(requestParameters.pushNotificationRequest);
    return this.api.sendPushNotification(requestParameters, initOverrides);
  }

  sendPushNotificationRaw(
    requestParameters: PushRawParameters,
    initOverrides?: SendInitOverrides,
  ) {
    assertValidPushRequest(requestParameters.pushNotificationRequest);
    return this.api.sendPushNotificationRaw(requestParameters, initOverrides);
  }
}

export class LiveActivitiesResource {
  public static readonly types = LiveActivityTypes;

  private readonly api: LiveActivitiesApi;

  constructor(api: LiveActivitiesApi) {
    this.api = api;
  }

  start(request: LiveStartSendRequest, initOverrides?: LiveInitOverrides) {
    return this.api.startLiveActivity(
      {
        liveActivityStartRequest: withTargetChannels<LiveStartSendRequest>(
          request,
        ) as StartRequestBody,
      },
      initOverrides,
    );
  }

  update(request: LiveUpdateSendRequest, initOverrides?: LiveInitOverrides) {
    return this.api.updateLiveActivity(
      { liveActivityUpdateRequest: request as UpdateRequestBody },
      initOverrides,
    );
  }

  end(request: LiveEndSendRequest, initOverrides?: LiveInitOverrides) {
    return this.api.endLiveActivity(
      { liveActivityEndRequest: request as EndRequestBody },
      initOverrides,
    );
  }

  /**
   * Starts or updates the Live Activity for this stream. With send_at or send_in_seconds the update
   * is scheduled instead: the result is the scheduled send, with its schedule_id.
   */
  stream(
    streamKey: string,
    request: Scheduled<LiveStreamSendRequest>,
    initOverrides?: LiveInitOverrides,
  ): Promise<ScheduledSendAcceptedResponse>;
  stream(
    streamKey: string,
    request: LiveStreamSendRequest,
    initOverrides?: LiveInitOverrides,
  ): Promise<LiveActivityStreamPutResponse>;
  stream(
    streamKey: string,
    request: LiveStreamSendRequest,
    initOverrides?: LiveInitOverrides,
  ): Promise<LiveActivityStreamPutResponse | ScheduledSendAcceptedResponse> {
    return this.api.reconcileLiveActivityStream(
      {
        streamKey,
        liveActivityStreamRequest: withScheduleTiming(
          withTargetChannels<LiveStreamSendRequest>(request),
        ) as StreamRequestBody,
      },
      initOverrides,
    ) as Promise<LiveActivityStreamPutResponse | ScheduledSendAcceptedResponse>;
  }

  /**
   * Ends the Live Activity for this stream. With send_at or send_in_seconds the end is scheduled
   * instead: the result is the scheduled send, with its schedule_id.
   */
  endStream(
    streamKey: string,
    request: Scheduled<LiveStreamDeleteSendRequest>,
    initOverrides?: LiveInitOverrides,
  ): Promise<ScheduledSendAcceptedResponse>;
  endStream(
    streamKey: string,
    request?: LiveStreamDeleteSendRequest,
    initOverrides?: LiveInitOverrides,
  ): Promise<LiveActivityStreamDeleteResponse>;
  endStream(
    streamKey: string,
    request?: LiveStreamDeleteSendRequest,
    initOverrides?: LiveInitOverrides,
  ): Promise<LiveActivityStreamDeleteResponse | ScheduledSendAcceptedResponse> {
    if (request) {
      return this.api.endLiveActivityStream(
        {
          streamKey,
          liveActivityStreamDeleteRequest: withScheduleTiming(request) as StreamDeleteRequestBody,
        },
        initOverrides,
      ) as Promise<LiveActivityStreamDeleteResponse | ScheduledSendAcceptedResponse>;
    }

    return this.api.endLiveActivityStream({ streamKey }, initOverrides);
  }

  // Backward-compatible aliases.
  startLiveActivity(...args: Parameters<LiveActivitiesApi["startLiveActivity"]>) {
    return this.api.startLiveActivity(...args);
  }

  updateLiveActivity(...args: Parameters<LiveActivitiesApi["updateLiveActivity"]>) {
    return this.api.updateLiveActivity(...args);
  }

  endLiveActivity(...args: Parameters<LiveActivitiesApi["endLiveActivity"]>) {
    return this.api.endLiveActivity(...args);
  }

  reconcileLiveActivityStream(...args: Parameters<LiveActivitiesApi["reconcileLiveActivityStream"]>) {
    return this.api.reconcileLiveActivityStream(...args);
  }

  endLiveActivityStream(...args: Parameters<LiveActivitiesApi["endLiveActivityStream"]>) {
    return this.api.endLiveActivityStream(...args);
  }

  startLiveActivityRaw(...args: Parameters<LiveActivitiesApi["startLiveActivityRaw"]>) {
    return this.api.startLiveActivityRaw(...args);
  }

  updateLiveActivityRaw(...args: Parameters<LiveActivitiesApi["updateLiveActivityRaw"]>) {
    return this.api.updateLiveActivityRaw(...args);
  }

  endLiveActivityRaw(...args: Parameters<LiveActivitiesApi["endLiveActivityRaw"]>) {
    return this.api.endLiveActivityRaw(...args);
  }

  reconcileLiveActivityStreamRaw(
    ...args: Parameters<LiveActivitiesApi["reconcileLiveActivityStreamRaw"]>
  ) {
    return this.api.reconcileLiveActivityStreamRaw(...args);
  }

  endLiveActivityStreamRaw(...args: Parameters<LiveActivitiesApi["endLiveActivityStreamRaw"]>) {
    return this.api.endLiveActivityStreamRaw(...args);
  }
}

export class MetricsResource {
  private readonly api: MetricsApi;

  constructor(api: MetricsApi) {
    this.api = api;
  }

  update(
    key: string,
    valueOrRequest: MetricValue | MetricUpdateRequestBody,
    options?: MetricUpdateOptions,
    initOverrides?: MetricInitOverrides,
  ) {
    return this.api.updateMetricValue(
      {
        key,
        metricValueUpdateRequest: toMetricUpdateRequest(valueOrRequest, options),
      },
      initOverrides,
    );
  }

  /**
   * Creates the metric, or updates the fields sent for an existing one.
   * Omitted fields keep their current values, so it is safe to call on every start.
   */
  create(key: string, definition?: MetricDefinition, initOverrides?: MetricInitOverrides) {
    return this.api.upsertMetric(
      {
        key,
        ...(definition ? { metricUpsertRequest: definition } : {}),
      },
      initOverrides,
    );
  }

  // Backward-compatible generated-style aliases.
  upsertMetric(requestParameters: MetricUpsertParameters, initOverrides?: MetricInitOverrides) {
    return this.api.upsertMetric(requestParameters, initOverrides);
  }

  upsertMetricRaw(requestParameters: MetricUpsertRawParameters, initOverrides?: MetricInitOverrides) {
    return this.api.upsertMetricRaw(requestParameters, initOverrides);
  }

  updateMetricValue(requestParameters: MetricUpdateParameters, initOverrides?: MetricInitOverrides) {
    return this.api.updateMetricValue(requestParameters, initOverrides);
  }

  updateMetricValueRaw(
    requestParameters: MetricRawParameters,
    initOverrides?: MetricInitOverrides,
  ) {
    return this.api.updateMetricValueRaw(requestParameters, initOverrides);
  }
}

export class DevicesResource {
  private readonly api: DevicesApi;

  constructor(api: DevicesApi) {
    this.api = api;
  }

  /**
   * Lists the iPhones and iPads paired to the account, active devices first.
   * Pass includeInactive to also list devices that can no longer receive deliveries.
   */
  list(options: DeviceListOptions = {}, initOverrides?: DeviceListInitOverrides) {
    return this.api.listAccountDevices(
      compactObject({
        limit: options.limit,
        offset: options.offset,
        includeInactive: options.includeInactive,
      }),
      initOverrides,
    );
  }

  // Generated-style alias.
  listAccountDevices(requestParameters: DeviceListParameters = {}, initOverrides?: DeviceListInitOverrides) {
    return this.api.listAccountDevices(requestParameters, initOverrides);
  }
}

export class ScheduledResource {
  private readonly api: SchedulingApi;

  constructor(api: SchedulingApi) {
    this.api = api;
  }

  /**
   * Lists the Push Notifications and Live Activity updates you scheduled with send_at or send_in_seconds.
   * Filter by status "scheduled" to see what is still waiting.
   */
  list(options: ScheduledListOptions = {}, initOverrides?: ScheduledInitOverrides) {
    return this.api.listScheduledSends(
      compactObject({
        status: options.status,
        kind: options.kind,
        streamKey: options.streamKey,
        limit: options.limit,
        offset: options.offset,
      }) as ScheduledListParameters,
      initOverrides,
    );
  }

  /** Returns one scheduled send with its status and, after it goes out, its result. */
  get(scheduleId: string, initOverrides?: ScheduledInitOverrides) {
    return this.api.getScheduledSend({ scheduleId }, initOverrides);
  }

  /** Cancels a scheduled send before it goes out. */
  cancel(scheduleId: string, initOverrides?: ScheduledInitOverrides) {
    return this.api.cancelScheduledSend({ scheduleId }, initOverrides);
  }

  // Generated-style aliases.
  listScheduledSends(...args: Parameters<SchedulingApi["listScheduledSends"]>) {
    return this.api.listScheduledSends(...args);
  }

  getScheduledSend(...args: Parameters<SchedulingApi["getScheduledSend"]>) {
    return this.api.getScheduledSend(...args);
  }

  cancelScheduledSend(...args: Parameters<SchedulingApi["cancelScheduledSend"]>) {
    return this.api.cancelScheduledSend(...args);
  }
}

export class ActivitySmith {
  public static readonly liveActivityTypes = LiveActivityTypes;
  public static readonly contentState = contentState;
  public static readonly alertIcon = alertIcon;
  public static readonly alertBadge = alertBadge;
  /** Push Notification interruption levels. */
  public static readonly pushInterruptionLevels = {
    passive: PushInterruptionLevel.Passive,
    active: PushInterruptionLevel.Active,
    timeSensitive: PushInterruptionLevel.TimeSensitive,
  } as const;

  public readonly notifications: NotificationsResource;
  public readonly liveActivities: LiveActivitiesResource;
  public readonly metrics: MetricsResource;
  public readonly devices: DevicesResource;
  public readonly scheduled: ScheduledResource;
  private readonly appIconBadgesApi: AppIconBadgesApi;

  constructor(opts: ActivitySmithOptions) {
    if (!opts?.apiKey) {
      throw new Error("ActivitySmith: apiKey is required");
    }

    // basePath omitted on purpose — it will use the default from the generated runtime
    const config = new Configuration({
      accessToken: opts.apiKey,
      headers: {
        [SDK_HEADER_NAME]: sdkHeaderValue(opts.sdk),
      },
    });

    this.notifications = new NotificationsResource(new PushNotificationsApi(config));
    this.liveActivities = new LiveActivitiesResource(new LiveActivitiesApi(config));
    this.metrics = new MetricsResource(new MetricsApi(config));
    this.devices = new DevicesResource(new DevicesApi(config));
    this.scheduled = new ScheduledResource(new SchedulingApi(config));
    this.appIconBadgesApi = new AppIconBadgesApi(config);
  }

  badgeCount(
    badge: number,
    options: BadgeCountOptions = {},
    initOverrides?: AppIconBadgeInitOverrides,
  ) {
    return this.appIconBadgesApi.updateAppIconBadgeCount(
      {
        appIconBadgeCountUpdateRequest: withTargetChannels({
          badge,
          ...options,
        }) as AppIconBadgeRequestBody,
      },
      initOverrides,
    );
  }
}
