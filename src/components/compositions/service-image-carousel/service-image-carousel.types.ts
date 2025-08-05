export type ServiceImageCarouselData = {
    images: string[];
    title: string;
    content: string[];
};

export type ServiceImagesCarouselAction = {
    handleClick: () => void;
};

export type ServiceImageCarouselProps = ServiceImageCarouselData &
    ServiceImagesCarouselAction;
