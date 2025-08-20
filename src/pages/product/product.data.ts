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
    navigationButtonsSectionData: {
        previousNavigationButton: { iconSource: icons.arrowLeftLight },
        nextNavigationButton: { iconSource: icons.arrowRightLight },
    },

    footerSectionData: {
        headline:
            '<strong>Casa do Martelete</strong> é especializada em locação de máquinas e equipamentos para construção civil.',
        networks: {
            title: 'Nossas redes',
            socialNetworks: [
                {
                    iconSource: icons.facebook,
                    navigationSource:
                        'https://web.facebook.com/casadomartelete/?locale=pt_BR&_rdc=1&_rdr',
                },
                {
                    iconSource: icons.instagram,
                    navigationSource:
                        'https://www.instagram.com/casadomartelete/',
                },
            ],
        },
        contacts: {
            title: 'Entre em contato',
            info: [
                {
                    title: 'Telefone',
                    number: '(24) 2247-2232',
                    url: 'https://api.whatsapp.com/send?phone=552422472232',
                },
            ],
        },
        location: {
            title: 'Onde estamos',
            address: [
                'Rua Domingos José Martins, 398 - Galpão 04',
                'Itaipava / Petrópolis - RJ, 25725-110',
            ],
            linkTitle: 'Ver no maps',
            navigationSource: 'https://maps.app.goo.gl/5JoH3XcfXrcab97o7',
        },

        whatsappButton: {
            iconSource: icons.whatsapp,
            navigationSource:
                'https://api.whatsapp.com/send?phone=552422472232',
        },
    },

    copyrightSectionData: {
        message: '2025 © Todos os direitos reservados.',
        companyName: 'Casa do Martelete',
    },
};
