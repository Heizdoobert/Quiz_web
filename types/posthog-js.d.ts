declare module 'posthog-js' {
  export interface PostHogConfig {
    api_host?: string;
    persistence?: string;
    autocapture?: boolean;
    capture_pageview?: boolean;
    disable_session_recording?: boolean;
    loaded?: (posthog: PostHog) => void;
    [key: string]: unknown;
  }
  
  export interface PostHog {
    init: (token: string, config?: PostHogConfig) => PostHog;
    capture: (event: string, properties?: Record<string, unknown>) => void;
    identify: (distinctId: string, properties?: Record<string, unknown>) => void;
    alias: (alias: string) => void;
    people: {
      set: (properties: Record<string, unknown>) => void;
      set_once: (properties: Record<string, unknown>) => void;
    };
    group: (type: string, key: string, properties?: Record<string, unknown>) => void;
    reset: () => void;
    register: (properties: Record<string, unknown>) => void;
    unregister: (property: string) => void;
    opt_out_capturing: () => void;
    opt_in_capturing: () => void;
    has_opted_out_capturing: () => boolean;
    on: (event: string, callback: (...args: unknown[]) => void) => void;
    off: (event: string, callback: (...args: unknown[]) => void) => void;
    once: (event: string, callback: (...args: unknown[]) => void) => void;
    debug: (enabled: boolean) => void;
    isFeatureEnabled: (key: string) => boolean;
    getFeatureFlag: (key: string) => string | boolean | undefined;
    getFeatureFlagPayload: (key: string) => unknown;
    reloadFeatureFlags: () => Promise<void>;
    shutdown: () => void;
    __loaded: boolean;
    config: PostHogConfig;
  }
  
  const posthog: PostHog;
  export default posthog;
}