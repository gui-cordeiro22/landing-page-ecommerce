// Assets
import { images, icons } from '../../assets';

// Data
import { products } from '../../stores/products';

export const data = {
    header: {
        logo: images.logo,
        BackgroundImage: images.backgroundImage,
        socialNetworks: [
            {
                icon: icons.facebook,
                url: 'https://web.facebook.com/casadomartelete/?locale=pt_BR&_rdc=1&_rdr',
            },
            {
                icon: icons.instagram,
                url: 'https://www.instagram.com/casadomartelete/',
            },
        ],
    },
    breadcrumb: {
        icon: icons.house,
        arrow: icons.caretRight,
    },
    button: {
        title: 'Reservar',
        url: 'https://api.whatsapp.com/send?phone=552422472232',
    },
    productComposition: products,
    navButtonLeft: { icon: icons.arrowLeftLight },
    navButtonRight: { icon: icons.arrowRightLight },
    paginatioDots: [
        {
            isSelected: false,
            variant: 'dark',
        },
        {
            isSelected: false,
            variant: 'dark',
        },
        {
            isSelected: false,
            variant: 'dark',
        },
        {
            isSelected: false,
            variant: 'dark',
        },
    ],
    footer: {
        principal:
            'A Casa do Martelete é especializada em locação de máquinas e equipamentos para construção civil.',
        networkTitle: 'Nossas redes',
        contactTitle: 'Entre em contato',
        contactInfo: [
            {
                title: 'Telefone',
                number: '(24) 2247-2232',
                url: 'https://api.whatsapp.com/send?phone=552422472232',
            },
        ],
        locationTitle: 'Onde estamos',
        address: [
            'Rua Domingos José Martins, 398 - Galpão 04',
            'Itaipava / Petrópolis - RJ, 25725-110',
        ],
        locationLinkTitle: 'Ver no maps',
        locationLink: 'https://maps.app.goo.gl/5JoH3XcfXrcab97o7',
        whatsappButton: {
            icon: icons.whatsapp,
            url: 'https://api.whatsapp.com/send?phone=552422472232',
        },
    },
    copyrightInfo: {
        message: '2024 © Todos os direitos reservados.',
        companyName: 'Casa do Martelete',
    },
};
