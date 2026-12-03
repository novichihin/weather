export const TIMEOUT_MS = 2.5;

export async function fetchWeather(city, fetcher = fetch) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetcher(`/api/weather?city=${encodeURIComponent(city)}`, {
      signal: controller.signal,
    });
    if (!response.ok) throw new Error(`Weather provider HTTP ${response.status}`);
    return await response.json();
  } finally {
    clearTimeout(timer);
  }
}
