// Assets
import { images, icons } from '../../assets';

// Types
import { CategoryPageProps } from './category.types';

export const data: CategoryPageProps = {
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
    cardsButtonSectionData: {
        book: {
            label: 'Reservar',
            navigationSource:
                'https://api.whatsapp.com/send?phone=552422472232',
        },
        seeMore: {
            label: 'Ver mais',
        },
    },
    otherCategoriesSectionData: {
        title: 'Outras categorias',
        buttons: [
            { iconSource: icons.arrowLeft, className: 'swiper-button-prev' },
            { iconSource: icons.arrowRight, className: 'swiper-button-next' },
        ],
    },
};
