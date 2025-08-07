// Dependencies
import { ReactNode } from 'react';

export type ProductElements = {
    header: ReactNode;
    showcaseSection: ReactNode;
    description: ReactNode;
    relatedCards: ReactNode;
    footer: ReactNode;
};

export type ProductProps = ProductElements;
