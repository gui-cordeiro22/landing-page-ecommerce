// Dependencies
import { ReactNode } from 'react';

export type SpecificationsData = {
    video: string;
    titleButton: string;
    url: string;
};

export type SpecificationsElements = {
    specificationsListElement: ReactNode;
};

export type SpecificationsProps = SpecificationsData & SpecificationsElements;
