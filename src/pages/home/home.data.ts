// Assets
import { images, icons } from '../../assets';

// Data
import { categories } from '../../stores/categories';
import { products } from '../../stores/products';

// Types
import { HomePageProps } from './home.types';

export const data: HomePageProps = {
    bannerSectionData: [
        {
            logoSource: images.logo,
            backgroundImageSource: images.backgroundImage,
            title: 'Locação de equipamentos para construção civil.',
            navigationSource: '#products-and-services',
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
            ctaButton: {
                title: 'Conheça nossos produtos e seviços',
                navigationSource: '#products-and-services',
            },
        },

        {
            logoSource: images.logo,
            backgroundImageSource: images.backgroundPerfuracaoImage,
            title: 'Perfuração em concreto serviço rápido e eficiente.',
            navigationSource: '#products-and-services',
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
            ctaButton: {
                title: 'Conheça e agende',
                navigationSource: '/perfuracao-em-concreto',
            },
        },
    ],

    productsAndServicesSectionData: {
        id: 'products-and-services',
        title: 'Produtos e serviços',
        categories,
    },

    highlightsSectionData: {
        title: 'Destaques',
        productsComposition: products,
        actionButtons: {
            leftIcon: icons.arrowLeft,
            rightIcon: icons.arrowRight,
        },
    },

    ourHistorySectionData: {
        geometricDividerSource: images.ourHistoryGraphic,
        title: 'NOSSA HISTÓRIA',
        headline:
            'Fundada por Elen e Michael Leite, nossa jornada começou com a missão de fornecer soluções excepcionais para o setor de construção.',
        content: [
            'Desde 2014, temos nos dedicado incansavelmente a atender às necessidades de construtoras, incorporadoras e clientes individuais. O que nos diferencia é o compromisso com a qualidade, a confiabilidade e o atendimento personalizado.',
            'Cada máquina e equipamento em nosso arsenal foi selecionado com cuidado, garantindo desempenho e segurança em cada projeto, impulsionando o sucesso de nossos clientes.',
            'Na Casa do Martelete, não fornecemos apenas aluguéis de equipamentos - fornecemos soluções que impulsionam o seu progresso.',
        ],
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
        message: '2024 © Todos os direitos reservados.',
        companyName: 'Casa do Martelete',
    },
};
