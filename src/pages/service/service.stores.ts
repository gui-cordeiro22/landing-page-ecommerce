// Dependencies
import { useCallback } from 'react';
import { useImmer } from 'use-immer';

// Utils
import { data } from './service.data';

// Types
import {
    ServicePageState,
    ServicePageActions,
    ServicePageStores,
} from './service.types';

const defaultState: ServicePageState = {
    data: undefined,
    isLoading: true,
};

export const useServicePageStores = (): ServicePageStores => {
    const [state, setState] = useImmer<ServicePageState>(defaultState);

    const clearState: ServicePageActions['clearState'] = useCallback(() => {
        setState(defaultState);
    }, [setState]);

    const fetchServicesData: ServicePageActions['fetchServicesData'] =
        useCallback(() => {
            try {
                setState((draft: ServicePageState) => {
                    draft.isLoading = true;
                });

                setTimeout(() => {
                    setState((draft: ServicePageState) => {
                        draft.data = data;

                        draft.isLoading = false;
                    });
                }, 2000);

                return true;
            } catch (error) {
                setState((draft: ServicePageState) => {
                    draft.isLoading = false;

                    draft.data = undefined;
                });

                console.error(
                    'Erro em consultar os dados da página de serviços:',
                    error,
                );

                return false;
            }
        }, [setState]);
    return {
        state,
        actions: {
            clearState,
            fetchServicesData,
        },
    };
};
