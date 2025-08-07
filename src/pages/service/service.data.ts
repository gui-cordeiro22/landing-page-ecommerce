// Assets
import { images, icons } from '../../assets';
import { imageMock, videoMock } from '../../stores/assets';

// Types
import { ServicePageProps } from './service.types';

export const data: ServicePageProps = {
    headerSectionData: {
        logoSource: images.logo,
        mobileLogoSource: images.logoMobile,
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
    bannerSectionData: {
        backgroundImageSource: images.backgroundPerfuracaoImage,
        highlightTexts: [
            'Perfuração em concreto',
            'Serviço rápido e eficiente',
        ],

        ctaButton: {
            label: 'Agendar serviço',
            navigationSource:
                'https://api.whatsapp.com/send?phone=552422472232',
        },
    },
    aboutOurServiceSectionData: {
        title: 'Nosso serviço',
        firstSectionContents: {
            imageSource: imageMock.perfuracaoEmConcreto2,

            contents: [
                {
                    subtitle: 'Precisão e Segurança',

                    content:
                        'Garantimos perfurações precisas e seguras com equipamentos de ponta, preservando a integridade do seu projeto.',
                },

                {
                    subtitle: 'Tecnologia avançada',

                    content:
                        'Utilizamos tecnologia moderna para perfurações rápidas e eficientes, entregando resultados de alta qualidade.',
                },
            ],
        },
        lastSectionContents: {
            imageSource: imageMock.perfuracaoEmConcreto3,
            contents: [
                {
                    subtitle: 'Experiência e Expertise',

                    content:
                        'Nossa equipe experiente oferece serviços de perfuração com conhecimento técnico, respeitando prazos e especificações.',
                },

                {
                    subtitle: 'Atendimento Personalizado',

                    content:
                        'Oferecemos soluções sob medida para cada projeto, garantindo que suas necessidades sejam atendidas com excelência.',
                },
            ],
        },

        ctaButton: {
            label: 'Agendar serviço',
            navigationSource:
                'https://api.whatsapp.com/send?phone=552422472232',
        },
    },
    carouselSectionData: {
        imagesSource: [imageMock.perfuracaoEmConcreto2],
        title: 'A perfuração que você precisa',
        contents: [
            'A perfuração em concreto é um serviço essencial em diversas áreas da construção civil, reformas e instalações. Consiste na criação de aberturas precisas em estruturas de concreto, como paredes, lajes e pisos, para a passagem de tubulações, fios elétricos, ancoragens e outros elementos.',

            'Essa técnica exige o uso de equipamentos especializados e profissionais qualificados, capazes de realizar o trabalho com segurança e eficiência. As perfuratrizes, equipadas com brocas diamantadas, são as ferramentas mais utilizadas para perfurar o concreto, garantindo precisão e rapidez no processo. A escolha do equipamento e da broca adequada dependerá do tipo de concreto, do diâmetro e da profundidade do furo a ser realizado.',
        ],
    },
    bookServiceSectionData: {
        title: 'Precisa de perfuração em concreto? Agende agora mesmo!',
        ctaButton: {
            label: 'Agendar serviço',
            navigationSource:
                'https://api.whatsapp.com/send?phone=552422472232',
        },
    },
    specificationsSectionData: {
        specifications: [
            {
                subtitle: 'Hilti BI+',
                content:
                    'Conexão de desbloqueio rápido que permite a mudança de coroas em segundos',
            },
            {
                subtitle: '25 a 202mm',
                content:
                    'Perfuratriz diamantada compacta para perfuração de concreto',
            },
            {
                subtitle: 'Engrenagem resistente',
                content:
                    'Três velocidades de desempenho excepcional em todo o intervalo de diâmetros',
            },
            {
                subtitle: 'Luz de led',
                content:
                    'Controle de potência para obter a velocidade ideal e maximizar a vida útil das brocas',
            },
        ],
        mediaSource: videoMock.specificationsSectionVideo,
        ctaButton: {
            label: 'Agendar serviço',
            navigationSource:
                'https://api.whatsapp.com/send?phone=552422472232',
        },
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
