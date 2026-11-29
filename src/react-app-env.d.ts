/// <reference types="react-scripts" />

declare namespace NodeJS {
	interface ProcessEnv {
		readonly REACT_APP_OPENWEATHER_API_KEY?: string;
		readonly REACT_APP_UNSPLASH_ACCESS_KEY?: string;
	}
}
