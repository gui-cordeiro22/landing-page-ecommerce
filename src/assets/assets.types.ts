export type ImageVariants =
    | 'logo'
    | 'logoMobile'
    | 'backgroundImage'
    | 'backgroundPerfuracaoImage'
    | 'ourHistoryGraphic';

export type Images = {
    [key in ImageVariants]: string;
};

export type IconVariants =
    | 'facebook'
    | 'instagram'
    | 'productsAndServicesCardButton'
    | 'arrowLeft'
    | 'arrowRight'
    | 'arrowLeftLight'
    | 'arrowRightLight'
    | 'whatsapp'
    | 'whatsapp_black'
    | 'house'
    | 'caretRight'
    | 'caretUp'
    | 'caretDown'
    | 'playIcon';

export type Icons = {
    [key in IconVariants]: string;
};
