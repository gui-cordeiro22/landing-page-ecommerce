// Types
import { DraftFunction } from 'use-immer';

export type MeState = {
    token?: string;
};

export type MeActions = {
    setMe: (arg: MeState | DraftFunction<MeState>) => void;
    cleanState: () => void;
};

export type MeStore = MeState & MeActions;

// Actions

export type UseMeActions = {
    signOut: () => void;
};
