// Dependencies
import { useCallback } from 'react';
import { useImmer } from 'use-immer';

// Utils
import { data } from './product.data';

// Types
import {
    ProductPageState,
    ProductPageActions,
    ProductPageStores,
} from './product.types';

const defaultState: ProductPageState = {
    data: undefined,
    isLoading: true,
};

export const useProductPageStores = (): ProductPageStores => {
    const [state, setState] = useImmer<ProductPageState>(defaultState);

    const clearState: ProductPageActions['clearState'] = useCallback(() => {
        setState(defaultState);
    }, [setState]);

    const fetchProductData: ProductPageActions['fetchProductData'] =
        useCallback(() => {
            try {
                setState((draft: ProductPageState) => {
                    draft.isLoading = true;
                });

                setTimeout(() => {
                    setState((draft: ProductPageState) => {
                        draft.data = data;
                        draft.isLoading = false;
                    });
                }, 2000);

                return true;
            } catch (error) {
                setState((draft: ProductPageState) => {
                    draft.isLoading = false;
                    draft.data = undefined;
                });

                console.error(
                    'Erro em consultar os dados da página de produtos:',
                    error,
                );

                return false;
            }
        }, [setState]);

    return {
        state,
        actions: {
            clearState,
            fetchProductData,
        },
    };
};
