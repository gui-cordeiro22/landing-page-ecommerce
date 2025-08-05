// Assets
import { images, icons } from '../../assets';
import { imageMock, videoMock } from '../../stores/assets';

export const data = {
    banner: {
        logo: images.logo,
        mobileLogo: images.logoMobile,
        backgroundImage: images.backgroundPerfuracaoImage,
        titleInfos: ['Perfuração em concreto', 'Serviço rápido e eficiente'],
        socialNetworks: [
            {
                url: 'https://www.facebook.com/casadomartelete/',
                icon: icons.facebook,
            },
            {
                url: 'https://www.instagram.com/casadomartelete/',
                icon: icons.instagram,
            },
        ],
        bookButton: {
            title: 'Agendar serviço',
            url: 'https://api.whatsapp.com/send?phone=552422472232',
        },
    },
    aboutOurService: {
        title: 'Nosso serviço',
        firstSectionContents: [
            {
                id: 1,

                subtitle: 'Precisão e Segurança',

                content:
                    'Garantimos perfurações precisas e seguras com equipamentos de ponta, preservando a integridade do seu projeto.',
            },

            {
                id: 2,

                subtitle: 'Tecnologia avançada',

                content:
                    'Utilizamos tecnologia moderna para perfurações rápidas e eficientes, entregando resultados de alta qualidade.',
            },
        ],
        lastSectionContents: [
            {
                id: 3,

                subtitle: 'Experiência e Expertise',

                content:
                    'Nossa equipe experiente oferece serviços de perfuração com conhecimento técnico, respeitando prazos e especificações.',
            },

            {
                id: 4,

                subtitle: 'Atendimento Personalizado',

                content:
                    'Oferecemos soluções sob medida para cada projeto, garantindo que suas necessidades sejam atendidas com excelência.',
            },
        ],
        firstImage: imageMock.perfuracaoEmConcreto2,
        secondImage: imageMock.perfuracaoEmConcreto3,
        bookButton: {
            title: 'Agendar serviço',
            url: 'https://api.whatsapp.com/send?phone=552422472232',
        },
    },
    carouselSection: {
        images: [imageMock.perfuracaoEmConcreto2],
        title: 'A perfuração que você precisa',
        contents: [
            'A perfuração em concreto é um serviço essencial em diversas áreas da construção civil, reformas e instalações. Consiste na criação de aberturas precisas em estruturas de concreto, como paredes, lajes e pisos, para a passagem de tubulações, fios elétricos, ancoragens e outros elementos.',

            'Essa técnica exige o uso de equipamentos especializados e profissionais qualificados, capazes de realizar o trabalho com segurança e eficiência. As perfuratrizes, equipadas com brocas diamantadas, são as ferramentas mais utilizadas para perfurar o concreto, garantindo precisão e rapidez no processo. A escolha do equipamento e da broca adequada dependerá do tipo de concreto, do diâmetro e da profundidade do furo a ser realizado.',
        ],
        paginatioDots: [
            {
                id: 5,
                isSelected: false,
            },
            {
                id: 6,
                isSelected: true,
            },
            {
                id: 7,
                isSelected: false,
            },
            {
                id: 8,
                isSelected: false,
            },
        ],
    },
    bookServiceSection: {
        id: 'book-services',
        title: 'Precisa de perfuração em concreto? Agende agora mesmo!',
        bookButton: {
            title: 'Agendar serviço',
            url: 'https://api.whatsapp.com/send?phone=552422472232',
        },
    },
    specifications: [
        {
            id: 9,

            subtitle: 'Hilti BI+',
            content:
                'Conexão de desbloqueio rápido que permite a mudança de coroas em segundos',
        },
        {
            id: 10,

            subtitle: '25 a 202mm',
            content:
                'Perfuratriz diamantada compacta para perfuração de concreto',
        },
        {
            id: 11,

            subtitle: 'Engrenagem resistente',
            content:
                'Três velocidades de desempenho excepcional em todo o intervalo de diâmetros',
        },
        {
            id: 12,

            subtitle: 'Luz de led',
            content:
                'Controle de potência para obter a velocidade ideal e maximizar a vida útil das brocas',
        },
    ],
    specificationsAssets: {
        video: videoMock.specificationsSectionVideo,
    },
    specificationsData: {
        title: 'Agendar serviço',
        url: 'https://api.whatsapp.com/send?phone=552422472232',
    },
    footer: {
        principal:
            'A Casa do Martelete é especializada em locação de máquinas e equipamentos para construção civil.',
        networkTitle: 'Nossas redes',
        contactTitle: 'Entre em contato',
        contactInfo: {
            title: 'Telefone',
            number: '(24) 2247-2232',
            url: 'https://api.whatsapp.com/send?phone=552422472232',
        },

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
