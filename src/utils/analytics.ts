/**
 * Privacy-conscious, zero-cookie portfolio analytics helper.
 * Dispatches custom events to Vercel Analytics / Plausible if present,
 * and records aggregate non-PII event telemetry via data-track attributes.
 */
export type AnalyticsEventName =
  | 'page_view'
  | 'resume_download'
  | 'resume_preview'
  | 'github_click'
  | 'linkedin_click'
  | 'nairochat_click'
  | 'case_study_visit'
  | 'contact_submit';

export function trackEvent(
  name: AnalyticsEventName,
  props: Record<string, string | number | boolean> = {}
): void {
  if (typeof window === 'undefined') return;

  try {
    const w = window as unknown as {
      va?: (type: string, data: Record<string, unknown>) => void;
      plausible?: (event: string, opts?: { props?: Record<string, unknown> }) => void;
    };

    if (typeof w.va === 'function') {
      w.va('event', { name, ...props });
    }
    if (typeof w.plausible === 'function') {
      w.plausible(name, { props });
    }
  } catch {
    // Analytics must never interrupt user navigation or form submission.
  }
}
