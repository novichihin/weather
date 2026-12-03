export function hourlyForecast(samples) {
  return samples.map(sample => ({
    time: sample.time,
    temperature: sample.temperature,
    precipitation: sample.precipitation,
  }));
}

export function precipitationSummary(samples) {
  const total = samples.reduce((sum, sample) => sum + sample.precipitation, 0);
  return { total, hours: samples.length };
}
