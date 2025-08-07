// Dependencies
import { ReactNode } from 'react';

export type AboutOurServiceData = {
    title: string;
};

export type AboutOurServiceElements = {
    firstSectionCompositions: ReactNode;
    lastSectionCompositions: ReactNode;
    buttonElementComposition: ReactNode;
};

export type AboutOurServiceProps = AboutOurServiceData &
    AboutOurServiceElements;

export type AboutOurServiceItemVariants = 'initial' | 'final';

export type AboutOurServiceItemData = {
    title: string;
    imageSource?: string;
    variant: AboutOurServiceItemVariants;
};

export type AboutOurServiceItemElement = {
    contentSectionCompositions: ReactNode;
};

export type AboutOurServiceItemProps = AboutOurServiceItemData &
    AboutOurServiceItemElement;
