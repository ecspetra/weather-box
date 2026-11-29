import React from 'react';
import ReactDOM from 'react-dom/client';
import {Provider} from 'react-redux';
import App from './components/App/App';
import {store} from './store';
import './styles/index.scss';

const container = document.getElementById('root');
if (!container) throw new Error('Root element #root is missing');

ReactDOM.createRoot(container).render(
	<React.StrictMode>
		<Provider store={store}>
			<App />
		</Provider>
	</React.StrictMode>,
);
