/* tslint:disable */
/* eslint-disable */
/**
 * An iPhone or iPad paired to the account, one entry per device and owner.
 * @export
 * @interface AccountDevice
 */
export interface AccountDevice {
    /**
     * Email of the account member who paired the device.
     * @type {string}
     * @memberof AccountDevice
     */
    user_email: string;
    /**
     * Device ID. Use it to assign the device to Channels.
     * @type {string}
     * @memberof AccountDevice
     */
    device_id: string;
    /**
     * Device platform, such as ios. iPhones and iPads both report ios; use system_name to tell them apart.
     * @type {string}
     * @memberof AccountDevice
     */
    device_type: string | null;
    /**
     * True when the device can receive Push Notifications or Live Activities.
     * @type {boolean}
     * @memberof AccountDevice
     */
    is_active: boolean;
    /**
     * Whether each delivery token is active, keyed by token type (push, start_live_activity).
     * @type {{ [key: string]: boolean; }}
     * @memberof AccountDevice
     */
    token_status: { [key: string]: boolean; };
    /**
     * ActivitySmith app version on the device.
     * @type {string}
     * @memberof AccountDevice
     */
    app_version: string | null;
    /**
     * Device name set on the device.
     * @type {string}
     * @memberof AccountDevice
     */
    device_name: string | null;
    /**
     * Operating system name, such as iOS or iPadOS.
     * @type {string}
     * @memberof AccountDevice
     */
    system_name: string | null;
    /**
     * Operating system version.
     * @type {string}
     * @memberof AccountDevice
     */
    system_version: string | null;
    /**
     * When the device was first paired.
     * @type {string}
     * @memberof AccountDevice
     */
    created_at: string | null;
    /**
     * When the device last updated its pairing.
     * @type {string}
     * @memberof AccountDevice
     */
    updated_at: string | null;
}
/**
 * 
 * @export
 * @interface AccountDeviceListResponse
 */
export interface AccountDeviceListResponse {
    /**
     * 
     * @type {Array<AccountDevice>}
     * @memberof AccountDeviceListResponse
     */
    devices: Array<AccountDevice>;
    /**
     * 
     * @type {AccountDeviceListResponseMeta}
     * @memberof AccountDeviceListResponse
     */
    meta: AccountDeviceListResponseMeta;
}
/**
 * 
 * @export
 * @interface AccountDeviceListResponseMeta
 */
export interface AccountDeviceListResponseMeta {
    /**
     * Devices matching the filter.
     * @type {number}
     * @memberof AccountDeviceListResponseMeta
     */
    total: number;
    /**
     * 
     * @type {number}
     * @memberof AccountDeviceListResponseMeta
     */
    limit: number;
    /**
     * 
     * @type {number}
     * @memberof AccountDeviceListResponseMeta
     */
    offset: number;
    /**
     * 
     * @type {boolean}
     * @memberof AccountDeviceListResponseMeta
     */
    has_more: boolean;
    /**
     * Offset for the next page, or null on the last page.
     * @type {number}
     * @memberof AccountDeviceListResponseMeta
     */
    next_offset: number | null;
    /**
     * 
     * @type {boolean}
     * @memberof AccountDeviceListResponseMeta
     */
    include_inactive: boolean;
}
/**
 * 
 * @export
 * @interface ActivityMetric
 */
export interface ActivityMetric {
    /**
     * 
     * @type {string}
     * @memberof ActivityMetric
     */
    label: string;
    /**
     * 
     * @type {ActivityMetricValue}
     * @memberof ActivityMetric
     */
    value: ActivityMetricValue;
    /**
     * 
     * @type {string}
     * @memberof ActivityMetric
     */
    unit?: string;
    /**
     * Optional per-metric accent color for metrics and stats activities.
     * @type {string}
     * @memberof ActivityMetric
     */
    color?: ActivityMetricColorEnum;
}


/**
 * @export
 */
export const ActivityMetricColorEnum = {
    Lime: 'lime',
    Green: 'green',
    Cyan: 'cyan',
    Blue: 'blue',
    Purple: 'purple',
    Magenta: 'magenta',
    Red: 'red',
    Orange: 'orange',
    Yellow: 'yellow',
    Gray: 'gray'
} as const;
export type ActivityMetricColorEnum = typeof ActivityMetricColorEnum[keyof typeof ActivityMetricColorEnum];

/**
 * @type ActivityMetricValue
 * 
 * @export
 */
export type ActivityMetricValue = number | string;
/**
 * 
 * @export
 * @interface AlertPayload
 */
export interface AlertPayload {
    /**
     * 
     * @type {string}
     * @memberof AlertPayload
     */
    title?: string;
    /**
     * 
     * @type {string}
     * @memberof AlertPayload
     */
    body?: string;
}
/**
 * 
 * @export
 * @interface AppIconBadgeCountUpdateError
 */
export interface AppIconBadgeCountUpdateError {
    /**
     * 
     * @type {string}
     * @memberof AppIconBadgeCountUpdateError
     */
    error: string;
    /**
     * 
     * @type {string}
     * @memberof AppIconBadgeCountUpdateError
     */
    code: AppIconBadgeCountUpdateErrorCodeEnum;
    /**
     * 
     * @type {string}
     * @memberof AppIconBadgeCountUpdateError
     */
    message: string;
    /**
     * 
     * @type {number}
     * @memberof AppIconBadgeCountUpdateError
     */
    badge: number;
    /**
     * 
     * @type {number}
     * @memberof AppIconBadgeCountUpdateError
     */
    devices_targeted?: number;
    /**
     * 
     * @type {number}
     * @memberof AppIconBadgeCountUpdateError
     */
    devices_updated: number;
    /**
     * 
     * @type {number}
     * @memberof AppIconBadgeCountUpdateError
     */
    users_updated?: number;
    /**
     * Deprecated compatibility alias for devices_updated.
     * @type {number}
     * @memberof AppIconBadgeCountUpdateError
     * @deprecated
     */
    devices_notified?: number;
    /**
     * 
     * @type {Array<string>}
     * @memberof AppIconBadgeCountUpdateError
     */
    effective_channel_slugs?: Array<string>;
}


/**
 * @export
 */
export const AppIconBadgeCountUpdateErrorCodeEnum = {
    DeviceDisconnected: 'badge_device_disconnected',
    UpdateFailed: 'badge_update_failed'
} as const;
export type AppIconBadgeCountUpdateErrorCodeEnum = typeof AppIconBadgeCountUpdateErrorCodeEnum[keyof typeof AppIconBadgeCountUpdateErrorCodeEnum];

/**
 * 
 * @export
 * @interface AppIconBadgeCountUpdateRequest
 */
export interface AppIconBadgeCountUpdateRequest {
    /**
     * The count to show on the ActivitySmith app icon. Send 0 to clear it.
     * @type {number}
     * @memberof AppIconBadgeCountUpdateRequest
     */
    badge: number;
    /**
     * 
     * @type {ChannelTarget}
     * @memberof AppIconBadgeCountUpdateRequest
     */
    target?: ChannelTarget;
}
/**
 * 
 * @export
 * @interface AppIconBadgeCountUpdateResponse
 */
export interface AppIconBadgeCountUpdateResponse {
    /**
     * 
     * @type {boolean}
     * @memberof AppIconBadgeCountUpdateResponse
     */
    success: boolean;
    /**
     * 
     * @type {number}
     * @memberof AppIconBadgeCountUpdateResponse
     */
    badge: number;
    /**
     * Number of devices whose App Icon Badge was updated.
     * @type {number}
     * @memberof AppIconBadgeCountUpdateResponse
     */
    devices_updated: number;
    /**
     * Number of account users with at least one updated device.
     * @type {number}
     * @memberof AppIconBadgeCountUpdateResponse
     */
    users_updated: number;
    /**
     * Deprecated compatibility alias for devices_updated.
     * @type {number}
     * @memberof AppIconBadgeCountUpdateResponse
     * @deprecated
     */
    devices_notified?: number;
    /**
     * Deprecated compatibility alias for users_updated.
     * @type {number}
     * @memberof AppIconBadgeCountUpdateResponse
     * @deprecated
     */
    users_notified?: number;
    /**
     * 
     * @type {Array<string>}
     * @memberof AppIconBadgeCountUpdateResponse
     */
    effective_channel_slugs: Array<string>;
    /**
     * 
     * @type {string}
     * @memberof AppIconBadgeCountUpdateResponse
     */
    timestamp: string;
    /**
     * Number of device tokens targeted.
     * @type {number}
     * @memberof AppIconBadgeCountUpdateResponse
     */
    devices_targeted?: number;
    /**
     * Number of device tokens deactivated because APNs reported them unregistered.
     * @type {number}
     * @memberof AppIconBadgeCountUpdateResponse
     */
    devices_deactivated?: number;
    /**
     * Number of targeted device tokens APNs reported as unregistered.
     * @type {number}
     * @memberof AppIconBadgeCountUpdateResponse
     */
    devices_unregistered?: number;
}
/**
 * 
 * @export
 * @interface BadRequestError
 */
export interface BadRequestError {
    /**
     * 
     * @type {string}
     * @memberof BadRequestError
     */
    error: string;
    /**
     * 
     * @type {string}
     * @memberof BadRequestError
     */
    message: string;
}
/**
 * 
 * @export
 * @interface BillingBlockedError
 */
export interface BillingBlockedError {
    /**
     * 
     * @type {string}
     * @memberof BillingBlockedError
     */
    error: BillingBlockedErrorErrorEnum;
    /**
     * 
     * @type {string}
     * @memberof BillingBlockedError
     */
    message: string;
    /**
     * 
     * @type {BillingBlockedErrorTrialPeriod}
     * @memberof BillingBlockedError
     */
    trial_period?: BillingBlockedErrorTrialPeriod;
    /**
     * 
     * @type {string}
     * @memberof BillingBlockedError
     */
    upgrade_url: string;
}


/**
 * @export
 */
export const BillingBlockedErrorErrorEnum = {
    TrialExpired: 'trial_expired',
    TrialExhausted: 'trial_exhausted',
    BillingOverageCapReached: 'billing_overage_cap_reached'
} as const;
export type BillingBlockedErrorErrorEnum = typeof BillingBlockedErrorErrorEnum[keyof typeof BillingBlockedErrorErrorEnum];

/**
 * 
 * @export
 * @interface BillingBlockedErrorTrialPeriod
 */
export interface BillingBlockedErrorTrialPeriod {
    /**
     * 
     * @type {string}
     * @memberof BillingBlockedErrorTrialPeriod
     */
    started_at: string;
    /**
     * 
     * @type {string}
     * @memberof BillingBlockedErrorTrialPeriod
     */
    ends_at: string;
}
/**
 * Who gets the delivery. Send channels, or on a Push Notification send, users. Omit target to reach every device the API key allows.
 * @export
 * @interface ChannelTarget
 */
export interface ChannelTarget {
    /**
     * Channel slugs. When omitted, API key scope determines recipients.
     * @type {Array<string>}
     * @memberof ChannelTarget
     */
    channels?: Array<string>;
    /**
     * Emails of team members on the account. Only their devices get the Push Notification. Supported only by POST /push-notification; every other request returns 400. Cannot be combined with channels. An email that belongs to no team member returns 400 with invalid_users. A channel-scoped API key reaches a named team member only on devices in its assigned channels.
     * @type {Array<string>}
     * @memberof ChannelTarget
     */
    users?: Array<string>;
}
/**
 * End payload requires title. For segmented_progress include current_step and optionally number_of_steps. For progress include percentage or value with upper_limit. For metrics and stats include a non-empty metrics array. For value include a string or number in value; strings preserve currency, units, and other formatting. For alert include message. For timer, omit duration_seconds to preserve and freeze the latest timer state. Optional icon is supported by all Live Activity types. Optional badge is supported by alert, progress, segmented_progress, and value. Type is optional when ending an existing activity. You can send an updated number_of_steps here if the workflow changed after start.
 * @export
 * @interface ContentStateEnd
 */
