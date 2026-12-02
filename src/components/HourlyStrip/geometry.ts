export const COLUMN_UNITS = 100;
export const PLOT_HEIGHT = 160;
export const PLOT_TOP = 40;
export const PLOT_BOTTOM = 128;
export const CHART_PADDING_TOP = 24;
export const ICON_SIZE = 52;
export const PLOT_GAP = 16;
export const PLOT_OFFSET = CHART_PADDING_TOP + ICON_SIZE + PLOT_GAP;

export const createTempScale = (temps: number[]) => {
	const min = Math.min(...temps);
	const max = Math.max(...temps);
	const range = max - min || 1;
	return (temp: number) => PLOT_BOTTOM - ((temp - min) / range) * (PLOT_BOTTOM - PLOT_TOP);
};
