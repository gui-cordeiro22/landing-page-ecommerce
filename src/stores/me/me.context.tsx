// Dependencies
import {
    FunctionComponent,
    PropsWithChildren,
    createContext,
    useMemo,
    useCallback,
} from 'react';
import { useImmer } from 'use-immer';

// Types
import { MeStore, MeState } from './me.types';

export const MeStoreContext = createContext<MeStore>({} as MeStore);

const defaultState: MeState = {};

export const MeStoreContextProvider: FunctionComponent<PropsWithChildren> = ({
    children,
}) => {
    const [state, setState] = useImmer<MeState>(defaultState);

    const cleanState = useCallback(() => {
        setState(defaultState);
    }, [setState]);

    const providerValue = useMemo(
        () => ({
            ...state,
            cleanState,
            setMe: setState,
        }),
        [cleanState, setState, state],
    );

    return (
        <MeStoreContext.Provider value={providerValue}>
            {children}
        </MeStoreContext.Provider>
    );
};
