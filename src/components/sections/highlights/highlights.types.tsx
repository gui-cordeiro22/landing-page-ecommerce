import { ReactNode } from 'react';

export type HighlightsData = {
    title?: string;
};

export type HighlightsElements = {
    productCompositions: ReactNode;
    buttonsComposition?: ReactNode;
};

export type HighlightsProps = HighlightsData & HighlightsElements;
