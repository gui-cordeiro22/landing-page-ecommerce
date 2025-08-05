// Assets
import { images, icons } from '../../assets';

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
    navbar: {
        icon: icons.house,
        arrow: icons.caretRight,
    },
    buttons: {
        book: {
            title: 'Reservar',
            url: 'https://api.whatsapp.com/send?phone=552422472232',
        },
        seeMore: {
            title: 'Ver mais',
            variant: 'light',
        },
    },
    arrowButton: [
        { icon: icons.arrowLeft, className: 'swiper-button-prev' },
        { icon: icons.arrowRight, className: 'swiper-button-next' },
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
