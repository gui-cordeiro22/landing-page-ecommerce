// Dependencies
import { ReactNode } from 'react';

export type AboutOurServiceData = {
    title: string;
    firstImage: string;
    secondImage: string;
    isImageBefore: boolean;
};

export type AboutOurServiceElements = {
    firstSectionContent: ReactNode[];
    lastSectionContent: ReactNode[];
    buttonElementComposition: ReactNode;
};

export type AboutOurServiceProps = AboutOurServiceData &
    AboutOurServiceElements;
