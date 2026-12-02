export const toKmPerHour = (metersPerSecond: number) => Math.round(metersPerSecond * 3.6);

export const formatTemp = (celsius: number) => `${Math.round(celsius)}°`;

export const formatPercent = (value: number) => `${Math.round(value)}%`;

export const formatWind = (metersPerSecond: number) => `${toKmPerHour(metersPerSecond)} km/h`;

export const formatPressure = (hectopascals: number) => `${Math.round(hectopascals)} hPa`;
