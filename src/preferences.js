const KEY = 'weather-preferences';

export function readPreferences(storage) {
  try {
    const saved = JSON.parse(storage.getItem(KEY) ?? '{}');
    return { unit: ['C', 'F'].includes(saved.unit) ? saved.unit : 'C', city: saved.city ?? 'Moscow' };
  } catch {
    return { unit: 'C', city: 'Moscow' };
  }
}

export function savePreferences(storage, preferences) {
  storage.setItem(KEY, JSON.stringify(preferences));
}
