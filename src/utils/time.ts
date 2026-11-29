export const nowInSeconds = () => Math.floor(Date.now() / 1000);

const toCityClock = (unixSeconds: number, timezone: number) => new Date((unixSeconds + timezone) * 1000);

const pad = (value: number) => String(value).padStart(2, '0');

export const formatLocalTime = (unixSeconds: number, timezone: number) => {
	const date = toCityClock(unixSeconds, timezone);
	return `${pad(date.getUTCHours())}:${pad(date.getUTCMinutes())}`;
};

export const localHour = (unixSeconds: number, timezone: number) => {
	const date = toCityClock(unixSeconds, timezone);
	return date.getUTCHours() + date.getUTCMinutes() / 60;
};

export const localDateKey = (unixSeconds: number, timezone: number) =>
	toCityClock(unixSeconds, timezone).toISOString().slice(0, 10);

const weekdayFormat = new Intl.DateTimeFormat('en-GB', {weekday: 'long', timeZone: 'UTC'});
const shortDateFormat = new Intl.DateTimeFormat('en-GB', {day: 'numeric', month: 'short', timeZone: 'UTC'});

export const formatWeekday = (dateKey: string) => weekdayFormat.format(new Date(`${dateKey}T00:00:00Z`));

export const formatShortDate = (dateKey: string) => shortDateFormat.format(new Date(`${dateKey}T00:00:00Z`));
