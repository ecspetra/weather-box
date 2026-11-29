/** OpenWeather metric wind speed arrives in m/s. */
export const toKmPerHour = (metersPerSecond: number) => Math.round(metersPerSecond * 3.6);

export const formatTemp = (celsius: number) => `${Math.round(celsius)}°`;
