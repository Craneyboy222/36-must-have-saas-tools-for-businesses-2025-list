/* Analytics utilities */

export function logEvent(event: string, data: object): void {
  console.log(`Event: ${event}`, data);
  // Integrate with a real analytics service here
}

export function trackPageView(url: string): void {
  console.log(`Page view: ${url}`);
  // Integrate with a real analytics service here
}