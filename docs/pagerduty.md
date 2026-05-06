# Wiring PagerDuty alerts into hello-web

This service's PagerDuty Events API v2 routing key is:

```
2cf8d041f6b64f04c0da54e49779bc52
```

> ⚠️ Treat the routing key as a credential. Anyone who has it can fire alerts on this service.
> Source it from a secret manager or environment variable in production code.

## Minimal trigger (Node 18+, built-in `fetch`)

```javascript
const PD_ROUTING_KEY = process.env.PD_ROUTING_KEY; // set via your secrets manager

async function triggerPagerDuty({ summary, severity = "error", customDetails = {} }) {
  const payload = {
    routing_key: PD_ROUTING_KEY,
    event_action: "trigger",
    payload: {
      summary,
      severity, // critical | error | warning | info
      source: process.env.HOSTNAME || "hello-web",
      custom_details: customDetails,
    },
  };

  const res = await fetch("https://events.pagerduty.com/v2/enqueue", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(5_000),
  });

  if (!res.ok) {
    throw new Error(`PagerDuty rejected event: ${res.status} ${await res.text()}`);
  }
}
```

## TypeScript types (drop-in)

```typescript
type Severity = "critical" | "error" | "warning" | "info";

interface TriggerOpts {
  summary: string;
  severity?: Severity;
  customDetails?: Record<string, unknown>;
}
```

## Wiring it up

Call `triggerPagerDuty(...)` from your error path — typically an Express error handler, a queue-worker failure callback, or an unhandled-rejection listener:

```javascript
process.on("unhandledRejection", (err) => {
  triggerPagerDuty({
    summary: `hello-web: unhandled rejection: ${err}`,
    customDetails: { stack: err?.stack },
  }).catch(console.error);
});
```

## Resolve / acknowledge

Reuse the same `dedup_key` you triggered with and set `event_action: "resolve"`. See [Events API v2 docs](https://developer.pagerduty.com/docs/events-api-v2-overview).

## Related

- Repo: github.com/onboarding-wizard-demo/hello-web
- PD service: managed via the [pd-onboard](../../README.md) skill
