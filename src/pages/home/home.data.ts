// Assets
import { images, icons } from '../../assets';

// Data
import { categories } from '../../stores/categories';
import { products } from '../../stores/products';

export const data = {
    banners: [
        {
            logo: images.logo,
            backgroundImage: images.backgroundImage,
            title: 'Locação de equipamentos para construção civil.',
            url: '#products-and-services',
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
            productsAndServicesButton: {
                title: 'Conheça nossos produtos e seviços',
                url: '#products-and-services',
            },
        },

        {
            logo: images.logo,
            backgroundImage: images.backgroundPerfuracaoImage,
            title: 'Perfuração em concreto serviço rápido e eficiente.',
            url: '#products-and-services',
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
            productsAndServicesButton: {
                title: 'Conheça e agende',
                url: '/perfuracao-em-concreto',
            },
        },
    ],

    productsAndServices: {
        id: 'products-and-services',
        title: 'Produtos e serviços',
        categories,
    },

    highlights: {
        title: 'Destaques',
        productsComposition: products,
        buttons: { leftIcon: icons.arrowLeft, rightIcon: icons.arrowRight },
    },

    geometricDivider: {
        backgroundImage: images.ourHistoryGraphic,
    },

    ourHistory: {
        titleSection: 'NOSSA HISTÓRIA',
        headline:
            'Fundada por Elen e Michael Leite, nossa jornada começou com a missão de fornecer soluções excepcionais para o setor de construção.',
        content: [
            'Desde 2014, temos nos dedicado incansavelmente a atender às necessidades de construtoras, incorporadoras e clientes individuais. O que nos diferencia é o compromisso com a qualidade, a confiabilidade e o atendimento personalizado.',
            'Cada máquina e equipamento em nosso arsenal foi selecionado com cuidado, garantindo desempenho e segurança em cada projeto, impulsionando o sucesso de nossos clientes.',
            'Na Casa do Martelete, não fornecemos apenas aluguéis de equipamentos - fornecemos soluções que impulsionam o seu progresso.',
        ],
    },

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

    copyrightInfo: {
        message: '2024 © Todos os direitos reservados.',
        companyName: 'Casa do Martelete',
    },
};
