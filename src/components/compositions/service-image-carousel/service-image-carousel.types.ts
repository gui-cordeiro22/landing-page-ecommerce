// Dependencies
import { ReactNode } from 'react';

export type ServiceImageCarouselData = {
  images: string[];
  title: string;
  content: string[];
};

export type ServiceImageCarouselElement = {
  paginationDotElement: ReactNode;
};

export type ServiceImagesCarouselAction = {
  handleClick: () => void;
};

export type ServiceImageCarouselProps = ServiceImageCarouselData &
  ServiceImageCarouselElement &
  ServiceImagesCarouselAction;
