// Assets
import { imageMock } from './assets';
import { icons } from '../assets';

export const products = [
    {
        image: imageMock.product1_photo3,
        productName: 'Martelete 2kg SDS plus Bosch 220v',
        productCode: 'GBH 2-24D',
        slug: 'martelete-2kg-GBH-2-24D',
        categorySlug: 'marteletes',
        description:
            'Equipamento adequado para perfuração em concreto e para retirada de rejuntamento e azulejo.',
        powerDetail: 'Elétrico',
        carouselImage: {
            principal: imageMock.product1_photo1,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product1_photo1,
                imageMock.product1_photo2,
                imageMock.product1_photo3,
                imageMock.product1_photo4,
            ],
        },
        details: ['Ponteiro, talhadeira ou broca não inclusos'],
        mobileDetails: 'Ponteiro, talhadeira ou broca não inclusos',

        specifications: [
            {
                subtitle: 'Especificações',
                info: [
                    'Perfurador Uso Industrial',
                    'Sistema de ajuste da posição do cinzel e talhadeira',
                    'Embreagem de segurança para maior proteção do usuário',
                    'Punho emborrachado para melhor agarre e aplicação',
                ],
            },
            {
                subtitle: 'Características técnicas',
                info: [
                    'Potência: 820 W',
                    'Impactos por minuto: 0 - 5100 i.p.m.',
                    'Nº de rotações: 0 - 1300 r.p.m.',
                    'Encaixe: SDS-plusJ',
                    'Força: 2,7 J',
                    'Peso: 2.8 kg',
                ],
            },
            {
                subtitle: 'Acompanha',
                info: ['Punho'],
            },
        ],
    },

    {
        image: imageMock.product2_photo4,
        productName: 'Martelete 2kg Dewalt SDS plus 220v',
        productCode: 'DCH263B',
        slug: 'martelete-2kg-DCH263B',
        categorySlug: 'marteletes',
        description:
            'Equipamento adequado para perfuração em concreto e para retirada de rejuntamento e azulejo.',
        powerDetail: 'Bateria',
        carouselImage: {
            principal: imageMock.product2_photo1,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product2_photo1,
                imageMock.product2_photo2,
                imageMock.product2_photo3,
                imageMock.product2_photo4,
            ],
        },
        details: ['DCH263B', 'Dewalt 220v', '2Kg SDS PLUS'],
        mobileDetails: 'DCH263B, Dewalt 220v, 2Kg SDS PLUS',

        specifications: [
            {
                subtitle: 'Especificações',
                info: [
                    'Sistema de ajuste da posição do cinzel e talhadeira',
                    'Botão de trava',
                    'Velocidade variável',
                    'Modos de operação: Perfurador com ou sem Impacto e Rompedor',
                ],
            },
            {
                subtitle: 'Características técnicas',
                info: [
                    'Potência: 820 W',
                    'Impactos por minuto: 0 - 4.300 i.p.m.',
                    'Nº de rotações: 0 - 11.650 r.p.m.',
                    'Encaixe: SDS-plus',
                    'Força: 3,0 J',
                ],
            },
            {
                subtitle: 'Acompanha',
                info: [
                    'Limitador de profundidade',
                    'Empunhadura lateral 360°',
                    'Carregador Bivolt DCB107',
                ],
            },
        ],
    },

    {
        image: imageMock.product3_photo3,
        productName: 'Martelete 5-7kg Dewalt SDS Max 220v',
        productCode: 'D25614K–B2',
        slug: 'martelete-5-7kg-D25614K–B2',
        categorySlug: 'marteletes',
        description:
            'Equipamento adequado para perfuração em concreto e para retirada de rejuntamento e azulejo.',
        carouselImage: {
            principal: imageMock.product3_photo1,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product3_photo1,
                imageMock.product3_photo2,
                imageMock.product3_photo3,
                imageMock.product3_photo4,
                imageMock.product3_photo5,
            ],
        },
        details: [
            'DCH481X2-B2',
            'Dewalt 220v',
            '5-7Kg SDS MAX',
            'Ponteiro inclusivo',
            'Talhadeira inclusa',
        ],
        mobileDetails:
            'DCH481X2-B2, Dewalt 220v, 5-7Kg SDS MAX, Ponteiro inclusivo, Talhadeira inclusa',
        powerDetail: 'Elétrico',

        specifications: [
            {
                subtitle: 'Especificações',
                info: [
                    'O Martelete Combinado Perfurador/ Rompedor é ideal para furos e fixações em alvenaria',
                    'Possui design ergonomicamente desenhado e compacto que oferece um maior controle e acesso a áreas apertadas',
                    'Ideal para profissionais de Construção Civil, Instaladores em geral, prestadores de serviços, indústrias, entre outros',
                    'Equipado com sistema anti-rotação e indicadores de manutenção',
                    'Controle de velocidade variável e energia de impacto',
                ],
            },
            {
                subtitle: 'Características técnicas',
                info: [
                    'Potência: 1,100 W',
                    'Impactos por minuto: 2850 r.p.m.',
                    'Encaixe: SDS-max',
                    'Força: 7,5 Js',
                    'Peso: 5.6 kg',
                ],
            },
            {
                subtitle: 'Acompanha',
                info: ['Ponteiro', 'Talhadeira'],
            },
        ],
    },

    {
        image: imageMock.product4_photo2,
        productName: 'Martelete 5-7kg Dewalt SDS Max 220v',
        productCode: 'DCH481X2-B2',
        slug: 'martelete-5-7kg-DCH481X2-B2',
        categorySlug: 'marteletes',
        description:
            'Equipamento adequado para perfuração em concreto e para retirada de rejuntamento e azulejo.',
        carouselImage: {
            principal: imageMock.product3_photo1,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product4_photo1,
                imageMock.product4_photo2,
                imageMock.product4_photo3,
                imageMock.product4_photo4,
                imageMock.product4_photo5,
            ],
        },
        details: [
            'DCH481X2-B2',
            'Dewalt 220v',
            '5-7Kg SDS MAX',
            'Ponteiro inclusivo',
            'Talhadeira inclusa',
        ],
        mobileDetails:
            'DCH481X2-B2, Dewalt 220v, 5-7Kg SDS MAX, Ponteiro inclusivo, Talhadeira inclusa',
        powerDetail: 'Bateria',

        specifications: [
            {
                subtitle: 'Especificações',
                info: [
                    'O Martelete Combinado Perfurador/ Rompedor é ideal para furos e fixações em alvenaria',
                    'Possui design ergonomicamente desenhado e compacto que oferece um maior controle e acesso a áreas apertadas',
                    'Ideal para profissionais de Construção Civil, Instaladores em geral, prestadores de serviços, indústrias, entre outros',
                    'Equipado com sistema anti-rotação e indicadores de manutenção',
                    'Controle de velocidade variável e energia de impacto',
                ],
            },
            {
                subtitle: 'Características técnicas',
                info: [
                    'Voltagem Bateria: 60V',
                    'Impactos por minuto: 3.150 ipm',
                    'Rotações por minuto: 540 rpm',
                    'Energia de impacto (EPTA 05/2009): 6,1 J',
                    'Capacidade max. de perfuração: 40mm',
                    'Peso: 6,65 kg',
                ],
            },
            {
                subtitle: 'Acompanha',
                info: [
                    'Bateria FLEXVOLT 9,0 Ah',
                    'Carregador rápido',
                    'Empunhadura Lateral',
                    'Ponteiro',
                    'Talhadeira',
                ],
            },
        ],
    },

    {
        image: imageMock.product5_photo5,
        productName: 'Martelete 10kg Dewalt SDS Max 220v',
        productCode: 'D25133K',
        slug: 'martelete-10kg-dewalt-sds-max-220-D25133K',
        categorySlug: 'marteletes',
        description:
            'Equipamento adequado para perfuração em concreto e para retirada de rejuntamento e azulejo.',
        powerDetail: 'Elétrico',
        carouselImage: {
            principal: imageMock.product5_photo1,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product5_photo1,
                imageMock.product5_photo2,
                imageMock.product5_photo3,
                imageMock.product5_photo4,
                imageMock.product5_photo5,
            ],
        },
        details: ['D25133K', 'Dewalt 220v'],
        mobileDetails: 'D25133K, Dewalt 220v',

        specifications: [
            {
                subtitle: 'Especificações',
                info: [
                    'Dupla isolação',
                    'Rendimento para remoção de concreto de dureza média de 490 kg por hora',
                    'Praticamente sem vibrações durante o funcionamento',
                ],
            },
            {
                subtitle: 'Características técnicas',
                info: [
                    'Potência: 1,500 W',
                    'Impactos por minuto: 900 - 1890 i.p.m',
                    'Encaixe: SDS-max',
                    'Força: 16,8 - 25 J',
                    'Peso: 10.1 kg',
                ],
            },
            {
                subtitle: 'Acompanha',
                info: ['Ponteiro', 'Talhadeira'],
            },
        ],
    },

    {
        image: imageMock.product6_photo4,
        productName: 'Martelete 15-18KG Makita Sextavado 220v',
        productCode: 'HM1307CB',
        slug: 'martelete-15-18kg-makita-sextavado-220-HM1307CB',
        categorySlug: 'marteletes',
        description: 'Indicado para demolição e concreto e asfalto.',
        powerDetail: 'Elétrico',
        carouselImage: {
            principal: imageMock.product6_photo1,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product6_photo1,
                imageMock.product6_photo2,
                imageMock.product6_photo3,
                imageMock.product6_photo4,
                imageMock.product6_photo5,
            ],
        },
        details: ['HM1307CB', 'Makita 220v'],
        mobileDetails: 'HM1307CB, Makita 220v',

        specifications: [
            {
                subtitle: 'Especificações',
                info: [
                    'Dupla isolação',
                    'Remove 1.700 kg/h de concreto de dureza média',
                    'Sistema Vibration Control: reduz as vibrações e aumenta a produtividade',
                    'Encaixe sextavado',
                ],
            },
            {
                subtitle: 'Características técnicas',
                info: [
                    'Potência: 1,750 W',
                    'Impactos por minuto: 1300 i.p.m.',
                    'Encaixe: Sextavado 28.6mm',
                    'Força: 41 J',
                    'Peso: 17.9 kg',
                ],
            },
            {
                subtitle: 'Acompanha',
                info: ['Ponteiro', 'Talhadeira'],
            },
        ],
    },

    {
        image: imageMock.product7_photo2,
        productName: 'Martelete 30kg Bosch Sextavado 220v',
        productCode: 'GSH 27 VC',
        slug: 'martelete-30kg-bosch-sextavado-220-GSH-27-VC',
        categorySlug: 'marteletes',
        description:
            'Indicado para demolição de sapatas, pisos de concreto, bases de máquinas, asfaltos e lajes.',
        powerDetail: 'Elétrico',
        carouselImage: {
            principal: imageMock.product7_photo1,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product7_photo1,
                imageMock.product7_photo2,
                imageMock.product7_photo3,
                imageMock.product7_photo4,
                imageMock.product7_photo5,
            ],
        },
        details: ['GSH-27-VC', 'Bosch 220v'],
        mobileDetails: 'GSH-27-VC, Bosch 220v',

        specifications: [
            {
                subtitle: 'Especificações',
                info: [
                    'Dupla isolação',
                    'Encaixe sextavado',
                    'Grande força de impacto graças a 62 joules de energia e 1000 impactos por minuto',
                ],
            },
            {
                subtitle: 'Características técnicas',
                info: [
                    'Potência: 2.000W',
                    'Impactos por minuto: 1.000 i.p.m.',
                    'Encaixe: Sextavado 28.6mm',
                    'Força: 62 J',
                    'Peso: 29.4kg',
                ],
            },
            {
                subtitle: 'Acompanha',
                info: ['Ponteiro', 'Talhadeira'],
            },
        ],
    },

    {
        image: imageMock.product7_photo2,
        productName: 'Martelete Demolidor 15/18KG Dewalt Sextavado',
        productCode: 'HM1307CB',
        slug: 'martelete-demolidor-15-18kg-HM1307CB',
        categorySlug: 'marteletes',
        description:
            'Indicado para utilização em lajes, pilares e vigas de concreto',
        powerDetail: 'Bateria',
        carouselImage: {
            principal: imageMock.product7_photo1,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product7_photo1,
                imageMock.product7_photo2,
                imageMock.product7_photo3,
                imageMock.product7_photo4,
                imageMock.product7_photo5,
            ],
        },
        details: ['HM1307CB', 'Dewalt'],
        mobileDetails: 'HM1307CB, Dewalt',

        specifications: [
            {
                subtitle: 'Especificações',
                info: [
                    'Dupla isolação',
                    'Encaixe sextavado',
                    'Remove 1.700kg/h de concreto de dureza média',
                    'Sistema Vibration Control: reduz as vibrações e aumenta a produtividade',
                ],
            },
        ],
    },
    {
        image: imageMock.product7_photo2,
        productName: 'Martelete Rompedor 10KG Dewalt SDS Max',
        productCode: 'D25133K',
        slug: 'martelete-rompedor-10kg-D25133K',
        categorySlug: 'marteletes',
        description:
            'Indicado para quebra de revesitmentos, contrapisos e lajes de concreto',
        powerDetail: 'Bateria',
        carouselImage: {
            principal: imageMock.product7_photo1,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product7_photo1,
                imageMock.product7_photo2,
                imageMock.product7_photo3,
                imageMock.product7_photo4,
                imageMock.product7_photo5,
            ],
        },
        details: ['D25133K', 'Dewalt'],
        mobileDetails: 'D25133K, Dewalt',

        specifications: [
            {
                subtitle: 'Especificações',
                info: [
                    'Dupla isolação',
                    'Rendimento para remoção de concreto de dureza média de 490kg por hora',
                    'Praticamente sem vibrações durante o funcionamento',
                    'Indicado para quebra de revestimentos, contrapisos e lajes de concreto',
                ],
            },
        ],
    },

    {
        image: imageMock.product29_photo1,
        productName: 'Martelo Demolidor Hexagonal 60V MAX* 15-18KG',
        productCode: '',
        slug: 'martelo-demolidor-hexagonal-60v-max-15-18kg',
        categorySlug: 'marteletes',
        description:
            'Equipamento ideal para demolições pesadas, oferecendo potência superior e desempenho eficiente com um design robusto e ergonômico. Perfeito para grandes projetos de construção e reforma.',
        powerDetail: 'Bateria',
        carouselImage: {
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [imageMock.product29_photo1],
        },
        details: ['Dewalt', 'Ponteiro', 'Talhadeira'],
        mobileDetails: 'Dewalt, ponteiro e talhadeira inclusos',

        specifications: [
            {
                subtitle: 'Especificações',
                info: [
                    'Versão sem fio muito mais conveniente uma vez que elimina a necessidade de um ponto eletrificado',
                    'Motor sem escovas de carvão, muito mais durabilidade com menos atividade de manutenção',
                    'Perform & Protect: Baixa vibração de 6,1 m/s², minimizando a fadiga do usuário e aumentando a produtividade',
                ],
            },

            {
                subtitle: 'Características técnicas',
                info: [
                    'Mecanismo interno flutuante para redução de vibração, totalmente blindado',
                    'Produto com 41 joules de energia de impacto, líder de categoria',
                    'O porta-ferramentas menor e menos intrusivo oferece peso reduzido e melhor visibilidade do cinzel',
                    'Empunhaduras laterais removíveis ideais para trabalhos em valas',
                    'Encaixe HEX de 28mm para uma ampla variedade de acessórios prontamente disponíveis',
                    'Indicador LED de serviço para informar melhor hora de manutenção',
                    'Posicionamento otimizado da bateria para manter o equilíbrio do produto',
                    'Compatível com adaptador para extração de pó DWH052 para operação que exijam contenção de pó',
                ],
            },

            {
                subtitle: 'Acompanha',
                info: [
                    'Ponteiro',
                    'Talhadeira',
                    'Bateria',
                    'Carregador',
                    'Maleta',
                ],
            },
        ],
    },

    {
        image: imageMock.product8_photo2,
        productName: 'Furadeira de Impacto 16mm (1/2) Makita 220v',
        productCode: 'HP 2070X',
        slug: 'furadeira-de-impacto-16mm-5-8-makita-220-HP-2070X',
        categorySlug: 'furadeiras',
        description:
            'Equipamento potente e versátil, ideal para perfurações em concreto, madeira e metais, com controle de velocidade e design ergonômico para maior conforto.',
        powerDetail: 'Elétrico',
        carouselImage: {
            principal: imageMock.product8_photo1,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product8_photo1,
                imageMock.product8_photo2,
                imageMock.product8_photo3,
                imageMock.product8_photo4,
                imageMock.product8_photo5,
            ],
        },
        details: ['HP-2070X', 'Makita 220v'],
        mobileDetails: 'HP-2070X, Makita 220v',

        specifications: [
            {
                subtitle: 'Especificações',
                info: [
                    'Indicada para perfurações em acabamentos de obra, sendo 220v',
                ],
            },
            {
                subtitle: 'Características técnicas',
                info: [
                    'Potência: 900 W',
                    'Nº de rotações: 645 - 1400 r.p.m.',
                    'Mandril: 1/2" – 16 mm',
                    'Peso: 4.1 kg',
                ],
            },
            {
                subtitle: 'Acompanha',
                info: ['Chave de mandril'],
            },
        ],
    },

    {
        image: imageMock.product9_photo4,
        productName: 'Furadeira de Impacto Industrial 16mm (5/8) Bosch 220v',
        productCode: 'GSB 30-2',
        slug: 'furadeira-de-impacto-industrial-16mm-5-8-bosch-220-GSB-30-2',
        categorySlug: 'furadeiras',
        description:
            'Equipamento robusto e eficiente, projetado para uso intenso em concreto, madeira e metal, com potência elevada e durabilidade para aplicações profissionais.',
        powerDetail: 'Elétrico',
        carouselImage: {
            principal: imageMock.product9_photo1,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product9_photo1,
                imageMock.product9_photo2,
                imageMock.product9_photo3,
                imageMock.product9_photo4,
                imageMock.product9_photo5,
            ],
        },
        details: ['GSB-30-2', 'Bosch 220v'],
        mobileDetails: 'GSB-30-2, Bosch 220v',

        specifications: [
            {
                subtitle: 'Especificações',
                info: [
                    'Indicada para perfuração em materiais que demandam maior potência e resistência que uma furadeira convencional, sendo 220v',
                ],
            },
            {
                subtitle: 'Características técnicas',
                info: [
                    'Potência: 900 W',
                    'Nº de rotações: 645 - 1400 r.p.m.',
                    'Mandril: 5/8" – 16 mm',
                    'Peso: 4.1 kg',
                ],
            },
            {
                subtitle: 'Acompanha',
                info: ['Chave de mandril'],
            },
        ],
    },

    {
        image: imageMock.product10_photo3,
        productName: 'Vibrador de concreto Bosch 220v',
        productCode: 'GVC 22EX',
        slug: 'vibrador-de-concreto-bosch-220-GVC-22EX',
        categorySlug: 'vibradores-de-concreto',
        description: 'Equipamento adequado para adensamento de concreto.',
        powerDetail: 'Elétrico',
        carouselImage: {
            principal: imageMock.product10_photo1,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product10_photo1,
                imageMock.product10_photo2,
                imageMock.product10_photo3,
                imageMock.product10_photo4,
                imageMock.product10_photo5,
            ],
        },
        details: ['GVC-22EX', 'Bosch 220v'],
        mobileDetails: 'GVC-22EX, Bosch 220v',

        specifications: [
            {
                subtitle: 'Especificações',
                info: [
                    'Imbatível na relação peso x potência: 2.200 em 3,8 kg',
                    'Fusível de segurança: protege o equipamento contra sobrecarga em casos de travamento do Mangote',
                ],
            },
            {
                subtitle: 'Características técnicas',
                info: [
                    'Potência: 2.200 W',
                    'Frequência elétrica: 50/60 Hz',
                    'Vibrações de frequência: 20.000 v.p.m.',
                    'Variantes de mangueira: 3,5 m ou 1,5 m com 35 mm de diâmetro.',
                    'Peso: 4 kg',
                ],
            },
            {
                subtitle: 'Acompanha',
                info: ['Mangote 1,5m ou 3,5m'],
            },
        ],
    },

    {
        image: imageMock.product11_photo4,
        productName: 'Vibrador de concreto Dewalt 220v',
        productCode: 'DCE531B',
        slug: 'vibrador-de-concreto-dewalt-220-DCE531B',
        categorySlug: 'vibradores-de-concreto',
        description: 'Equipamento adequado para adensamento de concreto.',
        powerDetail: 'Bateria',
        carouselImage: {
            principal: imageMock.product11_photo1,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product11_photo1,
                imageMock.product11_photo2,
                imageMock.product11_photo3,
                imageMock.product11_photo4,
                imageMock.product11_photo5,
            ],
        },
        details: ['DCE531B', 'Dewalt 220v'],
        mobileDetails: 'DCE531B, Dewalt 220v',

        specifications: [
            {
                subtitle: 'Especificações',
                info: [
                    'Mangote flexível de 1,200mm para um grande alcance',
                    '14000 Vibrações por minuto, oferece máxima eficiência',
                    'Capacidade de 1-1/8" de diâmetro oferece potência máxima de consolidação',
                ],
            },
            {
                subtitle: 'Características técnicas',
                info: [
                    'Potência: 2.200 W',
                    'Frequência elétrica: 50/60 Hz',
                    'Vibrações de frequência: 14.000 v.p.m.',
                    'Variantes de mangueira: 1200mm de comprimento',
                ],
            },
            {
                subtitle: 'Acompanha',
                info: ['Mangote 1,2m'],
            },
        ],
    },

    {
        image: imageMock.product12_photo1,
        productName: 'Serra Mármore Dewalt 220v',
        productCode: 'DW862-B2',
        slug: 'serra-marmore-dewalt-220-DW862-B2',
        categorySlug: 'serras',
        description:
            'Equipamento adequado para cortes de peças cerâmica, mármores, emboço e concreto.',
        powerDetail: 'Elétrico',
        carouselImage: {
            principal: imageMock.product12_photo1,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product12_photo1,
                imageMock.product12_photo2,
                imageMock.product12_photo3,
                imageMock.product12_photo4,
                imageMock.product12_photo5,
            ],
        },
        details: ['DW862-B2', 'Dewalt 220v'],
        mobileDetails: 'DW862-B2, Dewalt 220v',

        specifications: [
            {
                subtitle: 'Especificações',
                info: [
                    'Casca grossa para toda obra',
                    'Motor potente para os trabalhos mais pesados',
                    'Trabalha com discos diamantados e côncavos',
                    'Botão de segurança',
                    'Cortes em ângulo',
                    'Dupla isolação',
                ],
            },
            {
                subtitle: 'Características técnicas',
                info: [
                    'Potência: 1.450W',
                    'Capacidades: 0 grau: 30 mm | 45 graus: 21,5mm',
                    'Diâmetro do disco: 125 mm',
                    'Rotações por minuto: 12.200 r.p.m.',
                    'Peso: 3 kg',
                ],
            },
        ],
    },

    {
        image: imageMock.product13_photo5,
        productName: 'Serra Circular Dewalt 220v 7 ¼”',
        productCode: 'DWE 575-B2',
        slug: 'serra-circular-dewalt-220v-7-¼-DWE-575-B2',
        categorySlug: 'serras',
        description: 'Equipamento indicado para trabalhos em carpintaria.',
        powerDetail: 'Elétrico',
        carouselImage: {
            principal: imageMock.product13_photo1,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product13_photo1,
                imageMock.product13_photo2,
                imageMock.product13_photo3,
                imageMock.product13_photo4,
                imageMock.product13_photo5,
            ],
        },
        details: ['DWE-575-B2', 'Dewalt 220v'],
        mobileDetails: 'DWE-575-B2, Dewalt 220v',

        specifications: [
            {
                subtitle: 'Especificações',
                info: ['Tecnologia Magnesium', 'Dupla isolação'],
            },
            {
                subtitle: 'Características técnicas',
                info: [
                    'Potência: 1.800W',
                    'Capacidades de corte: 90º: 63.5mm | 45º: 45mm',
                    'Diâmetro da lâmina: 185mm',
                    'Diâmetro do furo: 20mm',
                    'Rotações por minuto: 5.800',
                    'Dimensões(C x L x A): 317 x 240 x 265mm',
                    'Peso: 4.6kg',
                ],
            },
            {
                subtitle: 'Acompanha',
                info: ['Guia reta', 'Punho lateral', 'Chaves'],
            },
        ],
    },

    {
        image: imageMock.product28_photo1,
        productName: 'Serra Circular Dewalt 220v 9 ¼”',
        productCode: 'DWE 575-B2',
        slug: 'serra-circular-dewalt-220v-9-¼-DWE-575-B2',
        categorySlug: 'serras',
        description: 'Equipamento indicado para trabalhos em carpintaria.',
        powerDetail: 'Elétrico',
        carouselImage: {
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [imageMock.product28_photo1],
        },
        details: ['DWE-575-B2', 'Dewalt 220v'],
        mobileDetails: 'DWE-575-B2, Dewalt 220v',

        specifications: [
            {
                subtitle: 'Especificações',
                info: ['Dupla isolação'],
            },
            {
                subtitle: 'Características técnicas',
                info: [
                    'Potência: 1650W (127v)',
                    'Rotações por minuto: 4.100',
                    'Capacidades de corte: 90°: 85mm | 45°: 60mm | 50°: 53mm',
                    'Diâmetro da lâmina: 235mm',
                    'Comprimento total: 380mm',
                    'Peso: 7kg',
                ],
            },
            {
                subtitle: 'Acompanha',
                info: ['Punho lateral', 'Chaves'],
            },
        ],
    },

    {
        image: imageMock.product15_photo3,
        productName: 'Esmerilhadeira Angular 7’ Dewalt 220v',
        productCode: 'DWE491',
        slug: 'esmerilhadeira-angular-7-dewalt-220v-DWE491',
        categorySlug: 'lixadeiras-e-esmerilhadeiras',
        description:
            'Equipamento adequado para cortes e desbastes precisos com potência e durabilidade.',
        powerDetail: 'Elétrico',
        carouselImage: {
            principal: imageMock.product15_photo1,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product15_photo1,
                imageMock.product15_photo2,
                imageMock.product15_photo3,
                imageMock.product15_photo4,
                imageMock.product15_photo5,
            ],
        },
        details: ['DWE491', 'Dewalt 220v'],
        mobileDetails: 'DWE491, Dewalt 220v',

        specifications: [
            {
                subtitle: 'Especificações',
                info: ['Dupla isolação', 'Interruptor deslizante'],
            },
            {
                subtitle: 'Características técnicas',
                info: [
                    'Potência: 2200W',
                    'Diâmetro do disco: 180mm (7”)',
                    'Rotações por minuto: 8.500 r.p.m.',
                    'Peso: 4.9kg',
                ],
            },
            {
                subtitle: 'Acompanha',
                info: ['Chave de pino', ' Punho lateral'],
            },
        ],
    },

    {
        image: imageMock.product16_photo1,
        productName: 'Esmerilhadeira Angular 4’ 1/2 Dewalt 220v',
        productCode: 'DWE491',
        slug: 'esmerilhadeira-angular-4-½-dewalt-220v-DWE491',
        categorySlug: 'lixadeiras-e-esmerilhadeiras',
        description:
            'Equipamento oferece potência e precisão para cortes e desbastes, perfeita para trabalhos em espaços menores e demandas intensas.',
        powerDetail: 'Elétrico',
        carouselImage: {
            principal: imageMock.product16_photo1,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product16_photo1,
                imageMock.product16_photo2,
                imageMock.product16_photo3,
            ],
        },
        details: ['DWE491', 'Dewalt 220v'],
        mobileDetails: 'DWE491, Dewalt 220v',

        specifications: [
            {
                subtitle: 'Especificações',
                info: ['Dupla isolação', 'Interruptor deslizante'],
            },
            {
                subtitle: 'Características técnicas',
                info: [
                    'Potência: 800W',
                    'Diâmetro do disco: 115mm (4 1/2”)',
                    'Rotações por minuto: 11.000 r.p.m.',
                    'Dimensões(C x L x A): 271 x 129 x 106mm',
                    'Peso: 1.8kg',
                ],
            },
            {
                subtitle: 'Acompanha',
                info: ['Chave de pino', 'Punho lateral'],
            },
        ],
    },

    {
        image: imageMock.product31_photo1,
        productName: 'Lixadeira Obrital Treme-Treme',
        productCode: '',
        slug: 'lixadeira-orbital-treme-treme',
        categorySlug: 'lixadeiras-e-esmerilhadeiras',
        description:
            'Equipamento remove resíduos, imperfeições e camadas de tinta antigas de maneira eficiente, deixando a superfície lisa e pronta para receber o novo revestimento.',
        powerDetail: 'Elétrico',
        carouselImage: {
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [imageMock.product31_photo1],
        },
        details: ['Wesco 127v'],
        mobileDetails: 'Wesco 127v',

        specifications: [
            {
                subtitle: 'Especificações',
                info: [
                    'A principal função da lixadeira orbital é preparar superfícies para a pintura ou acabamento',
                    'Ela remove resíduos, imperfeições e camadas de tinta antigas de maneira eficiente, deixando a superfície lisa e pronta para receber o novo revestimento',
                ],
            },
            {
                subtitle: 'Características técnicas',
                info: ['Elétrica', '127v'],
            },
        ],
    },

    {
        image: imageMock.product30_photo1,
        productName: 'Lixadeira Vertical Elétrica',
        productCode: '',
        slug: 'lixadeira-vertical-eletrica-127',
        categorySlug: 'lixadeiras-e-esmerilhadeiras',
        description:
            'Equipamento permite o polimento de materiais como madeira, metal, plástico, massa de aparelhar ou verniz.',
        powerDetail: 'Elétrico',
        carouselImage: {
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [imageMock.product30_photo1],
        },
        details: ['Makita 127v'],
        mobileDetails: 'Makita 127v',

        specifications: [
            {
                subtitle: 'Especificações',
                info: [
                    'Ela permite o polimento de materiais como madeira, metal, plástico, massa de aparelhar ou verniz',
                    'Também trabalha com superfícies planas o com formas arredondadas, como as curvas ou as circulares',
                    'O lixamento proporcionado por ela é fino e não apresenta estrias, o que nem sempre é possível obter com outros tipos',
                ],
            },
            {
                subtitle: 'Trabalha com',
                info: ['Dupla isolação', 'Interruptor deslizante'],
            },
            {
                subtitle: 'Características técnicas',
                info: ['Elétrica', '127v'],
            },
        ],
    },

    {
        image: imageMock.product17_photo1,
        productName: 'Andaime 1,0M X 1,0M',
        productCode: '',
        slug: 'andaime-1m-x-1m',
        categorySlug: 'andaimes',
        description:
            'Equipamento adequado para permitir o acesso a áreas elevadas, facilitando a execução de diversas tarefas.',
        carouselImage: {
            principal: imageMock.product17_photo1,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [imageMock.product17_photo1, imageMock.product17_photo2],
        },
        details: ['Andaime 1,0M x 1,0M'],
        mobileDetails: 'Andaime 1,0M x 1,0M',

        specifications: [
            {
                subtitle: 'Descrição',
                info: ['Andaime 1,0M x 1,0M'],
            },
        ],
    },

    {
        image: imageMock.product18_photo2,
        productName: 'Andaime 1,0M X 1,5M',
        productCode: '',
        slug: 'andaime-1m-x-1-5m',
        categorySlug: 'andaimes',
        description:
            'Equipamento adequado para permitir o acesso a áreas elevadas, facilitando a execução de diversas tarefas.',
        carouselImage: {
            principal: imageMock.product18_photo1,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [imageMock.product18_photo1, imageMock.product18_photo2],
        },
        details: ['Andaime 1,0M x 1,5M'],
        mobileDetails: 'Andaime 1,0M x 1,5M',

        specifications: [
            {
                subtitle: 'Descrição',
                info: ['Andaime 1,0M x 1,5M'],
            },
        ],
    },

    {
        image: imageMock.product19_photo1,
        productName: 'Sapatas ajustáveis para andaimes',
        productCode: '',
        slug: 'sapatas-ajustaveis-para-andaimes',
        categorySlug: 'andaimes',
        description:
            'Equipamento que garante estabilidade e segurança, permitindo ajuste preciso em diferentes superfícies.',
        carouselImage: {
            principal: imageMock.product19_photo1,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product19_photo1,
                imageMock.product19_photo2,
                imageMock.product19_photo3,
                imageMock.product19_photo4,
            ],
        },
        details: ['Sapatas ajustáveis para andaimes'],
        mobileDetails: 'Sapatas ajustáveis para andaimes',

        specifications: [
            {
                subtitle: 'Descrição',
                info: ['Sapatas ajustáveis para andaimes'],
            },
        ],
    },

    {
        image: imageMock.product20_photo3,
        productName: 'Rodízios para andaimes',
        productCode: '',
        slug: 'rodizios-para-andaimes',
        categorySlug: 'andaimes',
        description:
            'Equipamentos que facilitam o movimento e a manobra dos andaimes, oferecendo mobilidade e flexibilidade em obras e reformas.',
        carouselImage: {
            principal: imageMock.product20_photo1,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product20_photo1,
                imageMock.product20_photo2,
                imageMock.product20_photo3,
                imageMock.product20_photo4,
            ],
        },
        details: ['Rodízios para andaimes'],
        mobileDetails: 'Rodízios para andaimes',

        specifications: [
            {
                subtitle: 'Descrição',
                info: ['Rodízios para andaimes'],
            },
        ],
    },

    {
        image: imageMock.product21_photo2,
        productName: 'Travas para andaimes',
        productCode: '',
        slug: 'travas-para-andaimes',
        categorySlug: 'andaimes',
        description:
            'Equipamentos que asseguram a estabilidade e segurança estrutural, matendo as partes do andaime firmemente fixas durante o uso.',
        carouselImage: {
            principal: imageMock.product21_photo1,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product21_photo1,
                imageMock.product21_photo2,
                imageMock.product21_photo3,
                imageMock.product21_photo4,
            ],
        },
        details: ['Travas para andaimes'],
        mobileDetails: 'Travas para andaimes',

        specifications: [
            {
                subtitle: 'Descrição',
                info: ['Travas para andaimes'],
            },
        ],
    },

    {
        image: imageMock.product22_photo4,
        productName: 'Plataforma para andaimes 1,5M',
        productCode: '',
        slug: 'plataforma-para-andaimes-1-5m',
        categorySlug: 'andaimes',
        description:
            'Equipamento que proporciona uma superfície estável e segura para o trabalho em altura, ideal para construção e reparo.',
        carouselImage: {
            principal: imageMock.product22_photo1,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product22_photo1,
                imageMock.product22_photo2,
                imageMock.product22_photo3,
                imageMock.product22_photo4,
            ],
        },
        details: ['Plataforma para andaimes 1,5M'],
        mobileDetails: 'Plataforma para andaimes 1,5M',

        specifications: [
            {
                subtitle: 'Descrição',
                info: ['Plataforma para andaimes'],
            },
        ],
    },

    {
        image: imageMock.product23_photo4,
        productName: 'Plataforma para andaimes 1,0M',
        productCode: '',
        slug: 'plataforma-para-andaimes-1m',
        categorySlug: 'andaimes',
        description:
            'Equipamento que proporciona uma superfície estável e segura para o trabalho em altura, ideal para construção e reparo.',
        carouselImage: {
            principal: imageMock.product23_photo1,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product23_photo1,
                imageMock.product23_photo2,
                imageMock.product23_photo3,
                imageMock.product23_photo4,
            ],
        },
        details: ['Plataforma para andaimes 1,0M'],
        mobileDetails: 'Plataforma para andaimes 1,0M',

        specifications: [
            {
                subtitle: 'Descrição',
                info: ['Plataforma para andaimes'],
            },
        ],
    },

    {
        image: imageMock.product24_photo1,
        productName: 'Barra 5/8 Ancoragem 500mm (70cm) C/ Flange',
        productCode: '',
        slug: 'barra5-8-ancoragem-500mm-70cm-c-flange',
        categorySlug: 'andaimes',
        description:
            'Equipamento oferece uma fixação robusta e segura em estruturas, ideal para reforço e estabilização em construções.',
        carouselImage: {
            principal: imageMock.product24_photo1,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product24_photo1,
                imageMock.product24_photo2,
                imageMock.product24_photo3,
                imageMock.product24_photo4,
            ],
        },
        details: ['Travamento de:', 'Formas de concreto', 'Vigas', 'Pilares'],
        mobileDetails: 'Travamento de: Formas de concreto, vigas e pilares',

        specifications: [
            {
                subtitle: 'Descrição',
                info: [
                    'Barra de ancoragem 5/8 completa, ideal para o travamento de formas de concreto para muros, vigas, pilares e paredes concretadas com formas de madeira',
                    'Também pode ser utilizada para fixar suportes de bandejas de proteção em fachadas de obras da construção civil',
                ],
            },
            {
                subtitle: 'Ideal para',
                info: [
                    'Vigas',
                    'Travamento de formas de concreto para muros',
                    'Pilares e paredes concretadas com formas de madeira',
                ],
            },
            {
                subtitle: 'Acompanha',
                info: ['Porca'],
            },
        ],
    },

    {
        image: imageMock.product27_photo1,
        productName: 'Quadro Elétrico de tomadas',
        productCode: '',
        slug: 'quadro-robo',
        categorySlug: 'inicio-de-obra',
        description:
            'Equipamento perfeito para ser utilizado em obras e instalações provisórias o até mesmo pátios de estacionamentos onde existem maquinários que necessitem de conexões elétricas seguras e de agilidade.',
        carouselImage: {
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [imageMock.product27_photo1],
        },
        details: ['Masterluz', 'Quadro Robô'],
        mobileDetails: 'Masterluz; Quadro Robô,',

        specifications: [
            {
                subtitle: 'Especificações',
                info: [
                    'Tradicionalmente conhecidos como "Robôs" ou "Quadros Robô", os quadros elétricos tipo tomadas são perfeitos para serem utilizados em obras e instalações provisórias ou até mesmo para aplicações em pátios de estacionamento para caminhões frigoríficos, empilhadeiras e demais maquinários que necessitem de conexões elétricas seguras e agilidade',
                ],
            },

            {
                subtitle: 'Acompanha',
                info: ['Suporte'],
            },
        ],
    },

    {
        image: imageMock.product24_photo1,
        productName: 'Quadro Elétrico de Distribuição',
        productCode: '',
        slug: 'quadro-barracao',
        categorySlug: 'inicio-de-obra',
        description:
            'Equipamento essencial em construções, ele reúne toda a fiação e conexões elétricas da residência ou barracão de obra, garantindo uma distribuição elétrica segura e organizada.',
        carouselImage: {
            principal: imageMock.product24_photo1,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product24_photo1,
                imageMock.product24_photo2,
                imageMock.product24_photo3,
                imageMock.product24_photo4,
            ],
        },
        details: ['Masterluz', 'Quadro Barracão'],
        mobileDetails: 'Masterluz; Quadro Barracão',

        specifications: [
            {
                subtitle: 'Especificações',
                info: [
                    'O quadro de distribuição, também conhecido como Quadro Barracão, é um painel essencial em construções.',
                    'Ele reúne toda a fiação e conexões elétricas da residência ou barracão de obra, garantindo uma distribuição elétrica segura e organizada.',
                ],
            },

            {
                subtitle: 'Acompanha',
                info: ['Suporte'],
            },
        ],
    },

    {
        image: imageMock.product25_photo1,
        productName: 'Estufa de marmitas',
        productCode: '',
        slug: 'estufa-de-marmitas',
        categorySlug: 'inicio-de-obra',
        description:
            'Estufa de marmitas ideal para manter refeições quentes e prontas para o consumo, com controle preciso de temperatura.',
        powerDetail: 'Elétrico',
        carouselImage: {
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [imageMock.product25_photo1, imageMock.product25_photo2],
        },
        details: ['Opção para:', '50 ou 30 marmitas', '220v'],
        mobileDetails: 'Opção para 50 ou 30 marmitas; 220v',

        specifications: [
            {
                subtitle: 'Especificações',
                info: [
                    'Marmiteiro a seco industrial, acabamento externo em aço inox',
                    'Não precisa de água, é só colocar na tomada, regular a temperatura e já está pronto para uso',
                    'Aquecimento uniforme através de resistências blindadas em aço inox',
                    'Perfeito isolamento em lã de vidro garantindo baixo consumo energético',
                    'Temperatura constrola através de termostato de 20 à 120°C',
                ],
            },
        ],
    },

    {
        image: imageMock.product26_photo1,
        productName: 'Bebedouro de coluna Inox',
        productCode: '',
        slug: 'bebedouro-de-coluna-inox',
        categorySlug: 'inicio-de-obra',
        description:
            'Bebedouro feito de materiais resistentes e duráveis que garantem uma bebida segura o tempo todo.',
        powerDetail: 'Elétrico',
        carouselImage: {
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [imageMock.product26_photo1],
        },
        details: ['127v/220v', 'Permite armazenar e manter água'],
        mobileDetails: '127v/220v, permite armazenar e manter água',

        specifications: [
            {
                subtitle: 'Especificações',
                info: [
                    'Bebedouro industrial coluna',
                    'Fornece água',
                    'Permite armazenar e manter a água a uma temperatura ideal',
                    'Este bebedouro é feito de materiais resistentes e duráveis que garantem uma bebida segura o tempo todo',
                ],
            },
        ],
    },
    {
        image: imageMock.product32_photo1,
        productName: 'Aspirador de pó e água 45LT 1250W 220v',
        productCode: '',
        slug: 'aspirador-de-po-e-agua-45-lt',
        categorySlug: 'maquinas-limpeza',
        description:
            'Ideal para extração/contenção de pó em aplicações de cortar parede, serrar, lixar, esmerilhar materiais duros, principalmente concreto, lixamento de drywall e atividades gerais de limpeza de canteiro de obra.',
        powerDetail: 'Elétrico',
        carouselImage: {
            principal: imageMock.product24_photo1,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product32_photo1,
                imageMock.product32_photo2,
                imageMock.product32_photo3,
            ],
        },
        details: ['220v', 'Extração e contenção de pó'],
        mobileDetails: '220v; Extração e contenção de pó',

        specifications: [
            {
                subtitle: 'Especificações',
                info: [
                    'Comprimento Mangueira 7" (2,1m)',
                    'Nível Potência Sonora: 90 dB (A)',
                    'Tipo de Filtro: Standard',
                    'Índice de Proteção IPX4',
                    'Alça reforçada facilita o transporte Interruptor robusto, durável e resistência a água',
                    'Presilha lateral para prender e organizar facilmente a mangueira',
                    'Rodízios emborrachados permitem movimentação em superfíceis e ambientes de serviço pesado',
                    'Cabo de alimentação de 6,5m com armazenamento embutido',
                    'Filtro Clean Connect™, que facilita a instalação e reposição',
                    'Bujão para drenar líquidos sem esforço',
                    'Suporte removível para os acessórios',
                ],
            },

            {
                subtitle: 'Acompanha',
                info: [
                    '(1) Mangueira',
                    '(2) Tubos Extensores',
                    '(1) Escova para piso',
                    '(1) Bocal para cantos e frestas',
                    '(1) Bocal para tecidos e superfícies',
                    '(1) Porta acessórios removível',
                    '(1) Coletor descartável',
                    '(1) Filtro Clean Connect™',
                    '(4) Rodízios',
                ],
            },
        ],
    },
    {
        image: imageMock.product33_photo1,
        productName: 'Lavadora de alta pressão Bosch',
        productCode: 'GHP 4-520',
        slug: 'lavadora-de-alta-pressão-bosch-220v',
        categorySlug: 'maquinas-limpeza',
        description:
            'Equipamento potente e compacto, ideal para limpezas pesadas com alta pressão, com motor de longa durabilidade e fácil mobilidade para uso profissional.',
        powerDetail: 'Elétrico',
        carouselImage: {
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [imageMock.product33_photo1, imageMock.product33_photo2],
        },
        details: ['220v', 'Limpeza potente', 'Bomba de pistão quádruplo'],
        mobileDetails: '220v; Limpeza potente; Bomba de pistão quádruplo',

        specifications: [
            {
                subtitle: 'Especificações',
                info: [
                    'Limpeza potente, com mangueira armada de aço durável e bomba de pistão quádruplo',
                    'A tecnologia de bomba quádrupla e o motor de indução proporcionam um desempenho de limpeza potente e durável',
                    'Lança turbo giratória dedicada e lança de jato plano ajustável para trabalhos de limpeza específicos',
                ],
            },

            {
                subtitle: 'Características técnicas',
                info: [
                    'Pressão máxima: 173,2 bar',
                    'Pressão de operação: 115,5 bar',
                    'Tensão elétrica: 220 V',
                    'Temperatura máxima de admissão: 40 °C',
                    'Comprimento da mangueira: 9m',
                    'Material (mangueira): Reforçado com aço',
                    'Vazão nominal: 7,31/min',
                    'Vazão nominal máxima: 7,31/min',
                    'Sistema de bomba: Placa oscilante',
                    'Pistões: Aço inoxidável quadruplo',
                    'Tipo de motor: Indução',
                    'Lança: Bico rotativo e de jato plano variável',
                ],
            },

            {
                subtitle: 'Acompanha',
                info: [
                    '(1) lança rotativa',
                    '(1) lança variável',
                    '(1) mangueira reforçada com aço',
                    '(1) gatilho',
                    '(1) filtro de água de alumínio',
                ],
            },
        ],
    },
];