export interface ContentStateEnd {
    /**
     * 
     * @type {string}
     * @memberof ContentStateEnd
     */
    title: string;
    /**
     * 
     * @type {string}
     * @memberof ContentStateEnd
     */
    subtitle?: string;
    /**
     * Total number of steps. Use for type=segmented_progress. Optional on end, and safe to change if the final workflow used more or fewer steps than originally planned.
     * @type {number}
     * @memberof ContentStateEnd
     */
    number_of_steps?: number;
    /**
     * Current completed step count. Use for type=segmented_progress. Must be less than or equal to number_of_steps when number_of_steps is provided.
     * @type {number}
     * @memberof ContentStateEnd
     */
    current_step?: number;
    /**
     * Progress percentage (0–100). Use for type=progress. Takes precedence over value/upper_limit if both are provided.
     * @type {number}
     * @memberof ContentStateEnd
     */
    percentage?: number;
    /**
     * For type=value, the required prominent readout (string or finite number); strings preserve exact formatting. For type=progress, a numeric progress value used with upper_limit.
     * @type {LiveActivityValue}
     * @memberof ContentStateEnd
     */
    value?: LiveActivityValue;
    /**
     * Maximum progress value. Use with value for type=progress.
     * @type {number}
     * @memberof ContentStateEnd
     */
    upper_limit?: number;
    /**
     * Timer duration in seconds. For type=timer, omit duration_seconds on end to preserve and freeze the latest timer state.
     * @type {number}
     * @memberof ContentStateEnd
     */
    duration_seconds?: number;
    /**
     * Use with type=timer. When true or omitted, the timer counts down from duration_seconds. Set false for an elapsed timer; omit duration_seconds for an open-ended elapsed timer.
     * @type {boolean}
     * @memberof ContentStateEnd
     */
    counts_down?: boolean;
    /**
     * Use with type=timer. Defaults to true. Set false to pause/freeze via API; set true on a paused timer to resume.
     * @type {boolean}
     * @memberof ContentStateEnd
     */
    is_running?: boolean;
    /**
     * Use for type=metrics or type=stats.
     * @type {Array<ActivityMetric>}
     * @memberof ContentStateEnd
     */
    metrics?: Array<ActivityMetric>;
    /**
     * Alert message. Use for type=alert.
     * @type {string}
     * @memberof ContentStateEnd
     */
    message?: string;
    /**
     * Optional SF Symbol icon. Supported by alert, progress, segmented_progress, metrics, stats, timer, and value.
     * @type {LiveActivityAlertIcon}
     * @memberof ContentStateEnd
     */
    icon?: LiveActivityAlertIcon;
    /**
     * Optional badge. Supported by alert, progress, segmented_progress, and value.
     * @type {LiveActivityAlertBadge}
     * @memberof ContentStateEnd
     */
    badge?: LiveActivityAlertBadge;
    /**
     * Optional. When omitted, the API uses the existing Live Activity type.
     * @type {string}
     * @memberof ContentStateEnd
     */
    type?: ContentStateEndTypeEnum;
    /**
     * Optional. Accent color for progress, segmented_progress, metrics, timer, and value Live Activities. For Alert Live Activities, this tints action and secondary_action buttons when included.
     * @type {string}
     * @memberof ContentStateEnd
     */
    color?: ContentStateEndColorEnum;
    /**
     * Optional. Overrides color for the current step. Only applies to type=segmented_progress.
     * @type {string}
     * @memberof ContentStateEnd
     */
    step_color?: ContentStateEndStepColorEnum;
    /**
     * Optional. Colors for completed steps. With segmented_progress, send at least current_step colors and at most number_of_steps. Only the first current_step colors are shown.
     * @type {Array<string>}
     * @memberof ContentStateEnd
     */
    step_colors?: Array<ContentStateEndStepColorsEnum>;
    /**
     * Optional. Minutes before the ended Live Activity is dismissed. Default 3. Set 0 for immediate dismissal. iOS will dismiss ended Live Activities after ~4 hours max.
     * @type {number}
     * @memberof ContentStateEnd
     */
    auto_dismiss_minutes?: number;
}


/**
 * @export
 */
export const ContentStateEndTypeEnum = {
    SegmentedProgress: 'segmented_progress',
    Progress: 'progress',
    Metrics: 'metrics',
    Stats: 'stats',
    Alert: 'alert',
    Timer: 'timer',
    Value: 'value'
} as const;
export type ContentStateEndTypeEnum = typeof ContentStateEndTypeEnum[keyof typeof ContentStateEndTypeEnum];

/**
 * @export
 */
export const ContentStateEndColorEnum = {
    Lime: 'lime',
    Green: 'green',
    Cyan: 'cyan',
    Blue: 'blue',
    Purple: 'purple',
    Magenta: 'magenta',
    Red: 'red',
    Orange: 'orange',
    Yellow: 'yellow',
    Gray: 'gray'
} as const;
export type ContentStateEndColorEnum = typeof ContentStateEndColorEnum[keyof typeof ContentStateEndColorEnum];

/**
 * @export
 */
export const ContentStateEndStepColorEnum = {
    Lime: 'lime',
    Green: 'green',
    Cyan: 'cyan',
    Blue: 'blue',
    Purple: 'purple',
    Magenta: 'magenta',
    Red: 'red',
    Orange: 'orange',
    Yellow: 'yellow',
    Gray: 'gray'
} as const;
export type ContentStateEndStepColorEnum = typeof ContentStateEndStepColorEnum[keyof typeof ContentStateEndStepColorEnum];

/**
 * @export
 */
export const ContentStateEndStepColorsEnum = {
    Lime: 'lime',
    Green: 'green',
    Cyan: 'cyan',
    Blue: 'blue',
    Purple: 'purple',
    Magenta: 'magenta',
    Red: 'red',
    Orange: 'orange',
    Yellow: 'yellow',
    Gray: 'gray'
} as const;
export type ContentStateEndStepColorsEnum = typeof ContentStateEndStepColorsEnum[keyof typeof ContentStateEndStepColorsEnum];

/**
 * Start payload requires title and type. For segmented_progress include number_of_steps and current_step. For progress include percentage or value with upper_limit. For metrics and stats include a non-empty metrics array. For value include a string or number in value; strings preserve currency, units, and other formatting. For alert include message. For timer include duration_seconds or timer_end_at for countdowns, or set counts_down false without them for an open-ended elapsed timer. Add timer_start_at for a timer that started earlier. Optional icon is supported by all Live Activity types. Optional badge is supported by alert, progress, segmented_progress, and value. For segmented_progress, number_of_steps is not locked and can be changed in later update or end calls.
 * @export
 * @interface ContentStateStart
 */
export interface ContentStateStart {
    /**
     * Title shown on the Live Activity. Send an empty string to show no title.
     * @type {string}
     * @memberof ContentStateStart
     */
    title: string;
    /**
     * 
     * @type {string}
     * @memberof ContentStateStart
     */
    subtitle?: string;
    /**
     * Total number of steps. Use for type=segmented_progress. This value can be increased or decreased later when updating or ending the same activity.
     * @type {number}
     * @memberof ContentStateStart
     */
    number_of_steps?: number;
    /**
     * Current completed step count. Use for type=segmented_progress. Set 0 when the activity has started but no segment is complete yet. Must be less than or equal to number_of_steps.
     * @type {number}
     * @memberof ContentStateStart
     */
    current_step?: number;
    /**
     * Progress percentage (0–100). Use for type=progress. Takes precedence over value/upper_limit if both are provided.
     * @type {number}
     * @memberof ContentStateStart
     */
    percentage?: number;
    /**
     * For type=value, the required prominent readout (string or finite number); strings preserve exact formatting. For type=progress, a numeric progress value used with upper_limit.
     * @type {LiveActivityValue}
     * @memberof ContentStateStart
     */
    value?: LiveActivityValue;
    /**
     * Maximum progress value. Use with value for type=progress.
     * @type {number}
     * @memberof ContentStateStart
     */
    upper_limit?: number;
    /**
     * Timer duration in seconds. For type=timer countdowns, required on start when counts_down is true or omitted, unless you send timer_end_at. Counts from timer_start_at when you send it.
     * @type {number}
     * @memberof ContentStateStart
     */
    duration_seconds?: number;
    /**
     * Use with type=timer. ISO 8601 date and time when the timer started. It can be in the past, so a countdown that started earlier shows the time already gone in its progress bar. Defaults to the request time. Must not be in the future.
     * @type {string}
     * @memberof ContentStateStart
     */
    timer_start_at?: string;
    /**
     * Use with type=timer. ISO 8601 date and time when the countdown ends. Must be after timer_start_at, or in the future when timer_start_at is omitted. Send duration_seconds or timer_end_at, not both.
     * @type {string}
     * @memberof ContentStateStart
     */
    timer_end_at?: string;
    /**
     * Use with type=timer. When true or omitted, the timer counts down from duration_seconds. Set false for an elapsed timer; omit duration_seconds for an open-ended elapsed timer.
     * @type {boolean}
     * @memberof ContentStateStart
     */
    counts_down?: boolean;
    /**
     * Use with type=timer. Defaults to true. Set false to pause/freeze via API; set true on a paused timer to resume.
     * @type {boolean}
     * @memberof ContentStateStart
     */
    is_running?: boolean;
    /**
     * Use for type=metrics or type=stats.
     * @type {Array<ActivityMetric>}
     * @memberof ContentStateStart
     */
    metrics?: Array<ActivityMetric>;
    /**
     * Required for type=alert.
     * @type {string}
     * @memberof ContentStateStart
     */
    message?: string;
    /**
     * Optional SF Symbol icon. Supported by alert, progress, segmented_progress, metrics, stats, timer, and value.
     * @type {LiveActivityAlertIcon}
     * @memberof ContentStateStart
     */
    icon?: LiveActivityAlertIcon;
    /**
     * Optional badge. Supported by alert, progress, segmented_progress, and value.
     * @type {LiveActivityAlertBadge}
     * @memberof ContentStateStart
     */
    badge?: LiveActivityAlertBadge;
    /**
     * 
     * @type {string}
     * @memberof ContentStateStart
     */
    type: ContentStateStartTypeEnum;
    /**
     * Optional. Accent color for progress, segmented_progress, metrics, timer, and value Live Activities. For Alert Live Activities, this tints action and secondary_action buttons when included.
     * @type {string}
     * @memberof ContentStateStart
     */
    color?: ContentStateStartColorEnum;
    /**
     * Optional. Overrides color for the current step. Only applies to type=segmented_progress.
     * @type {string}
     * @memberof ContentStateStart
     */
    step_color?: ContentStateStartStepColorEnum;
    /**
     * Optional. Colors for completed steps. With segmented_progress, send at least current_step colors and at most number_of_steps. Only the first current_step colors are shown.
     * @type {Array<string>}
     * @memberof ContentStateStart
     */
    step_colors?: Array<ContentStateStartStepColorsEnum>;
}


/**
 * @export
 */
export const ContentStateStartTypeEnum = {
    SegmentedProgress: 'segmented_progress',
    Progress: 'progress',
    Metrics: 'metrics',
    Stats: 'stats',
    Alert: 'alert',
    Timer: 'timer',
    Value: 'value'
} as const;
export type ContentStateStartTypeEnum = typeof ContentStateStartTypeEnum[keyof typeof ContentStateStartTypeEnum];

/**
 * @export
 */
export const ContentStateStartColorEnum = {
    Lime: 'lime',
    Green: 'green',
    Cyan: 'cyan',
    Blue: 'blue',
    Purple: 'purple',
    Magenta: 'magenta',
    Red: 'red',
    Orange: 'orange',
    Yellow: 'yellow',
    Gray: 'gray'
} as const;
export type ContentStateStartColorEnum = typeof ContentStateStartColorEnum[keyof typeof ContentStateStartColorEnum];

/**
 * @export
 */
export const ContentStateStartStepColorEnum = {
    Lime: 'lime',
    Green: 'green',
    Cyan: 'cyan',
    Blue: 'blue',
    Purple: 'purple',
    Magenta: 'magenta',
    Red: 'red',
    Orange: 'orange',
    Yellow: 'yellow',
    Gray: 'gray'
} as const;
export type ContentStateStartStepColorEnum = typeof ContentStateStartStepColorEnum[keyof typeof ContentStateStartStepColorEnum];

/**
 * @export
 */
export const ContentStateStartStepColorsEnum = {
    Lime: 'lime',
    Green: 'green',
    Cyan: 'cyan',
    Blue: 'blue',
    Purple: 'purple',
    Magenta: 'magenta',
    Red: 'red',
    Orange: 'orange',
    Yellow: 'yellow',
    Gray: 'gray'
} as const;
export type ContentStateStartStepColorsEnum = typeof ContentStateStartStepColorsEnum[keyof typeof ContentStateStartStepColorsEnum];

/**
 * Update payload requires title. For segmented_progress include current_step and optionally number_of_steps. For progress include percentage or value with upper_limit. For metrics and stats include a non-empty metrics array. For value include a string or number in value; strings preserve currency, units, and other formatting. For alert include message. For timer, omit duration_seconds to preserve the current timer window or send duration_seconds to reset the timer from the update request time. Optional icon is supported by all Live Activity types. Optional badge is supported by alert, progress, segmented_progress, and value. Type is optional when updating an existing activity. You can increase or decrease number_of_steps during updates.
 * @export
 * @interface ContentStateUpdate
 */
