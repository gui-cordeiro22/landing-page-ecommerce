// Dependencies
import { ReactNode } from 'react';

export type OtherCategoriesData = {
    title: string;
};

export type OtherCategoriesElements = {
    cardsComposition: ReactNode;
    buttonsComposition: ReactNode;
};

export type OtherCategoriesProps = OtherCategoriesData &
    OtherCategoriesElements;
