// Dependencies
import { FunctionComponent, Fragment } from 'react';
import { ToastContainer } from 'react-toastify';

// Routes
import { ApplicationRoutes } from './routes';

// Styles
import { GlobalStyle } from './styles/global';
import 'react-toastify/dist/ReactToastify.css';

// Stores
import { MeStoreContextProvider } from './stores/me';

export const App: FunctionComponent = () => {
    return (
        <Fragment>
            <GlobalStyle />

            <ToastContainer theme="light" position="bottom-right" />

            <MeStoreContextProvider>
                <ApplicationRoutes />
            </MeStoreContextProvider>
        </Fragment>
    );
};
