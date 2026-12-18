import { API_BASE_URL } from '@/lib/http';

export interface TrackedEvent {
  name: string;
  path: string;
  timestamp: string;
  properties?: Record<string, string | number | boolean>;
}

const MAX_BUFFER = 50;
const sessionEvents: TrackedEvent[] = [];

export function trackEvent(
  name: string,
  properties?: Record<string, string | number | boolean>,
): void {
  if (typeof window === 'undefined') return;

  const event: TrackedEvent = {
    name,
    path: window.location.pathname,
    timestamp: new Date().toISOString(),
    properties,
  };

  sessionEvents.push(event);
  if (sessionEvents.length > MAX_BUFFER) {
    sessionEvents.shift();
  }

  try {
    const endpoint = `${API_BASE_URL}/events`;
    const body = JSON.stringify(event);
    if (navigator.sendBeacon) {
      const blob = new Blob([body], { type: 'application/json' });
      navigator.sendBeacon(endpoint, blob);
    }
  } catch {
    // Non-blocking telemetry: ignore transport failures
  }
}

export function trackPageView(path: string): void {
  trackEvent('page_view', { path });
}

export function getSessionEvents(): readonly TrackedEvent[] {
  return sessionEvents;
}
