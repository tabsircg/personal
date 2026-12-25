const IDLE_LIMIT_MS = 2000;
const IDLE_DELAY_MS = 300;

export const whenIdle = (task: () => void) => {
  if (!("requestIdleCallback" in window)) {
    const timer = setTimeout(task, IDLE_DELAY_MS);
    return () => clearTimeout(timer);
  }
  const request = requestIdleCallback(task, { timeout: IDLE_LIMIT_MS });
  return () => cancelIdleCallback(request);
};
