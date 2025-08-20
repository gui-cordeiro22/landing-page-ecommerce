// Assets
import { images, icons } from '../../assets';

// Types
import { ProductPageProps } from './product.types';

// Stores
import { products } from '../../stores/products';

export const data: ProductPageProps = {
    headerSectionData: {
        logoSource: images.logo,
        backgroundImageSource: images.backgroundImage,
        socialNetworks: [
            {
                iconSource: icons.facebook,
                navigationSource:
                    'https://web.facebook.com/casadomartelete/?locale=pt_BR&_rdc=1&_rdr',
            },
            {
                iconSource: icons.instagram,
                navigationSource: 'https://www.instagram.com/casadomartelete/',
            },
        ],
    },
    breadcrumbSectionData: {
        homeIconSource: icons.house,
        arrowIconSource: icons.caretRight,
    },
    showcaseButtonSection: {
        label: 'Reservar',
        navigationSource: 'https://api.whatsapp.com/send?phone=552422472232',
    },
    productsCompositionsSectionData: {
        products,
    },
    navigationButtonsSectionData: [
        { iconSource: icons.arrowLeft, className: 'swiper-button-prev' },
        { iconSource: icons.arrowRight, className: 'swiper-button-next' },
    ],
    mobileNavigationButtonsSectionData: {
        previousIconSource: icons.arrowLeft,
        nextIconSource: icons.arrowRight,
    },
};