export interface ContentStateUpdate {
    /**
     * Title shown on the Live Activity. Send an empty string to show no title.
     * @type {string}
     * @memberof ContentStateUpdate
     */
    title: string;
    /**
     * 
     * @type {string}
     * @memberof ContentStateUpdate
     */
    subtitle?: string;
    /**
     * Total number of steps. Use for type=segmented_progress. Optional on update, and safe to change if the workflow gains or loses steps.
     * @type {number}
     * @memberof ContentStateUpdate
     */
    number_of_steps?: number;
    /**
     * Current completed step count. Use for type=segmented_progress. Set 0 when no segment is complete yet. Must be less than or equal to number_of_steps when number_of_steps is provided.
     * @type {number}
     * @memberof ContentStateUpdate
     */
    current_step?: number;
    /**
     * Progress percentage (0–100). Use for type=progress. Takes precedence over value/upper_limit if both are provided.
     * @type {number}
     * @memberof ContentStateUpdate
     */
    percentage?: number;
    /**
     * For type=value, the required prominent readout (string or finite number); strings preserve exact formatting. For type=progress, a numeric progress value used with upper_limit.
     * @type {LiveActivityValue}
     * @memberof ContentStateUpdate
     */
    value?: LiveActivityValue;
    /**
     * Maximum progress value. Use with value for type=progress.
     * @type {number}
     * @memberof ContentStateUpdate
     */
    upper_limit?: number;
    /**
     * Timer duration in seconds. For type=timer, sending duration_seconds resets the timer window from the update request time, or from timer_start_at when you send it. Omit it to preserve the existing timer window.
     * @type {number}
     * @memberof ContentStateUpdate
     */
    duration_seconds?: number;
    /**
     * Use with type=timer. ISO 8601 date and time when the timer started. It can be in the past, so a countdown that started earlier shows the time already gone in its progress bar. Defaults to the request time. Must not be in the future.
     * @type {string}
     * @memberof ContentStateUpdate
     */
    timer_start_at?: string;
    /**
     * Use with type=timer. ISO 8601 date and time when the countdown ends. Must be after timer_start_at, or in the future when timer_start_at is omitted. Send duration_seconds or timer_end_at, not both. Send timer_end_at alone to move the end and keep the current start.
     * @type {string}
     * @memberof ContentStateUpdate
     */
    timer_end_at?: string;
    /**
     * Use with type=timer. When true or omitted, the timer counts down from duration_seconds. Set false for an elapsed timer; omit duration_seconds for an open-ended elapsed timer.
     * @type {boolean}
     * @memberof ContentStateUpdate
     */
    counts_down?: boolean;
    /**
     * Use with type=timer. Defaults to true. Set false to pause/freeze via API; set true on a paused timer to resume.
     * @type {boolean}
     * @memberof ContentStateUpdate
     */
    is_running?: boolean;
    /**
     * Use for type=metrics or type=stats.
     * @type {Array<ActivityMetric>}
     * @memberof ContentStateUpdate
     */
    metrics?: Array<ActivityMetric>;
    /**
     * Alert message. Use for type=alert.
     * @type {string}
     * @memberof ContentStateUpdate
     */
    message?: string;
    /**
     * Optional SF Symbol icon. Supported by alert, progress, segmented_progress, metrics, stats, timer, and value.
     * @type {LiveActivityAlertIcon}
     * @memberof ContentStateUpdate
     */
    icon?: LiveActivityAlertIcon;
    /**
     * Optional badge. Supported by alert, progress, segmented_progress, and value.
     * @type {LiveActivityAlertBadge}
     * @memberof ContentStateUpdate
     */
    badge?: LiveActivityAlertBadge;
    /**
     * Optional. When omitted, the API uses the existing Live Activity type.
     * @type {string}
     * @memberof ContentStateUpdate
     */
    type?: ContentStateUpdateTypeEnum;
    /**
     * Optional. Accent color for progress, segmented_progress, metrics, timer, and value Live Activities. For Alert Live Activities, this tints action and secondary_action buttons when included.
     * @type {string}
     * @memberof ContentStateUpdate
     */
    color?: ContentStateUpdateColorEnum;
    /**
     * Optional. Overrides color for the current step. Only applies to type=segmented_progress.
     * @type {string}
     * @memberof ContentStateUpdate
     */
    step_color?: ContentStateUpdateStepColorEnum;
    /**
     * Optional. Colors for completed steps. With segmented_progress, send at least current_step colors and at most number_of_steps. Only the first current_step colors are shown.
     * @type {Array<string>}
     * @memberof ContentStateUpdate
     */
    step_colors?: Array<ContentStateUpdateStepColorsEnum>;
}


/**
 * @export
 */
export const ContentStateUpdateTypeEnum = {
    SegmentedProgress: 'segmented_progress',
    Progress: 'progress',
    Metrics: 'metrics',
    Stats: 'stats',
    Alert: 'alert',
    Timer: 'timer',
    Value: 'value'
} as const;
export type ContentStateUpdateTypeEnum = typeof ContentStateUpdateTypeEnum[keyof typeof ContentStateUpdateTypeEnum];

/**
 * @export
 */
export const ContentStateUpdateColorEnum = {
    Lime: 'lime',
    Green: 'green',
    Cyan: 'cyan',
    Blue: 'blue',
    Purple: 'purple',
    Magenta: 'magenta',
    Red: 'red',
    Orange: 'orange',
    Yellow: 'yellow',
    Gray: 'gray'
} as const;
export type ContentStateUpdateColorEnum = typeof ContentStateUpdateColorEnum[keyof typeof ContentStateUpdateColorEnum];

/**
 * @export
 */
export const ContentStateUpdateStepColorEnum = {
    Lime: 'lime',
    Green: 'green',
    Cyan: 'cyan',
    Blue: 'blue',
    Purple: 'purple',
    Magenta: 'magenta',
    Red: 'red',
    Orange: 'orange',
    Yellow: 'yellow',
    Gray: 'gray'
} as const;
export type ContentStateUpdateStepColorEnum = typeof ContentStateUpdateStepColorEnum[keyof typeof ContentStateUpdateStepColorEnum];

/**
 * @export
 */
export const ContentStateUpdateStepColorsEnum = {
    Lime: 'lime',
    Green: 'green',
    Cyan: 'cyan',
    Blue: 'blue',
    Purple: 'purple',
    Magenta: 'magenta',
    Red: 'red',
    Orange: 'orange',
    Yellow: 'yellow',
    Gray: 'gray'
} as const;
export type ContentStateUpdateStepColorsEnum = typeof ContentStateUpdateStepColorsEnum[keyof typeof ContentStateUpdateStepColorsEnum];

/**
 * 
 * @export
 * @interface ForbiddenError
 */
export interface ForbiddenError {
    /**
     * 
     * @type {string}
     * @memberof ForbiddenError
     */
    error: string;
    /**
     * 
     * @type {string}
     * @memberof ForbiddenError
     */
    message: string;
}
/**
 * Optional action button shown in the Live Activity UI. Use action for the primary button, or secondary_action for a secondary button on alert, progress, segmented_progress, and value Live Activities.
 * @export
 * @interface LiveActivityAction
 */
export interface LiveActivityAction {
    [key: string]: any | any;
    /**
     * Button title displayed in the Live Activity UI.
     * @type {string}
     * @memberof LiveActivityAction
     */
    title: string;
    /**
     * 
     * @type {LiveActivityActionType}
     * @memberof LiveActivityAction
     */
    type: LiveActivityActionType;
    /**
     * Action URL. For open_url, use an HTTP or HTTPS URL, a shortcuts://run-shortcut?name=... URL that runs a specific iPhone Shortcut, or an installed app's custom URL scheme, such as spotify:// or spotify:track:123. Custom app schemes need the target app installed and have no web fallback. Unsafe schemes and ActivitySmith's own scheme are blocked. For webhook, use an HTTPS URL called by the ActivitySmith backend.
     * @type {string}
     * @memberof LiveActivityAction
     */
    url: string;
    /**
     * Ends the Live Activity after the button opens its URL. Used only when type=open_url. Defaults to false.
     * @type {boolean}
     * @memberof LiveActivityAction
     */
    dismiss_after_action?: boolean;
    /**
     * Webhook HTTP method. Used only when type=webhook.
     * @type {LiveActivityWebhookMethod}
     * @memberof LiveActivityAction
     */
    method?: LiveActivityWebhookMethod;
    /**
     * Optional webhook payload body. Used only when type=webhook.
     * @type {object}
     * @memberof LiveActivityAction
     */
    body?: object;
}

/**
 * 
 * @export
 */
export const LiveActivityActionType = {
    OpenUrl: 'open_url',
    Webhook: 'webhook'
} as const;
export type LiveActivityActionType = typeof LiveActivityActionType[keyof typeof LiveActivityActionType];

/**
 * Optional badge for Live Activities.
 * @export
 * @interface LiveActivityAlertBadge
 */
export interface LiveActivityAlertBadge {
    /**
     * 
     * @type {string}
     * @memberof LiveActivityAlertBadge
     */
    title: string;
    /**
     * Optional badge color.
     * @type {LiveActivityColor}
     * @memberof LiveActivityAlertBadge
     */
    color?: LiveActivityColor;
}
/**
 * Optional SF Symbol icon for Live Activities.
 * @export
 * @interface LiveActivityAlertIcon
 */
export interface LiveActivityAlertIcon {
    /**
     * Apple SF Symbol name.
     * @type {string}
     * @memberof LiveActivityAlertIcon
     */
    symbol: string;
    /**
     * Optional icon color.
     * @type {LiveActivityColor}
     * @memberof LiveActivityAlertIcon
     */
    color?: LiveActivityColor;
}

/**
 * 
 * @export
 */
export const LiveActivityColor = {
    Lime: 'lime',
    Green: 'green',
    Cyan: 'cyan',
    Blue: 'blue',
    Purple: 'purple',
    Magenta: 'magenta',
    Red: 'red',
    Orange: 'orange',
    Yellow: 'yellow',
    Gray: 'gray'
} as const;
export type LiveActivityColor = typeof LiveActivityColor[keyof typeof LiveActivityColor];

/**
 * End an existing Live Activity by activity_id.
 * @export
 * @interface LiveActivityEndRequest
 */
export interface LiveActivityEndRequest {
    /**
     * Additional information shown in notification and Live Activity details in ActivitySmith. Not displayed in the Push Notification or Live Activity on the device. Values must be strings, finite numbers, or booleans. At most 50 entries and 16 KB of serialized UTF-8 JSON. Omit on updates to preserve existing Metadata; send {} to clear it.
     * @type {{ [key: string]: MetadataValue; }}
     * @memberof LiveActivityEndRequest
     */
    metadata?: { [key: string]: MetadataValue; };
    /**
     * 
     * @type {string}
     * @memberof LiveActivityEndRequest
     */
    activity_id: string;
    /**
     * Tags for notification history. Omit to keep existing Tags, supply an array to replace them, or send an empty array to clear them.
     * @type {Array<string>}
     * @memberof LiveActivityEndRequest
     */
    tags?: Array<string>;
    /**
     * 
     * @type {ContentStateEnd}
     * @memberof LiveActivityEndRequest
     */
    content_state: ContentStateEnd;
    /**
     * 
     * @type {LiveActivityAction}
     * @memberof LiveActivityEndRequest
     */
    action?: LiveActivityAction;
    /**
     * Optional secondary action button. Supported for alert, progress, segmented_progress, and value Live Activities. Uses the same open_url and webhook shapes as action, including app URL schemes and dismiss_after_action.
     * @type {LiveActivityAction}
     * @memberof LiveActivityEndRequest
     */
    secondary_action?: LiveActivityAction;
    /**
     * Optional sound for the end. Ends are silent unless you set one. iOS plays the sound only while the screen is on. Sounds bundled with the ActivitySmith app: `arrive`, `bell`, `bells`, `bitflip`, `bloom`, `callout`, `chime`, `coin`, `corrupt`, `crest`, `cue`, `ding`, `drop`, `ember`, `emblem`, `flourish`, `glimmer`, `glint`, `glitch`, `lantern`, `nightfall`, `nudge`, `pixel`, `pop`, `signal`, `streak`, `tally`, `wand`, `whoosh`, `zip`. Use `default` for the sound picked on the device, or `none` for no sound.
     * @type {string}
     * @memberof LiveActivityEndRequest
     */
    sound?: string;
}
/**
 * Returned after a Live Activity end event is sent or queued.
 * @export
 * @interface LiveActivityEndResponse
 */
export interface LiveActivityEndResponse {
    /**
     * 
     * @type {boolean}
     * @memberof LiveActivityEndResponse
     */
    success: boolean;
    /**
     * 
     * @type {string}
     * @memberof LiveActivityEndResponse
     */
    activity_id: string;
    /**
     * 
     * @type {number}
     * @memberof LiveActivityEndResponse
     */
    devices_queued?: number;
    /**
     * 
     * @type {number}
     * @memberof LiveActivityEndResponse
     */
    devices_notified?: number;
    /**
     * 
     * @type {string}
     * @memberof LiveActivityEndResponse
     */
    timestamp: string;
    /**
     * True when the Live Activity had already ended and the request had no effect.
     * @type {boolean}
     * @memberof LiveActivityEndResponse
     */
    ignored?: boolean;
    /**
     * 
     * @type {string}
     * @memberof LiveActivityEndResponse
     */
    message?: string;
    /**
     * 
     * @type {string}
     * @memberof LiveActivityEndResponse
     */
    end_reason?: string | null;
    /**
     * True when the Live Activity was marked complete without a confirmed APNs end delivery.
     * @type {boolean}
     * @memberof LiveActivityEndResponse
     */
    forced_completion?: boolean;
    /**
     * 
     * @type {string}
     * @memberof LiveActivityEndResponse
     */
    warning?: string;
    /**
     * Per-device delivery errors when some devices could not be reached.
     * @type {Array<string>}
     * @memberof LiveActivityEndResponse
     */
    errors?: Array<string>;
}
/**
 * 
 * @export
 * @interface LiveActivityLimitError
 */
