// Dependencies
import { ReactNode } from 'react';

export type BookServiceData = {
    id: string;
    title: string;
};

export type BookServiceElement = {
    actionButtonComposition: ReactNode;
};

export type BookServiceProps = BookServiceData & BookServiceElement;
