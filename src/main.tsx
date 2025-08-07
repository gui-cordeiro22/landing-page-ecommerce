// Dependencies
import { StrictMode } from 'react';
import ReactDOM from 'react-dom/client';
import TagManager from 'react-gtm-module';

// Components
import { App } from './app';

const tagManagerArgs = {
    gtmId: 'GTM-MQXGD5W4',
};

TagManager.initialize(tagManagerArgs);

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
    import.meta.env.PROD ? (
        <StrictMode>
            <App />
        </StrictMode>
    ) : (
        <App />
    ),
);