export interface LiveActivityLimitError {
    /**
     * 
     * @type {string}
     * @memberof LiveActivityLimitError
     */
    error: string;
    /**
     * 
     * @type {string}
     * @memberof LiveActivityLimitError
     */
    message: string;
    /**
     * 
     * @type {number}
     * @memberof LiveActivityLimitError
     */
    limit: number;
    /**
     * Highest number of active Live Activities among the targeted devices.
     * @type {number}
     * @memberof LiveActivityLimitError
     */
    active: number;
    /**
     * Number of targeted devices that have reached the enforced iOS Live Activity concurrency threshold. Included only when targeted devices have mixed capacity.
     * @type {number}
     * @memberof LiveActivityLimitError
     */
    blocked_devices?: number;
    /**
     * Total number of targeted devices. Included only when targeted devices have mixed capacity.
     * @type {number}
     * @memberof LiveActivityLimitError
     */
    targeted_devices?: number;
}
/**
 * Start a new Live Activity. The response includes activity_id for later update and end calls.
 * @export
 * @interface LiveActivityStartRequest
 */
export interface LiveActivityStartRequest {
    /**
     * Additional information shown in notification and Live Activity details in ActivitySmith. Not displayed in the Push Notification or Live Activity on the device. Values must be strings, finite numbers, or booleans. At most 50 entries and 16 KB of serialized UTF-8 JSON. Omit on updates to preserve existing Metadata; send {} to clear it.
     * @type {{ [key: string]: MetadataValue; }}
     * @memberof LiveActivityStartRequest
     */
    metadata?: { [key: string]: MetadataValue; };
    /**
     * 
     * @type {ContentStateStart}
     * @memberof LiveActivityStartRequest
     */
    content_state: ContentStateStart;
    /**
     * 
     * @type {LiveActivityAction}
     * @memberof LiveActivityStartRequest
     */
    action?: LiveActivityAction;
    /**
     * Optional secondary action button. Supported for alert, progress, segmented_progress, and value Live Activities. Uses the same open_url and webhook shapes as action, including app URL schemes and dismiss_after_action.
     * @type {LiveActivityAction}
     * @memberof LiveActivityStartRequest
     */
    secondary_action?: LiveActivityAction;
    /**
     * 
     * @type {AlertPayload}
     * @memberof LiveActivityStartRequest
     */
    alert?: AlertPayload;
    /**
     * 
     * @type {ChannelTarget}
     * @memberof LiveActivityStartRequest
     */
    target?: ChannelTarget;
    /**
     * Optional tags to organize and filter notification history.
     * @type {Array<string>}
     * @memberof LiveActivityStartRequest
     */
    tags?: Array<string>;
    /**
     * Optional sound for the start. Omit it to play the Live Activities sound picked on the device. Sounds bundled with the ActivitySmith app: `arrive`, `bell`, `bells`, `bitflip`, `bloom`, `callout`, `chime`, `coin`, `corrupt`, `crest`, `cue`, `ding`, `drop`, `ember`, `emblem`, `flourish`, `glimmer`, `glint`, `glitch`, `lantern`, `nightfall`, `nudge`, `pixel`, `pop`, `signal`, `streak`, `tally`, `wand`, `whoosh`, `zip`. Use `default` for the sound picked on the device, or `none` for no sound.
     * @type {string}
     * @memberof LiveActivityStartRequest
     */
    sound?: string;
    /**
     * Optional order when several Live Activities run at once, from 0 to 100. iOS shows the Live Activity with the highest score in the Dynamic Island and first on the Lock Screen. It changes only the order, never delivery. Omit it to use the iOS default order. Later updates keep this score unless they send a new one.
     * @type {number}
     * @memberof LiveActivityStartRequest
     */
    relevance_score?: number;
}
/**
 * Returned after a Live Activity starts. Save activity_id and use it for all later updates and for the final end call.
 * @export
 * @interface LiveActivityStartResponse
 */
export interface LiveActivityStartResponse {
    /**
     * 
     * @type {boolean}
     * @memberof LiveActivityStartResponse
     */
    success: boolean;
    /**
     * 
     * @type {number}
     * @memberof LiveActivityStartResponse
     */
    devices_notified?: number;
    /**
     * 
     * @type {number}
     * @memberof LiveActivityStartResponse
     */
    users_notified?: number;
    /**
     * 
     * @type {string}
     * @memberof LiveActivityStartResponse
     */
    activity_id: string;
    /**
     * 
     * @type {Array<string>}
     * @memberof LiveActivityStartResponse
     */
    effective_channel_slugs?: Array<string>;
    /**
     * Optional tags to organize and filter notification history.
     * @type {Array<string>}
     * @memberof LiveActivityStartResponse
     */
    tags?: Array<string>;
    /**
     * 
     * @type {string}
     * @memberof LiveActivityStartResponse
     */
    timestamp: string;
    /**
     * Present when starting this Live Activity ended an older one to stay within the device limit.
     * @type {string}
     * @memberof LiveActivityStartResponse
     */
    ended_activity_id?: string;
    /**
     * 
     * @type {string}
     * @memberof LiveActivityStartResponse
     */
    message?: string;
    /**
     * Per-device delivery errors when some devices could not be reached.
     * @type {Array<string>}
     * @memberof LiveActivityStartResponse
     */
    errors?: Array<string>;
}
/**
 * Optional payload for ending a managed stream. When omitted, ActivitySmith ends the stream using the latest known state when possible.
 * @export
 * @interface LiveActivityStreamDeleteRequest
 */
export interface LiveActivityStreamDeleteRequest {
    /**
     * Additional information shown in notification and Live Activity details in ActivitySmith. Not displayed in the Push Notification or Live Activity on the device. Values must be strings, finite numbers, or booleans. At most 50 entries and 16 KB of serialized UTF-8 JSON. Omit on updates to preserve existing Metadata; send {} to clear it.
     * @type {{ [key: string]: MetadataValue; }}
     * @memberof LiveActivityStreamDeleteRequest
     */
    metadata?: { [key: string]: MetadataValue; };
    /**
     * Optional tags to organize and filter notification history.
     * @type {Array<string>}
     * @memberof LiveActivityStreamDeleteRequest
     */
    tags?: Array<string>;
    /**
     * 
     * @type {StreamContentState}
     * @memberof LiveActivityStreamDeleteRequest
     */
    content_state?: StreamContentState;
    /**
     * 
     * @type {LiveActivityAction}
     * @memberof LiveActivityStreamDeleteRequest
     */
    action?: LiveActivityAction;
    /**
     * Optional secondary action button. Supported for alert, progress, segmented_progress, and value Live Activities. Uses the same open_url and webhook shapes as action, including app URL schemes and dismiss_after_action.
     * @type {LiveActivityAction}
     * @memberof LiveActivityStreamDeleteRequest
     */
    secondary_action?: LiveActivityAction;
    /**
     * 
     * @type {AlertPayload}
     * @memberof LiveActivityStreamDeleteRequest
     */
    alert?: AlertPayload;
    /**
     * Optional sound for the end. Ends are silent unless you set one. iOS plays the sound only while the screen is on. Sounds bundled with the ActivitySmith app: `arrive`, `bell`, `bells`, `bitflip`, `bloom`, `callout`, `chime`, `coin`, `corrupt`, `crest`, `cue`, `ding`, `drop`, `ember`, `emblem`, `flourish`, `glimmer`, `glint`, `glitch`, `lantern`, `nightfall`, `nudge`, `pixel`, `pop`, `signal`, `streak`, `tally`, `wand`, `whoosh`, `zip`. Use `default` for the sound picked on the device, or `none` for no sound.
     * @type {string}
     * @memberof LiveActivityStreamDeleteRequest
     */
    sound?: string;
    /**
     * End the stream at this time instead of now, up to 30 days ahead. Use ISO 8601 with a time zone, such as `2027-01-05T09:00:00Z`. The response is then `202` with a `schedule_id`. Send `send_at` or `send_in_seconds`, not both.
     * @type {string}
     * @memberof LiveActivityStreamDeleteRequest
     */
    send_at?: string;
    /**
     * End the stream after this many seconds instead of now, up to 30 days. It counts from when ActivitySmith gets the request, so your own clock does not matter. The response is then `202` with a `schedule_id`.
     * @type {number}
     * @memberof LiveActivityStreamDeleteRequest
     */
    send_in_seconds?: number;
}
/**
 * Returned after a managed stream is ended and removed.
 * @export
 * @interface LiveActivityStreamDeleteResponse
 */
export interface LiveActivityStreamDeleteResponse {
    /**
     * 
     * @type {boolean}
     * @memberof LiveActivityStreamDeleteResponse
     */
    success: boolean;
    /**
     * 
     * @type {string}
     * @memberof LiveActivityStreamDeleteResponse
     */
    operation: LiveActivityStreamDeleteResponseOperationEnum;
    /**
     * 
     * @type {string}
     * @memberof LiveActivityStreamDeleteResponse
     */
    stream_key: string;
    /**
     * 
     * @type {string}
     * @memberof LiveActivityStreamDeleteResponse
     */
    activity_id?: string | null;
    /**
     * 
     * @type {number}
     * @memberof LiveActivityStreamDeleteResponse
     */
    devices_queued?: number;
    /**
     * 
     * @type {number}
     * @memberof LiveActivityStreamDeleteResponse
     */
    devices_notified?: number;
    /**
     * 
     * @type {string}
     * @memberof LiveActivityStreamDeleteResponse
     */
    timestamp: string;
    /**
     * True when the stream was already ended and the request had no effect.
     * @type {boolean}
     * @memberof LiveActivityStreamDeleteResponse
     */
    ignored?: boolean;
    /**
     * 
     * @type {string}
     * @memberof LiveActivityStreamDeleteResponse
     */
    message?: string;
    /**
     * 
     * @type {boolean}
     * @memberof LiveActivityStreamDeleteResponse
     */
    forced_completion?: boolean;
    /**
     * Present when the stream had a current Live Activity. True when the end was sent to at least one device, or queued for a device that has not registered yet. False when no device received it, so the Live Activity may stay on the Lock Screen until iOS removes it or someone dismisses it.
     * @type {boolean}
     * @memberof LiveActivityStreamDeleteResponse
     */
    delivered?: boolean;
    /**
     * Explains why the end may not have removed the Live Activity, for example because iOS had already ended a Live Activity that started more than 8 hours ago.
     * @type {string}
     * @memberof LiveActivityStreamDeleteResponse
     */
    warning?: string;
    /**
     * Per-device delivery errors when some devices could not be reached.
     * @type {Array<string>}
     * @memberof LiveActivityStreamDeleteResponse
     */
    errors?: Array<string>;
}


/**
 * @export
 */
export const LiveActivityStreamDeleteResponseOperationEnum = {
    Ended: 'ended'
} as const;
export type LiveActivityStreamDeleteResponseOperationEnum = typeof LiveActivityStreamDeleteResponseOperationEnum[keyof typeof LiveActivityStreamDeleteResponseOperationEnum];

/**
 * Returned after a managed stream request is reconciled.
 * @export
 * @interface LiveActivityStreamPutResponse
 */
export interface LiveActivityStreamPutResponse {
    /**
     * 
     * @type {boolean}
     * @memberof LiveActivityStreamPutResponse
     */
    success: boolean;
    /**
     * `paused` means the stream is paused: the update shows nothing, and resuming the stream shows the newest one.
     * @type {string}
     * @memberof LiveActivityStreamPutResponse
     */
    operation: LiveActivityStreamPutResponseOperationEnum;
    /**
     * 
     * @type {string}
     * @memberof LiveActivityStreamPutResponse
     */
    stream_key: string;
    /**
     * 
     * @type {string}
     * @memberof LiveActivityStreamPutResponse
     */
    activity_id?: string | null;
    /**
     * 
     * @type {string}
     * @memberof LiveActivityStreamPutResponse
     */
    previous_activity_id?: string;
    /**
     * 
     * @type {number}
     * @memberof LiveActivityStreamPutResponse
     */
    devices_notified?: number;
    /**
     * 
     * @type {number}
     * @memberof LiveActivityStreamPutResponse
     */
    devices_queued?: number;
    /**
     * 
     * @type {number}
     * @memberof LiveActivityStreamPutResponse
     */
    users_notified?: number;
    /**
     * 
     * @type {Array<string>}
     * @memberof LiveActivityStreamPutResponse
     */
    effective_channel_slugs?: Array<string>;
    /**
     * Optional tags to organize and filter notification history.
     * @type {Array<string>}
     * @memberof LiveActivityStreamPutResponse
     */
    tags?: Array<string>;
    /**
     * Present on `updated` responses when the current Live Activity has received more than 12 updates and has averaged more than one update every 2 minutes since it started. The update is still sent, but iOS may throttle Live Activities that update this often.
     * @type {string}
     * @memberof LiveActivityStreamPutResponse
     */
    warning?: string;
    /**
     * 
     * @type {string}
     * @memberof LiveActivityStreamPutResponse
     */
    timestamp: string;
    /**
     * True when the request had no effect.
     * @type {boolean}
     * @memberof LiveActivityStreamPutResponse
     */
    ignored?: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof LiveActivityStreamPutResponse
     */
    remote_push_sent?: boolean;
    /**
     * 
     * @type {string}
     * @memberof LiveActivityStreamPutResponse
     */
    message?: string;
    /**
     * Per-device delivery errors when some devices could not be reached.
     * @type {Array<string>}
     * @memberof LiveActivityStreamPutResponse
     */
    errors?: Array<string>;
}


