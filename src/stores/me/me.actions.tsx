// Dependencies
import { useCallback, useContext } from 'react';

// Contexts
import { MeStoreContext } from './me.context';

// Types
import { MeState, UseMeActions } from './me.types';

export const useMeActions = (): UseMeActions => {
    const { setMe } = useContext(MeStoreContext);

    const signOut: UseMeActions['signOut'] = useCallback(() => {
        setMe((draft: MeState) => {
            draft.token = undefined;
        });
    }, [setMe]);

    return {
        signOut,
    };
};
