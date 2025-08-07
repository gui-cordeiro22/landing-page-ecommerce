// Dependencies
import { useCallback } from 'react';
import { useImmer } from 'use-immer';

// Utils
import { data } from './category.data';

// Types
import {
    CategoryPageState,
    CategoryPageActions,
    CategoryPageStores,
} from './category.types';

const defaultState: CategoryPageState = {
    data: undefined,
    isLoading: true,
};

export const useCategoryPageStores = (): CategoryPageStores => {
    const [state, setState] = useImmer<CategoryPageState>(defaultState);

    const clearState: CategoryPageActions['clearState'] = useCallback(() => {
        setState(defaultState);
    }, [setState]);

    const fetchData: CategoryPageActions['fetchData'] = useCallback(() => {
        try {
            setState((draft: CategoryPageState) => {
                draft.isLoading = true;
            });

            setTimeout(() => {
                setState((draft: CategoryPageState) => {
                    draft.isLoading = false;
                    draft.data = data;
                });
            }, 2000);

            return true;
        } catch (error) {
            setState((draft: CategoryPageState) => {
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