/**
 * @export
 */
export const LiveActivityStreamPutResponseOperationEnum = {
    Started: 'started',
    Updated: 'updated',
    Rotated: 'rotated',
    Noop: 'noop',
    Paused: 'paused'
} as const;
export type LiveActivityStreamPutResponseOperationEnum = typeof LiveActivityStreamPutResponseOperationEnum[keyof typeof LiveActivityStreamPutResponseOperationEnum];

/**
 * Send the latest state for a managed Live Activity stream. channels is the streamlined form for stream targeting. target.channels is also accepted for compatibility. If both are provided, they must match.
 * @export
 * @interface LiveActivityStreamRequest
 */
export interface LiveActivityStreamRequest {
    /**
     * Additional information shown in notification and Live Activity details in ActivitySmith. Not displayed in the Push Notification or Live Activity on the device. Values must be strings, finite numbers, or booleans. At most 50 entries and 16 KB of serialized UTF-8 JSON. Omit on updates to preserve existing Metadata; send {} to clear it.
     * @type {{ [key: string]: MetadataValue; }}
     * @memberof LiveActivityStreamRequest
     */
    metadata?: { [key: string]: MetadataValue; };
    /**
     * 
     * @type {StreamContentState}
     * @memberof LiveActivityStreamRequest
     */
    content_state: StreamContentState;
    /**
     * 
     * @type {LiveActivityAction}
     * @memberof LiveActivityStreamRequest
     */
    action?: LiveActivityAction;
    /**
     * Optional secondary action button. Supported for alert, progress, segmented_progress, and value Live Activities. Uses the same open_url and webhook shapes as action, including app URL schemes and dismiss_after_action.
     * @type {LiveActivityAction}
     * @memberof LiveActivityStreamRequest
     */
    secondary_action?: LiveActivityAction;
    /**
     * 
     * @type {AlertPayload}
     * @memberof LiveActivityStreamRequest
     */
    alert?: AlertPayload;
    /**
     * Channel slugs. When omitted, API key scope determines recipients.
     * @type {Array<string>}
     * @memberof LiveActivityStreamRequest
     */
    channels?: Array<string>;
    /**
     * 
     * @type {ChannelTarget}
     * @memberof LiveActivityStreamRequest
     */
    target?: ChannelTarget;
    /**
     * Optional tags to organize and filter notification history.
     * @type {Array<string>}
     * @memberof LiveActivityStreamRequest
     */
    tags?: Array<string>;
    /**
     * Optional sound for this call. A call that starts a Live Activity plays the Live Activities sound picked on the device unless you set one. Updates are silent unless you set one. iOS plays an update sound only while the screen is on. Sounds bundled with the ActivitySmith app: `arrive`, `bell`, `bells`, `bitflip`, `bloom`, `callout`, `chime`, `coin`, `corrupt`, `crest`, `cue`, `ding`, `drop`, `ember`, `emblem`, `flourish`, `glimmer`, `glint`, `glitch`, `lantern`, `nightfall`, `nudge`, `pixel`, `pop`, `signal`, `streak`, `tally`, `wand`, `whoosh`, `zip`. Use `default` for the sound picked on the device, or `none` for no sound.
     * @type {string}
     * @memberof LiveActivityStreamRequest
     */
    sound?: string;
    /**
     * Optional order when several Live Activities run at once, from 0 to 100. iOS shows the Live Activity with the highest score in the Dynamic Island and first on the Lock Screen. It changes only the order, never delivery. Omit it to keep the stream's current score; a stream without one uses the iOS default order. The score carries over when the stream starts a new Live Activity.
     * @type {number}
     * @memberof LiveActivityStreamRequest
     */
    relevance_score?: number;
    /**
     * Apply this update at this time instead of now, up to 30 days ahead. Use ISO 8601 with a time zone, such as `2027-01-05T09:00:00Z`. The response is then `202` with a `schedule_id`. Send `send_at` or `send_in_seconds`, not both.
     * @type {string}
     * @memberof LiveActivityStreamRequest
     */
    send_at?: string;
    /**
     * Apply this update after this many seconds instead of now, up to 30 days. It counts from when ActivitySmith gets the request, so your own clock does not matter. The response is then `202` with a `schedule_id`.
     * @type {number}
     * @memberof LiveActivityStreamRequest
     */
    send_in_seconds?: number;
}
/**
 * Update an existing Live Activity by activity_id.
 * @export
 * @interface LiveActivityUpdateRequest
 */
export interface LiveActivityUpdateRequest {
    /**
     * Additional information shown in notification and Live Activity details in ActivitySmith. Not displayed in the Push Notification or Live Activity on the device. Values must be strings, finite numbers, or booleans. At most 50 entries and 16 KB of serialized UTF-8 JSON. Omit on updates to preserve existing Metadata; send {} to clear it.
     * @type {{ [key: string]: MetadataValue; }}
     * @memberof LiveActivityUpdateRequest
     */
    metadata?: { [key: string]: MetadataValue; };
    /**
     * 
     * @type {string}
     * @memberof LiveActivityUpdateRequest
     */
    activity_id: string;
    /**
     * Tags for notification history. Omit to keep existing Tags, supply an array to replace them, or send an empty array to clear them.
     * @type {Array<string>}
     * @memberof LiveActivityUpdateRequest
     */
    tags?: Array<string>;
    /**
     * 
     * @type {ContentStateUpdate}
     * @memberof LiveActivityUpdateRequest
     */
    content_state: ContentStateUpdate;
    /**
     * 
     * @type {LiveActivityAction}
     * @memberof LiveActivityUpdateRequest
     */
    action?: LiveActivityAction;
    /**
     * Optional secondary action button. Supported for alert, progress, segmented_progress, and value Live Activities. Uses the same open_url and webhook shapes as action, including app URL schemes and dismiss_after_action.
     * @type {LiveActivityAction}
     * @memberof LiveActivityUpdateRequest
     */
    secondary_action?: LiveActivityAction;
    /**
     * Optional sound for this update. Updates are silent unless you set one. iOS plays the sound only while the screen is on. Sounds bundled with the ActivitySmith app: `arrive`, `bell`, `bells`, `bitflip`, `bloom`, `callout`, `chime`, `coin`, `corrupt`, `crest`, `cue`, `ding`, `drop`, `ember`, `emblem`, `flourish`, `glimmer`, `glint`, `glitch`, `lantern`, `nightfall`, `nudge`, `pixel`, `pop`, `signal`, `streak`, `tally`, `wand`, `whoosh`, `zip`. Use `default` for the sound picked on the device, or `none` for no sound.
     * @type {string}
     * @memberof LiveActivityUpdateRequest
     */
    sound?: string;
    /**
     * Optional new order for this Live Activity, from 0 to 100. Higher scores show first in the Dynamic Island and on the Lock Screen. Omit it to keep the current score.
     * @type {number}
     * @memberof LiveActivityUpdateRequest
     */
    relevance_score?: number;
}
/**
 * Returned after a Live Activity update is sent or queued.
 * @export
 * @interface LiveActivityUpdateResponse
 */
export interface LiveActivityUpdateResponse {
    /**
     * 
     * @type {boolean}
     * @memberof LiveActivityUpdateResponse
     */
    success: boolean;
    /**
     * 
     * @type {string}
     * @memberof LiveActivityUpdateResponse
     */
    activity_id: string;
    /**
     * 
     * @type {number}
     * @memberof LiveActivityUpdateResponse
     */
    devices_queued?: number;
    /**
     * 
     * @type {number}
     * @memberof LiveActivityUpdateResponse
     */
    devices_notified?: number;
    /**
     * 
     * @type {string}
     * @memberof LiveActivityUpdateResponse
     */
    timestamp: string;
    /**
     * 
     * @type {number}
     * @memberof LiveActivityUpdateResponse
     */
    users_notified?: number;
    /**
     * 
     * @type {Array<string>}
     * @memberof LiveActivityUpdateResponse
     */
    effective_channel_slugs?: Array<string>;
    /**
     * Optional tags to organize and filter notification history.
     * @type {Array<string>}
     * @memberof LiveActivityUpdateResponse
     */
    tags?: Array<string>;
    /**
     * Present when the update started a new Live Activity for a managed stream.
     * @type {string}
     * @memberof LiveActivityUpdateResponse
     */
    operation?: string;
    /**
     * 
     * @type {string}
     * @memberof LiveActivityUpdateResponse
     */
    stream_key?: string;
    /**
     * 
     * @type {string}
     * @memberof LiveActivityUpdateResponse
     */
    previous_activity_id?: string;
    /**
     * Per-device delivery errors when some devices could not be reached.
     * @type {Array<string>}
     * @memberof LiveActivityUpdateResponse
     */
    errors?: Array<string>;
}
/**
 * @type LiveActivityValue
 * A formatted string or finite numeric Live Activity value. String formatting is preserved.
 * @export
 */
export type LiveActivityValue = number | string;

/**
 * 
 * @export
 */
export const LiveActivityWebhookMethod = {
    Get: 'GET',
    Post: 'POST'
} as const;
export type LiveActivityWebhookMethod = typeof LiveActivityWebhookMethod[keyof typeof LiveActivityWebhookMethod];

/**
 * @type MetadataValue
 * 
 * @export
 */
export type MetadataValue = boolean | number | string;
/**
 * 
 * @export
 * @interface Metric
 */
export interface Metric {
    /**
     * 
     * @type {string}
     * @memberof Metric
     */
    public_id: string;
    /**
     * 
     * @type {string}
     * @memberof Metric
     */
    key: string;
    /**
     * 
     * @type {string}
     * @memberof Metric
     */
    label: string;
    /**
     * 
     * @type {string}
     * @memberof Metric
     */
    format: MetricFormatEnum;
    /**
     * 
     * @type {string}
     * @memberof Metric
     */
    currency_code: string | null;
    /**
     * 
     * @type {string}
     * @memberof Metric
     */
    unit: string | null;
    /**
     * 
     * @type {string}
     * @memberof Metric
     */
    unit_spacing: MetricUnitSpacingEnum;
    /**
     * 
     * @type {any}
     * @memberof Metric
     */
    latest_value: any | null;
    /**
     * 
     * @type {string}
     * @memberof Metric
     */
    latest_value_at: string | null;
    /**
     * 
     * @type {string}
     * @memberof Metric
     */
    created_at: string;
    /**
     * 
     * @type {string}
     * @memberof Metric
     */
    updated_at: string;
}


/**
 * @export
 */
export const MetricFormatEnum = {
    Number: 'number',
    Currency: 'currency',
    Percent: 'percent',
    Unit: 'unit',
    String: 'string'
} as const;
export type MetricFormatEnum = typeof MetricFormatEnum[keyof typeof MetricFormatEnum];

/**
 * @export
 */
export const MetricUnitSpacingEnum = {
    None: 'none',
    Space: 'space'
} as const;
export type MetricUnitSpacingEnum = typeof MetricUnitSpacingEnum[keyof typeof MetricUnitSpacingEnum];

/**
 * 
 * @export
 * @interface MetricError
 */
export interface MetricError {
    /**
     * 
     * @type {string}
     * @memberof MetricError
     */
    error: string;
    /**
     * 
     * @type {string}
     * @memberof MetricError
     */
    message?: string;
}
/**
 * 
 * @export
 * @interface MetricResponse
 */
export interface MetricResponse {
    /**
     * 
     * @type {Metric}
     * @memberof MetricResponse
     */
    metric: Metric;
}
/**
 * Metric definition. Omitted fields keep their current values, or use defaults for a new metric: a label made from the key and the number format.
 * @export
 * @interface MetricUpsertRequest
 */
export interface MetricUpsertRequest {
    /**
     * Name shown on the widget.
     * @type {string}
     * @memberof MetricUpsertRequest
     */
    label?: string;
    /**
     * How widgets display the value: number (1,234), currency (requires currency_code), percent (send 99.9 to show 99.9%), unit (a number with a unit suffix, such as 120 ms), or string (text up to 64 characters). Defaults to number for a new metric.
     * @type {string}
     * @memberof MetricUpsertRequest
     */
    format?: MetricUpsertRequestFormatEnum;
    /**
     * 3-letter ISO 4217 currency code, such as USD. Required for the currency format.
     * @type {string}
     * @memberof MetricUpsertRequest
     */
    currency_code?: string;
    /**
     * Unit suffix for the unit format, such as ms or GB.
     * @type {string}
     * @memberof MetricUpsertRequest
     */
    unit?: string;
    /**
     * For the unit format: none shows 120ms, space shows 120 ms.
     * @type {string}
     * @memberof MetricUpsertRequest
     */
    unit_spacing?: MetricUpsertRequestUnitSpacingEnum;
}


/**
 * @export
 */
