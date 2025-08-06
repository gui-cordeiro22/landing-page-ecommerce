import { ReactNode } from 'react';

export type HighlightsData = {
    title?: string;
};

export type HighlightsElements = {
    productCompositions: ReactNode;
    buttons?: ReactNode;
};

export type HighlightsProps = HighlightsData & HighlightsElements;
