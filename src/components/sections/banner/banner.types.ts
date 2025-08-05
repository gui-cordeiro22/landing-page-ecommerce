// Dependencies
import { ReactNode } from 'react';

export type BannerData = {
  logo: string;
  backgoundImage: string;
  url: string;
  title: string;
};

export type BannerElements = {
  socialNetworkCompositions: ReactNode;
  productsAndServicesButtonElement: ReactNode;
  paginationDotElement?: ReactNode;
};

export type BannerProps = BannerData & BannerElements;