export const MetricUpsertRequestFormatEnum = {
    Number: 'number',
    Currency: 'currency',
    Percent: 'percent',
    Unit: 'unit',
    String: 'string'
} as const;
export type MetricUpsertRequestFormatEnum = typeof MetricUpsertRequestFormatEnum[keyof typeof MetricUpsertRequestFormatEnum];

/**
 * @export
 */
export const MetricUpsertRequestUnitSpacingEnum = {
    None: 'none',
    Space: 'space'
} as const;
export type MetricUpsertRequestUnitSpacingEnum = typeof MetricUpsertRequestUnitSpacingEnum[keyof typeof MetricUpsertRequestUnitSpacingEnum];

/**
 * Latest metric value to display in widgets.
 * @export
 * @interface MetricValueUpdateRequest
 */
export interface MetricValueUpdateRequest {
    /**
     * 
     * @type {MetricValueUpdateRequestValue}
     * @memberof MetricValueUpdateRequest
     */
    value: MetricValueUpdateRequestValue;
    /**
     * Optional ISO timestamp for when the metric value was measured. Defaults to the server receive time.
     * @type {string}
     * @memberof MetricValueUpdateRequest
     */
    timestamp?: string;
}
/**
 * @type MetricValueUpdateRequestValue
 * 
 * @export
 */
export type MetricValueUpdateRequestValue = number | string;
/**
 * 
 * @export
 * @interface MetricValueUpdateResponse
 */
export interface MetricValueUpdateResponse {
    /**
     * 
     * @type {boolean}
     * @memberof MetricValueUpdateResponse
     */
    success: boolean;
    /**
     * true when this request created the metric because no metric used the key yet.
     * @type {boolean}
     * @memberof MetricValueUpdateResponse
     */
    created?: boolean;
}
/**
 * 
 * @export
 * @interface NoRecipientsError
 */
export interface NoRecipientsError {
    /**
     * 
     * @type {string}
     * @memberof NoRecipientsError
     */
    error: string;
    /**
     * Machine-readable reason. no_paired_devices: the account has no active paired iOS devices; pair an iPhone with the ActivitySmith app. no_recipients_found: devices are paired, but none matched the targeted channels. live_activity_token_missing: Live Activity requests only; a device is paired, but it can't start Live Activities until the ActivitySmith app is opened on it. scheduled_send_limit_reached: the request has `send_at` or `send_in_seconds`, but the account already has 500 scheduled sends waiting; cancel some or wait. Treat unknown values as a generic no-delivery error.
     * @type {string}
     * @memberof NoRecipientsError
     */
    code?: string;
    /**
     * 
     * @type {string}
     * @memberof NoRecipientsError
     */
    message: string;
    /**
     * ActivitySmith App Store link. Present when code is no_paired_devices.
     * @type {string}
     * @memberof NoRecipientsError
     */
    app_store_url?: string;
    /**
     * 
     * @type {Array<string>}
     * @memberof NoRecipientsError
     */
    effective_channel_slugs?: Array<string>;
}
/**
 * 
 * @export
 * @interface NotFoundError
 */
export interface NotFoundError {
    /**
     * 
     * @type {string}
     * @memberof NotFoundError
     */
    error: string;
    /**
     * 
     * @type {string}
     * @memberof NotFoundError
     */
    message: string;
}

/**
 * How urgently iOS presents the notification. `passive` arrives quietly in the notification list without sound or lighting up the screen. `active` is normal delivery and the default when omitted. `time-sensitive` can break through Focus and Scheduled Summary when the user allows Time Sensitive Notifications for ActivitySmith.
 * @export
 */
export const PushInterruptionLevel = {
    Passive: 'passive',
    Active: 'active',
    TimeSensitive: 'time-sensitive'
} as const;
export type PushInterruptionLevel = typeof PushInterruptionLevel[keyof typeof PushInterruptionLevel];

/**
 * 
 * @export
 * @interface PushNotificationAction
 */
export interface PushNotificationAction {
    [key: string]: any | any;
    /**
     * Button title displayed in iOS expanded notification UI.
     * @type {string}
     * @memberof PushNotificationAction
     */
    title: string;
    /**
     * 
     * @type {PushNotificationActionType}
     * @memberof PushNotificationAction
     */
    type: PushNotificationActionType;
    /**
     * Action URL. For open_url, use HTTP, HTTPS, Shortcuts, or an installed app’s custom URL scheme, such as spotify:// or spotify:track:123. Custom app schemes have no web fallback. Internal and executable schemes are blocked. For webhook, use an HTTPS URL called by the ActivitySmith backend.
     * @type {string}
     * @memberof PushNotificationAction
     */
    url: string;
    /**
     * Webhook HTTP method. Used only when type=webhook.
     * @type {PushNotificationWebhookMethod}
     * @memberof PushNotificationAction
     */
    method?: PushNotificationWebhookMethod;
    /**
     * Optional webhook payload body. Used only when type=webhook.
     * @type {object}
     * @memberof PushNotificationAction
     */
    body?: object;
}

/**
 * 
 * @export
 */
export const PushNotificationActionType = {
    OpenUrl: 'open_url',
    Webhook: 'webhook'
} as const;
export type PushNotificationActionType = typeof PushNotificationActionType[keyof typeof PushNotificationActionType];

/**
 * Dismissal result. Devices clear the notification after this response, so it does not confirm that any device has cleared it.
 * @export
 * @interface PushNotificationDismissResponse
 */
export interface PushNotificationDismissResponse {
    /**
     * True when the dismissal is recorded.
     * @type {boolean}
     * @memberof PushNotificationDismissResponse
     */
    success: boolean;
    /**
     * ID of the dismissed Push Notification.
     * @type {string}
     * @memberof PushNotificationDismissResponse
     */
    notification_id: string;
    /**
     * When the notification was first dismissed. Repeat calls return the same time.
     * @type {string}
     * @memberof PushNotificationDismissResponse
     */
    dismissed_at: string;
}
/**
 * Replacement content. title, subtitle, message, redirection, media, icon, actions, and payload fully replace the original values. Omit metadata or tags to keep the stored values; send {} or [] to clear them.
 * @export
 * @interface PushNotificationReplaceRequest
 */
export interface PushNotificationReplaceRequest {
    [key: string]: any | any;
    /**
     * Additional information shown in notification and Live Activity details in ActivitySmith. Not displayed in the Push Notification or Live Activity on the device. Values must be strings, finite numbers, or booleans. At most 50 entries and 16 KB of serialized UTF-8 JSON. Omit on updates to preserve existing Metadata; send {} to clear it.
     * @type {{ [key: string]: MetadataValue; }}
     * @memberof PushNotificationReplaceRequest
     */
    metadata?: { [key: string]: MetadataValue; };
    /**
     * 
     * @type {string}
     * @memberof PushNotificationReplaceRequest
     */
    title: string;
    /**
     * Optional message body. Apple limits a notification to 4 KB, so a longer message is shortened on the device. Notification history keeps up to 16 KB.
     * @type {string}
     * @memberof PushNotificationReplaceRequest
     */
    message?: string;
    /**
     * 
     * @type {string}
     * @memberof PushNotificationReplaceRequest
     */
    subtitle?: string;
    /**
     * Optional HTTPS image URL without credentials for a custom notification icon. If the image cannot be loaded, the app icon is used. iOS may omit subtitle when displaying a custom icon.
     * @type {string}
     * @memberof PushNotificationReplaceRequest
     */
    icon?: string;
    /**
     * Optional HTTPS URL for an image, audio file, or video that users can preview or play when they expand the notification. If `redirection` is omitted, tapping the notification opens this URL. Cannot be combined with `actions`.
     * @type {string}
     * @memberof PushNotificationReplaceRequest
     */
    media?: string;
    /**
     * Optional HTTP, HTTPS, Shortcuts, or installed app URL opened when the user taps the notification body. Custom schemes such as spotify:// and spotify:track:123 require an installed handler; no web fallback is provided. Internal and executable schemes are blocked. Overrides the default tap target from media.
     * @type {string}
     * @memberof PushNotificationReplaceRequest
     */
    redirection?: string;
    /**
     * Optional interactive actions shown when users expand the notification. Cannot be combined with `media`.
     * @type {Array<PushNotificationAction>}
     * @memberof PushNotificationReplaceRequest
     */
    actions?: Array<PushNotificationAction>;
    /**
     * Optional custom JSON delivered with the notification. It counts toward Apple's 4 KB limit. Use `metadata` for details that only need to appear in the app.
     * @type {object}
     * @memberof PushNotificationReplaceRequest
     */
    payload?: object;
    /**
     * 
     * @type {number}
     * @memberof PushNotificationReplaceRequest
     */
    badge?: number;
    /**
     * Optional tags to organize and filter notification history.
     * @type {Array<string>}
     * @memberof PushNotificationReplaceRequest
     */
    tags?: Array<string>;
}
/**
 * Apple APNs acceptance result for the replacement. Acceptance does not confirm device delivery or presentation.
 * @export
 * @interface PushNotificationReplaceResponse
 */
export interface PushNotificationReplaceResponse {
    /**
     * True when APNs accepts the replacement for at least one device.
     * @type {boolean}
     * @memberof PushNotificationReplaceResponse
     */
    success: boolean;
    /**
     * ID of the replaced Push Notification. It stays the same, so you can replace it again.
     * @type {string}
     * @memberof PushNotificationReplaceResponse
     */
    notification_id: string;
    /**
     * Number of device tokens for which APNs accepted the notification, without confirming on-device delivery.
     * @type {number}
     * @memberof PushNotificationReplaceResponse
     */
    devices_notified?: number;
    /**
     * 
     * @type {number}
     * @memberof PushNotificationReplaceResponse
     */
    users_notified?: number;
    /**
     * 
     * @type {Array<string>}
     * @memberof PushNotificationReplaceResponse
     */
    effective_channel_slugs?: Array<string>;
    /**
     * Optional tags to organize and filter notification history.
     * @type {Array<string>}
     * @memberof PushNotificationReplaceResponse
     */
    tags?: Array<string>;
    /**
     * 
     * @type {string}
     * @memberof PushNotificationReplaceResponse
     */
    timestamp: string;
}
/**
 * 
 * @export
 * @interface PushNotificationRequest
 */
export interface PushNotificationRequest {
    [key: string]: any | any;
    /**
     * Additional information shown in notification and Live Activity details in ActivitySmith. Not displayed in the Push Notification or Live Activity on the device. Values must be strings, finite numbers, or booleans. At most 50 entries and 16 KB of serialized UTF-8 JSON. Omit on updates to preserve existing Metadata; send {} to clear it.
     * @type {{ [key: string]: MetadataValue; }}
     * @memberof PushNotificationRequest
     */
    metadata?: { [key: string]: MetadataValue; };
    /**
     * 
     * @type {string}
     * @memberof PushNotificationRequest
     */
    title: string;
    /**
     * Optional message body. Apple limits a notification to 4 KB, so a longer message is shortened on the device. Notification history keeps up to 16 KB.
     * @type {string}
     * @memberof PushNotificationRequest
     */
    message?: string;
    /**
     * 
     * @type {string}
     * @memberof PushNotificationRequest
     */
    subtitle?: string;
    /**
     * Optional HTTPS image URL without credentials for a custom notification icon. If the image cannot be loaded, the app icon is used. iOS may omit subtitle when displaying a custom icon.
     * @type {string}
     * @memberof PushNotificationRequest
     */
    icon?: string;
    /**
     * Optional. How urgently iOS presents the notification: `passive` (quiet, no sound or screen wake), `active` (default), or `time-sensitive` (can break through Focus and Scheduled Summary when allowed). Omit for normal delivery.
     * @type {PushInterruptionLevel}
     * @memberof PushNotificationRequest
     */
    interruption_level?: PushInterruptionLevel;
    /**
     * Optional HTTPS URL for an image, audio file, or video that users can preview or play when they expand the notification. If `redirection` is omitted, tapping the notification opens this URL. Cannot be combined with `actions`.
     * @type {string}
     * @memberof PushNotificationRequest
     */
    media?: string;
    /**
     * Optional HTTP, HTTPS, Shortcuts, or installed app URL opened when the user taps the notification body. Custom schemes such as spotify:// and spotify:track:123 require an installed handler; no web fallback is provided. Internal and executable schemes are blocked. Overrides the default tap target from media.
     * @type {string}
     * @memberof PushNotificationRequest
     */
    redirection?: string;
    /**
     * Optional interactive actions shown when users expand the notification. Cannot be combined with `media`.
     * @type {Array<PushNotificationAction>}
     * @memberof PushNotificationRequest
     */
    actions?: Array<PushNotificationAction>;
    /**
     * Optional custom JSON delivered with the notification. It counts toward Apple's 4 KB limit. Use `metadata` for details that only need to appear in the app.
     * @type {object}
     * @memberof PushNotificationRequest
     */
    payload?: object;
    /**
     * 
     * @type {number}
     * @memberof PushNotificationRequest
     */
    badge?: number;
    /**
     * Optional sound for this Push Notification. Omit it to play the Push Notifications sound picked on the device. Passive Push Notifications play no sound. Sounds bundled with the ActivitySmith app: `arrive`, `bell`, `bells`, `bitflip`, `bloom`, `callout`, `chime`, `coin`, `corrupt`, `crest`, `cue`, `ding`, `drop`, `ember`, `emblem`, `flourish`, `glimmer`, `glint`, `glitch`, `lantern`, `nightfall`, `nudge`, `pixel`, `pop`, `signal`, `streak`, `tally`, `wand`, `whoosh`, `zip`. Use `default` for the sound picked on the device, or `none` for no sound.
     * @type {string}
     * @memberof PushNotificationRequest
     */
    sound?: string;
    /**
     * 
     * @type {ChannelTarget}
     * @memberof PushNotificationRequest
     */
    target?: ChannelTarget;
    /**
     * Optional tags to organize and filter notification history.
     * @type {Array<string>}
     * @memberof PushNotificationRequest
     */
    tags?: Array<string>;
    /**
     * Send the Push Notification at this time instead of now, up to 30 days ahead. Use ISO 8601 with a time zone, such as `2027-01-05T09:00:00Z`. The response is then `202` with a `schedule_id`. Send `send_at` or `send_in_seconds`, not both.
     * @type {string}
     * @memberof PushNotificationRequest
     */
    send_at?: string;
    /**
     * Send the Push Notification after this many seconds instead of now, up to 30 days. It counts from when ActivitySmith gets the request, so your own clock does not matter. The response is then `202` with a `schedule_id`.
     * @type {number}
     * @memberof PushNotificationRequest
     */
    send_in_seconds?: number;
}
/**
 * Apple APNs acceptance result. Acceptance does not confirm device delivery or presentation. Alerts remain eligible for APNs delivery retries for 24 hours; device settings and APNs storage policies still apply.
 * @export
 * @interface PushNotificationResponse
 */
