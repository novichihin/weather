import { formatTemperature } from './temperature.js';
import { readPreferences } from './preferences.js';

export function mountWeather(root, weather, storage = localStorage) {
  const preferences = readPreferences(storage);
  const heading = document.createElement('h1');
  heading.textContent = weather.city;
  const temperature = document.createElement('p');
  temperature.className = 'temperature';
  temperature.textContent = formatTemperature(weather.celsius, preferences.unit);
  const status = document.createElement('p');
  status.textContent = weather.description;
  root.replaceChildren(heading, temperature, status);
}
