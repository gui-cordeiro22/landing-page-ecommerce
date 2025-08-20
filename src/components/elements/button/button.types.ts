export type ButtonVariant = 'light' | 'dark' | 'cta';

export type ButtonElementData = {
    label: string;
    navigationSource: string;
    variant?: ButtonVariant;
};

export type ButtonElementProps = ButtonElementData;