export interface PushNotificationResponse {
    /**
     * True when APNs accepts the notification for at least one targeted device.
     * @type {boolean}
     * @memberof PushNotificationResponse
     */
    success: boolean;
    /**
     * ID of this Push Notification. Pass it to `PUT /push-notification/{notification_id}` to replace the notification later.
     * @type {string}
     * @memberof PushNotificationResponse
     */
    notification_id?: string;
    /**
     * Number of device tokens for which APNs accepted the notification, without confirming on-device delivery.
     * @type {number}
     * @memberof PushNotificationResponse
     */
    devices_notified?: number;
    /**
     * 
     * @type {number}
     * @memberof PushNotificationResponse
     */
    users_notified?: number;
    /**
     * 
     * @type {Array<string>}
     * @memberof PushNotificationResponse
     */
    effective_channel_slugs?: Array<string>;
    /**
     * Optional tags to organize and filter notification history.
     * @type {Array<string>}
     * @memberof PushNotificationResponse
     */
    tags?: Array<string>;
    /**
     * 
     * @type {string}
     * @memberof PushNotificationResponse
     */
    timestamp: string;
    /**
     * Number of device tokens targeted.
     * @type {number}
     * @memberof PushNotificationResponse
     */
    devices_targeted?: number;
    /**
     * Number of device tokens deactivated because APNs reported them unregistered.
     * @type {number}
     * @memberof PushNotificationResponse
     */
    devices_deactivated?: number;
    /**
     * Number of targeted device tokens APNs reported as unregistered.
     * @type {number}
     * @memberof PushNotificationResponse
     */
    devices_unregistered?: number;
    /**
     * True when the request was an integration connection test and no paired devices were available.
     * @type {boolean}
     * @memberof PushNotificationResponse
     */
    credential_test?: boolean;
    /**
     * 
     * @type {string}
     * @memberof PushNotificationResponse
     */
    message?: string;
}

/**
 * 
 * @export
 */
export const PushNotificationWebhookMethod = {
    Get: 'GET',
    Post: 'POST'
} as const;
export type PushNotificationWebhookMethod = typeof PushNotificationWebhookMethod[keyof typeof PushNotificationWebhookMethod];

/**
 * 
 * @export
 * @interface RateLimitError
 */
export interface RateLimitError {
    /**
     * 
     * @type {string}
     * @memberof RateLimitError
     */
    code?: RateLimitErrorCodeEnum;
    /**
     * 
     * @type {string}
     * @memberof RateLimitError
     */
    error: string;
    /**
     * 
     * @type {string}
     * @memberof RateLimitError
     */
    message: string;
}


/**
 * @export
 */
export const RateLimitErrorCodeEnum = {
    RateLimited: 'rate_limited'
} as const;
export type RateLimitErrorCodeEnum = typeof RateLimitErrorCodeEnum[keyof typeof RateLimitErrorCodeEnum];

/**
 * A Push Notification or Live Activity update that you scheduled with `send_at` or `send_in_seconds`.
 * @export
 * @interface ScheduledSend
 */
export interface ScheduledSend {
    /**
     * ID of the scheduled send. Use it to read or cancel this send.
     * @type {string}
     * @memberof ScheduledSend
     */
    schedule_id: string;
    /**
     * What it sends: a Push Notification, a Live Activity stream update (`PUT /live-activity/stream/{stream_key}`), or a stream end (`DELETE /live-activity/stream/{stream_key}`).
     * @type {string}
     * @memberof ScheduledSend
     */
    kind: ScheduledSendKindEnum;
    /**
     * `scheduled`: waiting for its send time. `sending`: being sent now. `sent`: went through. `failed`: did not go through. `cancelled`: stopped before it went out.
     * @type {string}
     * @memberof ScheduledSend
     */
    status: ScheduledSendStatusEnum;
    /**
     * Why it failed or was cancelled, such as `cancelled_by_request`, `api_key_deleted`, or the `code` the send returned. Null otherwise.
     * @type {string}
     * @memberof ScheduledSend
     */
    status_reason: string | null;
    /**
     * The send time. It goes out within a few seconds of it.
     * @type {string}
     * @memberof ScheduledSend
     */
    send_at: string;
    /**
     * The Live Activity stream key, or null for Push Notifications.
     * @type {string}
     * @memberof ScheduledSend
     */
    stream_key: string | null;
    /**
     * The request body it will send, without `send_at` and `send_in_seconds`.
     * @type {object}
     * @memberof ScheduledSend
     */
    request: object;
    /**
     * Null until it goes out. Then it holds `http_status` and the main fields of the send response, such as `notification_id`, `activity_id`, `devices_notified`, `code`, and `message`.
     * @type {object}
     * @memberof ScheduledSend
     */
    result: object | null;
    /**
     * 
     * @type {string}
     * @memberof ScheduledSend
     */
    created_at: string;
    /**
     * When it was sent, failed, or was cancelled.
     * @type {string}
     * @memberof ScheduledSend
     */
    finished_at: string | null;
}


/**
 * @export
 */
export const ScheduledSendKindEnum = {
    PushNotification: 'push_notification',
    LiveActivityStreamSet: 'live_activity_stream_set',
    LiveActivityStreamEnd: 'live_activity_stream_end'
} as const;
export type ScheduledSendKindEnum = typeof ScheduledSendKindEnum[keyof typeof ScheduledSendKindEnum];

/**
 * @export
 */
export const ScheduledSendStatusEnum = {
    Scheduled: 'scheduled',
    Sending: 'sending',
    Sent: 'sent',
    Failed: 'failed',
    Cancelled: 'cancelled'
} as const;
export type ScheduledSendStatusEnum = typeof ScheduledSendStatusEnum[keyof typeof ScheduledSendStatusEnum];

/**
 * Returned with `202` when the request has `send_at` or `send_in_seconds`. Nothing is sent yet.
 * @export
 * @interface ScheduledSendAcceptedResponse
 */
export interface ScheduledSendAcceptedResponse {
    /**
     * 
     * @type {boolean}
     * @memberof ScheduledSendAcceptedResponse
     */
    success: boolean;
    /**
     * Always true. ActivitySmith stored the request and sends it at `send_at`.
     * @type {boolean}
     * @memberof ScheduledSendAcceptedResponse
     */
    scheduled: boolean;
    /**
     * ID of the scheduled send. Use it to read or cancel this send.
     * @type {string}
     * @memberof ScheduledSendAcceptedResponse
     */
    schedule_id: string;
    /**
     * What it sends: a Push Notification, a Live Activity stream update (`PUT /live-activity/stream/{stream_key}`), or a stream end (`DELETE /live-activity/stream/{stream_key}`).
     * @type {string}
     * @memberof ScheduledSendAcceptedResponse
     */
    kind: ScheduledSendAcceptedResponseKindEnum;
    /**
     * `scheduled`: waiting for its send time. `sending`: being sent now. `sent`: went through. `failed`: did not go through. `cancelled`: stopped before it went out.
     * @type {string}
     * @memberof ScheduledSendAcceptedResponse
     */
    status: ScheduledSendAcceptedResponseStatusEnum;
    /**
     * Why it failed or was cancelled, such as `cancelled_by_request`, `api_key_deleted`, or the `code` the send returned. Null otherwise.
     * @type {string}
     * @memberof ScheduledSendAcceptedResponse
     */
    status_reason: string | null;
    /**
     * The send time. It goes out within a few seconds of it.
     * @type {string}
     * @memberof ScheduledSendAcceptedResponse
     */
    send_at: string;
    /**
     * The Live Activity stream key, or null for Push Notifications.
     * @type {string}
     * @memberof ScheduledSendAcceptedResponse
     */
    stream_key: string | null;
    /**
     * The request body it will send, without `send_at` and `send_in_seconds`.
     * @type {object}
     * @memberof ScheduledSendAcceptedResponse
     */
    request: object;
    /**
     * Null until it goes out. Then it holds `http_status` and the main fields of the send response, such as `notification_id`, `activity_id`, `devices_notified`, `code`, and `message`.
     * @type {object}
     * @memberof ScheduledSendAcceptedResponse
     */
    result: object | null;
    /**
     * 
     * @type {string}
     * @memberof ScheduledSendAcceptedResponse
     */
    created_at: string;
    /**
     * When it was sent, failed, or was cancelled.
     * @type {string}
     * @memberof ScheduledSendAcceptedResponse
     */
    finished_at: string | null;
    /**
     * 
     * @type {string}
     * @memberof ScheduledSendAcceptedResponse
     */
    message: string;
}


/**
 * @export
 */
export const ScheduledSendAcceptedResponseKindEnum = {
    PushNotification: 'push_notification',
    LiveActivityStreamSet: 'live_activity_stream_set',
    LiveActivityStreamEnd: 'live_activity_stream_end'
} as const;
export type ScheduledSendAcceptedResponseKindEnum = typeof ScheduledSendAcceptedResponseKindEnum[keyof typeof ScheduledSendAcceptedResponseKindEnum];

/**
 * @export
 */
export const ScheduledSendAcceptedResponseStatusEnum = {
    Scheduled: 'scheduled',
    Sending: 'sending',
    Sent: 'sent',
    Failed: 'failed',
    Cancelled: 'cancelled'
} as const;
export type ScheduledSendAcceptedResponseStatusEnum = typeof ScheduledSendAcceptedResponseStatusEnum[keyof typeof ScheduledSendAcceptedResponseStatusEnum];

/**
 * 
 * @export
 * @interface ScheduledSendCancelResponse
 */
export interface ScheduledSendCancelResponse {
    /**
     * 
     * @type {boolean}
     * @memberof ScheduledSendCancelResponse
     */
    success: boolean;
    /**
     * ID of the scheduled send. Use it to read or cancel this send.
     * @type {string}
     * @memberof ScheduledSendCancelResponse
     */
    schedule_id: string;
    /**
     * What it sends: a Push Notification, a Live Activity stream update (`PUT /live-activity/stream/{stream_key}`), or a stream end (`DELETE /live-activity/stream/{stream_key}`).
     * @type {string}
     * @memberof ScheduledSendCancelResponse
     */
    kind: ScheduledSendCancelResponseKindEnum;
    /**
     * `scheduled`: waiting for its send time. `sending`: being sent now. `sent`: went through. `failed`: did not go through. `cancelled`: stopped before it went out.
     * @type {string}
     * @memberof ScheduledSendCancelResponse
     */
    status: ScheduledSendCancelResponseStatusEnum;
    /**
     * Why it failed or was cancelled, such as `cancelled_by_request`, `api_key_deleted`, or the `code` the send returned. Null otherwise.
     * @type {string}
     * @memberof ScheduledSendCancelResponse
     */
    status_reason: string | null;
    /**
     * The send time. It goes out within a few seconds of it.
     * @type {string}
     * @memberof ScheduledSendCancelResponse
     */
    send_at: string;
    /**
     * The Live Activity stream key, or null for Push Notifications.
     * @type {string}
     * @memberof ScheduledSendCancelResponse
     */
    stream_key: string | null;
    /**
     * The request body it will send, without `send_at` and `send_in_seconds`.
     * @type {object}
     * @memberof ScheduledSendCancelResponse
     */
    request: object;
    /**
     * Null until it goes out. Then it holds `http_status` and the main fields of the send response, such as `notification_id`, `activity_id`, `devices_notified`, `code`, and `message`.
     * @type {object}
     * @memberof ScheduledSendCancelResponse
     */
    result: object | null;
    /**
     * 
     * @type {string}
     * @memberof ScheduledSendCancelResponse
     */
    created_at: string;
    /**
     * When it was sent, failed, or was cancelled.
     * @type {string}
     * @memberof ScheduledSendCancelResponse
     */
    finished_at: string | null;
}


