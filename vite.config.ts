import react from '@vitejs/plugin-react';
import {loadEnv} from 'vite';
import {defineConfig} from 'vitest/config';

export default defineConfig(({mode}) => {
	const {PUBLIC_URL} = {...loadEnv(mode, process.cwd(), ''), ...process.env};
	const base = PUBLIC_URL ? `${PUBLIC_URL.replace(/\/+$/, '')}/` : '/weather-box/';

	return {
		plugins: [react()],
		base,
		envPrefix: 'REACT_APP_',
		server: {port: 3000},
		build: {outDir: 'build'},
		test: {
			globals: true,
			environment: 'node',
		},
	};
});
