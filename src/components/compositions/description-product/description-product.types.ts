// Dependencies
import { ReactNode } from 'react';

export type DescriptionProductListData = {
    title: string;
};

export type DescriptionProductListElement = {
    listComposition: ReactNode;
};

export type DescriptionProductListProps = DescriptionProductListData &
    DescriptionProductListElement;