/**
 * @export
 */
export const ScheduledSendCancelResponseKindEnum = {
    PushNotification: 'push_notification',
    LiveActivityStreamSet: 'live_activity_stream_set',
    LiveActivityStreamEnd: 'live_activity_stream_end'
} as const;
export type ScheduledSendCancelResponseKindEnum = typeof ScheduledSendCancelResponseKindEnum[keyof typeof ScheduledSendCancelResponseKindEnum];

/**
 * @export
 */
export const ScheduledSendCancelResponseStatusEnum = {
    Scheduled: 'scheduled',
    Sending: 'sending',
    Sent: 'sent',
    Failed: 'failed',
    Cancelled: 'cancelled'
} as const;
export type ScheduledSendCancelResponseStatusEnum = typeof ScheduledSendCancelResponseStatusEnum[keyof typeof ScheduledSendCancelResponseStatusEnum];

/**
 * 
 * @export
 * @interface ScheduledSendDetailResponse
 */
export interface ScheduledSendDetailResponse {
    /**
     * ID of the scheduled send. Use it to read or cancel this send.
     * @type {string}
     * @memberof ScheduledSendDetailResponse
     */
    schedule_id: string;
    /**
     * What it sends: a Push Notification, a Live Activity stream update (`PUT /live-activity/stream/{stream_key}`), or a stream end (`DELETE /live-activity/stream/{stream_key}`).
     * @type {string}
     * @memberof ScheduledSendDetailResponse
     */
    kind: ScheduledSendDetailResponseKindEnum;
    /**
     * `scheduled`: waiting for its send time. `sending`: being sent now. `sent`: went through. `failed`: did not go through. `cancelled`: stopped before it went out.
     * @type {string}
     * @memberof ScheduledSendDetailResponse
     */
    status: ScheduledSendDetailResponseStatusEnum;
    /**
     * Why it failed or was cancelled, such as `cancelled_by_request`, `api_key_deleted`, or the `code` the send returned. Null otherwise.
     * @type {string}
     * @memberof ScheduledSendDetailResponse
     */
    status_reason: string | null;
    /**
     * The send time. It goes out within a few seconds of it.
     * @type {string}
     * @memberof ScheduledSendDetailResponse
     */
    send_at: string;
    /**
     * The Live Activity stream key, or null for Push Notifications.
     * @type {string}
     * @memberof ScheduledSendDetailResponse
     */
    stream_key: string | null;
    /**
     * The request body it will send, without `send_at` and `send_in_seconds`.
     * @type {object}
     * @memberof ScheduledSendDetailResponse
     */
    request: object;
    /**
     * Null until it goes out. Then it holds `http_status` and the main fields of the send response, such as `notification_id`, `activity_id`, `devices_notified`, `code`, and `message`.
     * @type {object}
     * @memberof ScheduledSendDetailResponse
     */
    result: object | null;
    /**
     * 
     * @type {string}
     * @memberof ScheduledSendDetailResponse
     */
    created_at: string;
    /**
     * When it was sent, failed, or was cancelled.
     * @type {string}
     * @memberof ScheduledSendDetailResponse
     */
    finished_at: string | null;
    /**
     * The server's clock. Compare it with `send_at` to see how long is left.
     * @type {string}
     * @memberof ScheduledSendDetailResponse
     */
    server_time: string;
}


/**
 * @export
 */
export const ScheduledSendDetailResponseKindEnum = {
    PushNotification: 'push_notification',
    LiveActivityStreamSet: 'live_activity_stream_set',
    LiveActivityStreamEnd: 'live_activity_stream_end'
} as const;
export type ScheduledSendDetailResponseKindEnum = typeof ScheduledSendDetailResponseKindEnum[keyof typeof ScheduledSendDetailResponseKindEnum];

/**
 * @export
 */
export const ScheduledSendDetailResponseStatusEnum = {
    Scheduled: 'scheduled',
    Sending: 'sending',
    Sent: 'sent',
    Failed: 'failed',
    Cancelled: 'cancelled'
} as const;
export type ScheduledSendDetailResponseStatusEnum = typeof ScheduledSendDetailResponseStatusEnum[keyof typeof ScheduledSendDetailResponseStatusEnum];

/**
 * 
 * @export
 * @interface ScheduledSendListResponse
 */
export interface ScheduledSendListResponse {
    /**
     * 
     * @type {Array<ScheduledSend>}
     * @memberof ScheduledSendListResponse
     */
    scheduled: Array<ScheduledSend>;
    /**
     * 
     * @type {ScheduledSendListResponseMeta}
     * @memberof ScheduledSendListResponse
     */
    meta: ScheduledSendListResponseMeta;
    /**
     * The server's clock. Compare it with `send_at` to see how long is left.
     * @type {string}
     * @memberof ScheduledSendListResponse
     */
    server_time: string;
}
/**
 * 
 * @export
 * @interface ScheduledSendListResponseMeta
 */
export interface ScheduledSendListResponseMeta {
    /**
     * Scheduled sends matching the filters.
     * @type {number}
     * @memberof ScheduledSendListResponseMeta
     */
    total: number;
    /**
     * 
     * @type {number}
     * @memberof ScheduledSendListResponseMeta
     */
    limit: number;
    /**
     * 
     * @type {number}
     * @memberof ScheduledSendListResponseMeta
     */
    offset: number;
    /**
     * 
     * @type {boolean}
     * @memberof ScheduledSendListResponseMeta
     */
    has_more: boolean;
    /**
     * Offset for the next page, or null on the last page.
     * @type {number}
     * @memberof ScheduledSendListResponseMeta
     */
    next_offset: number | null;
}
/**
 * @type SendPushNotification429Response
 * 
 * @export
 */
export type SendPushNotification429Response = LiveActivityLimitError | RateLimitError;
/**
 * Current state for a managed Live Activity stream. Include type on the first PUT, and whenever the stream may need to start a fresh activity. Supports segmented_progress, progress, metrics, stats, alert, timer, and value types. For timer, send duration_seconds or timer_end_at to start or reset a bounded timer, and timer_start_at for a timer that started earlier. Omit them on later updates to preserve the existing timer window.
 * @export
 * @interface StreamContentState
 */
export interface StreamContentState {
    /**
     * Title shown on the Live Activity. Send an empty string to show no title.
     * @type {string}
     * @memberof StreamContentState
     */
    title: string;
    /**
     * 
     * @type {string}
     * @memberof StreamContentState
     */
    subtitle?: string;
    /**
     * Use for segmented_progress.
     * @type {number}
     * @memberof StreamContentState
     */
    number_of_steps?: number;
    /**
     * Use for segmented_progress. Set 0 when no segment is complete yet. Must be less than or equal to number_of_steps when number_of_steps is provided.
     * @type {number}
     * @memberof StreamContentState
     */
    current_step?: number;
    /**
     * Use for progress. Takes precedence over value/upper_limit if both are provided.
     * @type {number}
     * @memberof StreamContentState
     */
    percentage?: number;
    /**
     * For type=value, the required prominent readout (string or finite number); strings preserve exact formatting. For progress, a numeric progress value used with upper_limit.
     * @type {LiveActivityValue}
     * @memberof StreamContentState
     */
    value?: LiveActivityValue;
    /**
     * Maximum progress value. Use with value for progress.
     * @type {number}
     * @memberof StreamContentState
     */
    upper_limit?: number;
    /**
     * Timer duration in seconds. For type=timer, send duration_seconds to start or reset the timer window, counted from timer_start_at when you send it. Omit it on later stream updates to preserve the existing timer window.
     * @type {number}
     * @memberof StreamContentState
     */
    duration_seconds?: number;
    /**
     * Use with type=timer. ISO 8601 date and time when the timer started. It can be in the past, so a countdown that started earlier shows the time already gone in its progress bar. Defaults to the request time. Must not be in the future.
     * @type {string}
     * @memberof StreamContentState
     */
    timer_start_at?: string;
    /**
     * Use with type=timer. ISO 8601 date and time when the countdown ends. Must be after timer_start_at, or in the future when timer_start_at is omitted. Send duration_seconds or timer_end_at, not both. On later stream updates, send timer_end_at alone to move the end and keep the current start.
     * @type {string}
     * @memberof StreamContentState
     */
    timer_end_at?: string;
    /**
     * Use with type=timer. When true or omitted, the timer counts down from duration_seconds. Set false for an elapsed timer; omit duration_seconds for an open-ended elapsed timer.
     * @type {boolean}
     * @memberof StreamContentState
     */
    counts_down?: boolean;
    /**
     * Use with type=timer. Defaults to true. Set false to pause/freeze via API; set true on a paused timer to resume.
     * @type {boolean}
     * @memberof StreamContentState
     */
    is_running?: boolean;
    /**
     * Required on the first PUT or whenever the stream cannot infer the current activity type.
     * @type {string}
     * @memberof StreamContentState
     */
    type?: StreamContentStateTypeEnum;
    /**
     * Optional. Accent color for progress, segmented_progress, metrics, timer, and value Live Activities. For Alert Live Activities, this tints action and secondary_action buttons when included.
     * @type {string}
     * @memberof StreamContentState
     */
    color?: StreamContentStateColorEnum;
    /**
     * Optional. Overrides color for the current step. Only applies to segmented_progress.
     * @type {string}
     * @memberof StreamContentState
     */
    step_color?: StreamContentStateStepColorEnum;
    /**
     * Optional. Colors for completed steps. With segmented_progress, send at least current_step colors and at most number_of_steps. Only the first current_step colors are shown.
     * @type {Array<string>}
     * @memberof StreamContentState
     */
    step_colors?: Array<StreamContentStateStepColorsEnum>;
    /**
     * Use for metrics and stats activities.
     * @type {Array<ActivityMetric>}
     * @memberof StreamContentState
     */
    metrics?: Array<ActivityMetric>;
    /**
     * Required for type=alert.
     * @type {string}
     * @memberof StreamContentState
     */
    message?: string;
    /**
     * Optional SF Symbol icon. Supported by alert, progress, segmented_progress, metrics, stats, timer, and value.
     * @type {LiveActivityAlertIcon}
     * @memberof StreamContentState
     */
    icon?: LiveActivityAlertIcon;
    /**
     * Optional badge. Supported by alert, progress, segmented_progress, and value.
     * @type {LiveActivityAlertBadge}
     * @memberof StreamContentState
     */
    badge?: LiveActivityAlertBadge;
    /**
     * Optional. Seconds before the ended Live Activity is dismissed.
     * @type {number}
     * @memberof StreamContentState
     */
    auto_dismiss_seconds?: number;
    /**
     * Optional. Minutes before the ended Live Activity is dismissed.
     * @type {number}
     * @memberof StreamContentState
     */
    auto_dismiss_minutes?: number;
}


/**
 * @export
 */
export const StreamContentStateTypeEnum = {
    SegmentedProgress: 'segmented_progress',
    Progress: 'progress',
    Metrics: 'metrics',
    Stats: 'stats',
    Alert: 'alert',
    Timer: 'timer',
    Value: 'value'
} as const;
export type StreamContentStateTypeEnum = typeof StreamContentStateTypeEnum[keyof typeof StreamContentStateTypeEnum];

/**
 * @export
 */
export const StreamContentStateColorEnum = {
    Lime: 'lime',
    Green: 'green',
    Cyan: 'cyan',
    Blue: 'blue',
    Purple: 'purple',
    Magenta: 'magenta',
    Red: 'red',
    Orange: 'orange',
    Yellow: 'yellow',
    Gray: 'gray'
} as const;
export type StreamContentStateColorEnum = typeof StreamContentStateColorEnum[keyof typeof StreamContentStateColorEnum];

/**
 * @export
 */
export const StreamContentStateStepColorEnum = {
    Lime: 'lime',
    Green: 'green',
    Cyan: 'cyan',
    Blue: 'blue',
    Purple: 'purple',
    Magenta: 'magenta',
    Red: 'red',
    Orange: 'orange',
    Yellow: 'yellow',
    Gray: 'gray'
} as const;
export type StreamContentStateStepColorEnum = typeof StreamContentStateStepColorEnum[keyof typeof StreamContentStateStepColorEnum];

/**
 * @export
 */
export const StreamContentStateStepColorsEnum = {
    Lime: 'lime',
    Green: 'green',
    Cyan: 'cyan',
    Blue: 'blue',
    Purple: 'purple',
    Magenta: 'magenta',
    Red: 'red',
    Orange: 'orange',
    Yellow: 'yellow',
    Gray: 'gray'
} as const;
export type StreamContentStateStepColorsEnum = typeof StreamContentStateStepColorsEnum[keyof typeof StreamContentStateStepColorsEnum];

/**
 * @type UpdateAppIconBadgeCount422Response
 * 
 * @export
 */
export type UpdateAppIconBadgeCount422Response = AppIconBadgeCountUpdateError | NoRecipientsError;
