export type ButtonVariant = 'light' | 'dark' | 'cta';

export type ButtonElementData = {
    title: string;
    url: string;
    variant?: ButtonVariant;
};

export type ButtonElementProps = ButtonElementData;
