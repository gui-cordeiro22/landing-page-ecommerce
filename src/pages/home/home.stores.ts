// Dependencies
import { useCallback } from 'react';
import { useImmer } from 'use-immer';

// Utils
import { data } from './home.data';

// Types
import { HomePageState, HomePageActions, HomePageStores } from './home.types';

const defaultState: HomePageState = {
    data: undefined,
    isLoading: true,
};

export const useHomePageStores = (): HomePageStores => {
    const [state, setState] = useImmer<HomePageState>(defaultState);

    const clearState: HomePageActions['clearState'] = useCallback(() => {
        setState(defaultState);
    }, [setState]);

    const fetchData: HomePageActions['fetchData'] = useCallback(() => {
        try {
            setState((draft: HomePageState) => {
                draft.isLoading = true;
            });

            setTimeout(() => {
                setState((draft: HomePageState) => {
                    draft.isLoading = false;
                    draft.data = data;
                });
            }, 3000);

            return true;
        } catch (error) {
            setState((draft: HomePageState) => {
                draft.isLoading = false;
                draft.data = undefined;
            });

            console.error(
                'Erro em consultar os dados da página inicial:',
                error,
            );

            return false;
        }
    }, [setState]);

    return {
        state,
        actions: {
            clearState,
            fetchData,
        },
    };
};
