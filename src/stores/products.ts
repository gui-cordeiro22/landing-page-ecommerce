// Assets
import { imageMock } from './assets';
import { icons } from '../assets';

export const products = [
    {
        image: imageMock.product1_photo1,
        productName: 'Jaqueta Jeans Oversized',
        productCode: 'JJ-OVS-2025',
        slug: 'jaqueta-jeans-oversized',
        categorySlug: 'roupas',
        description:
            'Jaqueta jeans oversized unissex com acabamento premium e lavagem estonada.',
        powerDetail: 'Não se aplica',
        carouselImage: {
            principal: imageMock.product1_photo1,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product1_photo1,
                imageMock.product1_photo2,
                imageMock.product1_photo3,
            ],
        },
        details: ['Jeans 100% algodão', 'Modelagem oversized'],
        mobileDetails: 'Jeans 100% algodão, Modelagem oversized',
        specifications: [
            {
                subtitle: 'Especificações',
                info: [
                    'Tecido: 100% Algodão',
                    'Cor: Azul estonado',
                    'Modelagem: Oversized',
                ],
            },
            {
                subtitle: 'Características técnicas',
                info: [
                    'Peso: 1,2 kg',
                    'Tamanhos: P, M, G, GG',
                    'Gênero: Unissex',
                ],
            },
            {
                subtitle: 'Acompanha',
                info: ['Etiqueta personalizada', 'Embalagem ecológica'],
            },
        ],
    },

    {
        image: imageMock.product1_photo2,
        productName: 'Volkswagen Gol G2 1.0 1998',
        productCode: 'GOL-G2-1998',
        slug: 'volkswagen-gol-g2-1998',
        categorySlug: 'carros',
        description:
            'Clássico Gol G2 1998 1.0 motor AT, econômico e resistente.',
        powerDetail: 'Gasolina',
        carouselImage: {
            principal: imageMock.product1_photo2,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product1_photo2,
                imageMock.product1_photo3,
                imageMock.product1_photo4,
            ],
        },
        details: ['Motor 1.0 AT', 'Ano 1998/1999', '2 portas', 'Cor Vermelha'],
        mobileDetails: 'Motor 1.0 AT, 1998/1999, 2 portas, Cor Vermelha',
        specifications: [
            {
                subtitle: 'Especificações',
                info: [
                    'Potência: 54 cv',
                    'Câmbio manual de 5 marchas',
                    'Consumo médio: 12 km/l',
                ],
            },
            {
                subtitle: 'Características técnicas',
                info: [
                    'Combustível: Gasolina',
                    'Portas: 2',
                    'Peso: 930 kg',
                    'Tanque: 50 L',
                ],
            },
            {
                subtitle: 'Acompanha',
                info: ['Manual do proprietário', 'Estepe'],
            },
        ],
    },

    {
        image: imageMock.product1_photo3,
        productName: 'Curso Online - React para Iniciantes',
        productCode: 'CRS-REACT-2025',
        slug: 'curso-react-para-iniciantes',
        categorySlug: 'infoprodutos',
        description:
            'Curso completo de React para iniciantes, com exercícios práticos e projeto final.',
        powerDetail: 'Digital',
        carouselImage: {
            principal: imageMock.product1_photo3,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product1_photo3,
                imageMock.product1_photo4,
                imageMock.product2_photo1,
            ],
        },
        details: [
            'Mais de 20 horas de conteúdo',
            'Certificado de conclusão',
            'Suporte via fórum',
        ],
        mobileDetails: '20h conteúdo, certificado, suporte via fórum',
        specifications: [
            {
                subtitle: 'Especificações',
                info: [
                    'Formato: 100% online',
                    'Acesso vitalício',
                    'Plataforma própria',
                ],
            },
            {
                subtitle: 'Características técnicas',
                info: [
                    'Carga horária: 20h',
                    'Nível: Iniciante',
                    'Idioma: Português',
                ],
            },
            {
                subtitle: 'Acompanha',
                info: [
                    'Material em PDF',
                    'Exercícios práticos',
                    'Projeto final guiado',
                ],
            },
        ],
    },

    {
        image: imageMock.product1_photo4,
        productName: 'iPhone 15 Pro Max',
        productCode: 'IP15PM-256',
        slug: 'iphone-15-pro-max',
        categorySlug: 'eletronicos',
        description:
            'Smartphone Apple iPhone 15 Pro Max 256GB, câmera tripla e chip A17 Pro.',
        powerDetail: 'Bateria',
        carouselImage: {
            principal: imageMock.product1_photo4,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product1_photo4,
                imageMock.product2_photo1,
                imageMock.product2_photo2,
            ],
        },
        details: ['256GB', 'Câmera tripla', 'Tela OLED 6.7"'],
        mobileDetails: '256GB, Câmera tripla, Tela OLED 6.7"',
        specifications: [
            {
                subtitle: 'Especificações',
                info: ['Tela: 6.7" OLED', 'Câmera tripla 48MP', 'Face ID'],
            },
            {
                subtitle: 'Características técnicas',
                info: ['Chip A17 Pro', 'Bateria 4350 mAh', 'iOS 17'],
            },
            { subtitle: 'Acompanha', info: ['Cabo USB-C', 'Manual'] },
        ],
    },

    {
        image: imageMock.product2_photo1,
        productName: 'MacBook Air M3 2025',
        productCode: 'MBA-M3-2025',
        slug: 'macbook-air-m3-2025',
        categorySlug: 'eletronicos',
        description:
            'Notebook Apple MacBook Air com chip M3, 16GB RAM, SSD 512GB.',
        powerDetail: 'Bateria',
        carouselImage: {
            principal: imageMock.product2_photo1,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product2_photo1,
                imageMock.product2_photo2,
                imageMock.product2_photo3,
            ],
        },
        details: ['16GB RAM', 'SSD 512GB', 'Tela 13.6" Liquid Retina'],
        mobileDetails: '16GB RAM, SSD 512GB, Tela 13.6"',
        specifications: [
            {
                subtitle: 'Especificações',
                info: ['Chip M3', 'GPU 10 núcleos', 'Teclado retroiluminado'],
            },
            {
                subtitle: 'Características técnicas',
                info: [
                    'Peso: 1,24 kg',
                    'Portas: 2x USB-C, 1x MagSafe',
                    'Bateria até 18h',
                ],
            },
            { subtitle: 'Acompanha', info: ['Carregador USB-C 30W', 'Manual'] },
        ],
    },

    {
        image: imageMock.product2_photo2,
        productName: 'Fender Jazz Bass American Pro II',
        productCode: 'FJB-APII',
        slug: 'fender-jazz-bass-american-pro-ii',
        categorySlug: 'instrumentos',
        description:
            'Baixo Fender Jazz Bass American Professional II, 4 cordas, cor Sunburst.',
        powerDetail: 'Não se aplica',
        carouselImage: {
            principal: imageMock.product2_photo2,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product2_photo2,
                imageMock.product2_photo3,
                imageMock.product2_photo4,
            ],
        },
        details: ['4 cordas', 'Cor: Sunburst', 'Captadores V-Mod II'],
        mobileDetails: '4 cordas, Sunburst, Captadores V-Mod II',
        specifications: [
            {
                subtitle: 'Especificações',
                info: [
                    'Braço em Maple',
                    'Escala em Rosewood',
                    'Trastes médios jumbo',
                ],
            },
            {
                subtitle: 'Características técnicas',
                info: ['Peso: 4.3 kg', 'Escala: 34"', 'Corpo em Alder'],
            },
            {
                subtitle: 'Acompanha',
                info: ['Case rígido Fender', 'Correia', 'Chave de regulagem'],
            },
        ],
    },

    {
        image: imageMock.product2_photo3,
        productName: 'Smartwatch Samsung Galaxy Watch 6',
        productCode: 'SM-GW6',
        slug: 'samsung-galaxy-watch-6',
        categorySlug: 'eletronicos',
        description:
            'Relógio inteligente com monitoramento de saúde, bateria de longa duração e GPS integrado.',
        powerDetail: 'Bateria',
        carouselImage: {
            principal: imageMock.product2_photo3,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product2_photo3,
                imageMock.product2_photo4,
                imageMock.product3_photo1,
            ],
        },
        details: [
            'Monitoramento cardíaco',
            'GPS integrado',
            'Resistência à água',
        ],
        mobileDetails: 'Cardíaco, GPS, Resistente à água',
        specifications: [
            {
                subtitle: 'Especificações',
                info: [
                    'Tela AMOLED 1.4"',
                    'Compatível com Android e iOS',
                    'Bluetooth 5.3',
                ],
            },
            {
                subtitle: 'Características técnicas',
                info: ['Peso: 32g', 'Bateria até 40h', 'Carregamento sem fio'],
            },
            {
                subtitle: 'Acompanha',
                info: ['Carregador magnético', 'Pulseira de silicone'],
            },
        ],
    },

    {
        image: imageMock.product2_photo4,
        productName: 'Cafeteira Nespresso Vertuo',
        productCode: 'NES-VERTUO',
        slug: 'cafeteira-nespresso-vertuo',
        categorySlug: 'eletrodomesticos',
        description:
            'Cafeteira Nespresso Vertuo com sistema de cápsulas e preparo rápido.',
        powerDetail: 'Elétrico',
        carouselImage: {
            principal: imageMock.product2_photo4,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product2_photo4,
                imageMock.product1_photo1,
                imageMock.product1_photo2,
            ],
        },
        details: ['Sistema de cápsulas', 'Preparo rápido', 'Design compacto'],
        mobileDetails: 'Cápsulas, Preparo rápido, Compacta',
        specifications: [
            {
                subtitle: 'Especificações',
                info: [
                    'Reservatório 1,2L',
                    'Pressão: 19 bar',
                    'Voltagem: 110V/220V',
                ],
            },
            {
                subtitle: 'Características técnicas',
                info: ['Peso: 4,5 kg', 'Dimensões: 37x23x32 cm', 'Cor: Preta'],
            },
            {
                subtitle: 'Acompanha',
                info: ['Kit de cápsulas variadas', 'Manual'],
            },
        ],
    },

    {
        image: imageMock.product3_photo1,
        productName: 'Drone DJI Mini 4 Pro',
        productCode: 'DJI-MINI4',
        slug: 'drone-dji-mini-4-pro',
        categorySlug: 'eletronicos',
        description:
            'Drone compacto com câmera 4K, estabilização e até 45 minutos de voo.',
        powerDetail: 'Bateria',
        carouselImage: {
            principal: imageMock.product3_photo1,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product3_photo1,
                imageMock.product1_photo3,
                imageMock.product1_photo4,
            ],
        },
        details: ['Câmera 4K', '45 min de voo', 'Estabilização avançada'],
        mobileDetails: 'Câmera 4K, 45 min voo, Estabilização',
        specifications: [
            {
                subtitle: 'Especificações',
                info: [
                    'Peso: 249g',
                    'Distância máxima: 12 km',
                    'Velocidade: até 60 km/h',
                ],
            },
            {
                subtitle: 'Características técnicas',
                info: [
                    'Sensor CMOS 1/1.3"',
                    'Controle via app',
                    'GPS integrado',
                ],
            },
            {
                subtitle: 'Acompanha',
                info: ['Controle remoto', 'Bateria extra', 'Carregador USB-C'],
            },
        ],
    },
    {
        image: imageMock.product1_photo1,
        productName: 'Smartphone Galaxy X200',
        productCode: 'SP-GX200',
        slug: 'smartphone-galaxy-x200',
        categorySlug: 'eletronicos',
        description: 'Smartphone moderno com tela AMOLED e câmera tripla.',
        powerDetail: 'Bateria 5000mAh',
        carouselImage: {
            principal: imageMock.product1_photo1,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product1_photo1,
                imageMock.product1_photo2,
                imageMock.product1_photo3,
            ],
        },
        details: ['Tela AMOLED 6.5"', 'Câmera tripla 64MP'],
        mobileDetails: 'Tela 6.5", Câmera 64MP',
        specifications: [
            {
                subtitle: 'Especificações',
                info: [
                    'Processador Octa-Core',
                    'Memória RAM: 6GB',
                    'Armazenamento: 128GB',
                ],
            },
            {
                subtitle: 'Características técnicas',
                info: ['Bateria 5000mAh', 'Dual Chip', 'Android 14'],
            },
            {
                subtitle: 'Acompanha',
                info: ['Carregador rápido', 'Fones de ouvido'],
            },
        ],
    },

    {
        image: imageMock.product1_photo4,
        productName: 'Violão Acústico Clássico',
        productCode: 'VLA-CLS',
        slug: 'violao-acustico-classico',
        categorySlug: 'instrumentos',
        description:
            'Violão clássico de 6 cordas em nylon com excelente ressonância.',
        powerDetail: 'Acústico',
        carouselImage: {
            principal: imageMock.product1_photo4,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product1_photo4,
                imageMock.product2_photo1,
                imageMock.product2_photo2,
            ],
        },
        details: ['Tampo em Spruce', 'Cordas de Nylon'],
        mobileDetails: 'Spruce, Cordas Nylon',
        specifications: [
            {
                subtitle: 'Especificações',
                info: ['Cor: Natural', 'Escala: Rosewood', '6 cordas'],
            },
            {
                subtitle: 'Características técnicas',
                info: ['Acústico', 'Modelo Clássico', 'Peso: 2,5kg'],
            },
            {
                subtitle: 'Acompanha',
                info: ['Capa acolchoada', 'Palhetas'],
            },
        ],
    },

    {
        image: imageMock.product2_photo3,
        productName: 'Notebook ProBook 15',
        productCode: 'NB-PB15',
        slug: 'notebook-probook-15',
        categorySlug: 'eletronicos',
        description: 'Notebook leve e potente, ideal para trabalho e estudos.',
        powerDetail: 'Bateria 4200mAh',
        carouselImage: {
            principal: imageMock.product2_photo3,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product2_photo3,
                imageMock.product2_photo4,
                imageMock.product3_photo1,
            ],
        },
        details: ['Tela 15.6" Full HD', 'SSD 512GB'],
        mobileDetails: '15.6" Full HD, SSD 512GB',
        specifications: [
            {
                subtitle: 'Especificações',
                info: ['Intel i7 11ª geração', 'RAM 16GB', 'SSD 512GB'],
            },
            {
                subtitle: 'Características técnicas',
                info: ['Windows 11', 'Peso: 1,9kg', 'Teclado retroiluminado'],
            },
            {
                subtitle: 'Acompanha',
                info: ['Carregador original', 'Manual do usuário'],
            },
        ],
    },

    {
        image: imageMock.product2_photo1,
        productName: 'Tênis Esportivo RunnerX',
        productCode: 'TNS-RX',
        slug: 'tenis-esportivo-runnerx',
        categorySlug: 'calcados',
        description: 'Tênis leve e respirável, ideal para corrida e academia.',
        powerDetail: 'Não se aplica',
        carouselImage: {
            principal: imageMock.product2_photo1,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product2_photo1,
                imageMock.product2_photo2,
                imageMock.product2_photo3,
            ],
        },
        details: ['Solado antiderrapante', 'Respirável'],
        mobileDetails: 'Solado antiderrapante, Respirável',
        specifications: [
            {
                subtitle: 'Especificações',
                info: ['Material: Mesh e Borracha', 'Cor: Preto e Vermelho'],
            },
            {
                subtitle: 'Características técnicas',
                info: ['Peso: 300g cada pé', 'Numeração: 37 a 44'],
            },
            {
                subtitle: 'Acompanha',
                info: ['Caixa original', 'Cardaço extra'],
            },
        ],
    },

    {
        image: imageMock.product2_photo2,
        productName: 'Relógio SmartTime X',
        productCode: 'RLX-STX',
        slug: 'relogio-smarttime-x',
        categorySlug: 'acessorios',
        description:
            'Relógio inteligente com monitoramento de saúde e esportes.',
        powerDetail: 'Bateria 300mAh',
        carouselImage: {
            principal: imageMock.product2_photo2,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product2_photo2,
                imageMock.product2_photo3,
                imageMock.product2_photo4,
            ],
        },
        details: ['Monitor cardíaco', 'GPS integrado'],
        mobileDetails: 'Monitor cardíaco, GPS integrado',
        specifications: [
            {
                subtitle: 'Especificações',
                info: ['Tela 1.4" AMOLED', 'Bluetooth 5.0', 'Resistência IP68'],
            },
            {
                subtitle: 'Características técnicas',
                info: ['Compatível com Android/iOS', 'Peso: 50g'],
            },
            {
                subtitle: 'Acompanha',
                info: ['Carregador magnético', 'Pulseira extra'],
            },
        ],
    },

    {
        image: imageMock.product2_photo4,
        productName: 'Fone Bluetooth AirBeats',
        productCode: 'FNE-AB',
        slug: 'fone-bluetooth-airbeats',
        categorySlug: 'eletronicos',
        description:
            'Fones sem fio com cancelamento de ruído e estojo carregador.',
        powerDetail: 'Bateria 24h',
        carouselImage: {
            principal: imageMock.product2_photo4,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product2_photo4,
                imageMock.product3_photo1,
                imageMock.product1_photo1,
            ],
        },
        details: ['Cancelamento de ruído', 'Estojo com carregamento rápido'],
        mobileDetails: 'Cancelamento de ruído, Estojo rápido',
        specifications: [
            {
                subtitle: 'Especificações',
                info: ['Bluetooth 5.2', 'Drivers 10mm', 'Autonomia 24h'],
            },
            {
                subtitle: 'Características técnicas',
                info: ['Compatível com Siri/Google Assist.', 'Peso: 200g'],
            },
            {
                subtitle: 'Acompanha',
                info: ['Estojo carregador', 'Cabos USB-C'],
            },
        ],
    },

    {
        image: imageMock.product3_photo1,
        productName: 'Câmera Digital ProShot',
        productCode: 'CAM-PS',
        slug: 'camera-digital-proshot',
        categorySlug: 'eletronicos',
        description: 'Câmera digital com lente intercambiável e 4K.',
        powerDetail: 'Bateria 3200mAh',
        carouselImage: {
            principal: imageMock.product3_photo1,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product3_photo1,
                imageMock.product1_photo2,
                imageMock.product1_photo3,
            ],
        },
        details: ['Sensor 24MP', 'Vídeo 4K UHD'],
        mobileDetails: 'Sensor 24MP, Vídeo 4K',
        specifications: [
            {
                subtitle: 'Especificações',
                info: [
                    'Sensor APS-C',
                    'Wi-Fi integrado',
                    'Estabilização óptica',
                ],
            },
            {
                subtitle: 'Características técnicas',
                info: ['Peso: 1kg', 'Tela giratória 3"'],
            },
            {
                subtitle: 'Acompanha',
                info: ['Carregador', 'Lente 18-55mm', 'Alça de transporte'],
            },
        ],
    },

    {
        image: imageMock.product1_photo2,
        productName: 'Jaqueta Corta Vento Storm',
        productCode: 'JKT-STORM',
        slug: 'jaqueta-corta-vento-storm',
        categorySlug: 'roupas',
        description:
            'Jaqueta leve à prova d’água, ideal para esportes e trilhas.',
        powerDetail: 'Não se aplica',
        carouselImage: {
            principal: imageMock.product1_photo2,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product1_photo2,
                imageMock.product1_photo3,
                imageMock.product1_photo4,
            ],
        },
        details: ['Resistente à água', 'Material leve'],
        mobileDetails: 'Resistente à água, Material leve',
        specifications: [
            {
                subtitle: 'Especificações',
                info: ['Tecido: Poliéster', 'Cor: Preto'],
            },
            {
                subtitle: 'Características técnicas',
                info: ['Peso: 600g', 'Tamanhos: P ao GG'],
            },
            {
                subtitle: 'Acompanha',
                info: ['Bolsa compacta de transporte'],
            },
        ],
    },

    {
        image: imageMock.product1_photo3,
        productName: 'Mochila Explorer 45L',
        productCode: 'MCH-EXP45',
        slug: 'mochila-explorer-45l',
        categorySlug: 'acessorios',
        description: 'Mochila resistente de 45L para viagens e aventuras.',
        powerDetail: 'Não se aplica',
        carouselImage: {
            principal: imageMock.product1_photo3,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product1_photo3,
                imageMock.product1_photo4,
                imageMock.product2_photo1,
            ],
        },
        details: ['45 Litros de capacidade', 'Costas acolchoadas'],
        mobileDetails: '45L, Costas acolchoadas',
        specifications: [
            {
                subtitle: 'Especificações',
                info: ['Material: Nylon balístico', 'Cor: Verde militar'],
            },
            {
                subtitle: 'Características técnicas',
                info: ['Peso: 1,5kg', 'Divisão para notebook'],
            },
            {
                subtitle: 'Acompanha',
                info: ['Capa de chuva integrada'],
            },
        ],
    },

    {
        image: imageMock.product1_photo4,
        productName: 'Bicicleta SpeedRider 700',
        productCode: 'BCL-SR700',
        slug: 'bicicleta-speedrider-700',
        categorySlug: 'esporte',
        description:
            'Bicicleta speed leve, ideal para treinos e longas distâncias.',
        powerDetail: 'Não se aplica',
        carouselImage: {
            principal: imageMock.product1_photo4,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product1_photo4,
                imageMock.product2_photo2,
                imageMock.product2_photo3,
            ],
        },
        details: ['Quadro em alumínio', 'Câmbio Shimano 21v'],
        mobileDetails: 'Quadro alumínio, Shimano 21v',
        specifications: [
            {
                subtitle: 'Especificações',
                info: ['Quadro: Alumínio 7005', 'Peso: 11kg', 'Rodado 700'],
            },
            {
                subtitle: 'Características técnicas',
                info: ['Freio a disco', 'Selim esportivo'],
            },
            {
                subtitle: 'Acompanha',
                info: ['Kit de ferramentas básicas'],
            },
        ],
    },
    {
        image: imageMock.product1_photo1,
        productName: 'Cafeteira Automática Espresso Pro',
        productCode: 'CAF-ESP-3030',
        slug: 'cafeteira-automatica-espresso-pro',
        categorySlug: 'eletrodomesticos',
        description:
            'Prepare cafés espressos e cappuccinos com apenas um toque.',
        powerDetail: '127V / 220V',
        carouselImage: {
            principal: imageMock.product1_photo1,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product1_photo1,
                imageMock.product1_photo2,
                imageMock.product1_photo3,
            ],
        },
        details: ['Pressão de 19 bar', 'Reservatório de 1,5L'],
        mobileDetails: 'Pressão 19 bar, 1,5L',
        specifications: [
            {
                subtitle: 'Especificações',
                info: ['Voltagem: 127/220V', 'Cor: Preta', 'Peso: 4,2kg'],
            },
            {
                subtitle: 'Características técnicas',
                info: [
                    'Pressão: 19 bar',
                    'Função cappuccino',
                    'Filtro removível',
                ],
            },
            {
                subtitle: 'Acompanha',
                info: ['Manual', 'Kit de limpeza'],
            },
        ],
    },
    {
        image: imageMock.product2_photo1,
        productName: 'Tênis Corrida UltraBoost',
        productCode: 'TEN-UB-5050',
        slug: 'tenis-corrida-ultraboost',
        categorySlug: 'calcados',
        description: 'Tênis leve e confortável para corrida e academia.',
        powerDetail: 'Não se aplica',
        carouselImage: {
            principal: imageMock.product2_photo1,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product2_photo1,
                imageMock.product2_photo2,
                imageMock.product2_photo3,
            ],
        },
        details: [
            'Amortecimento responsivo',
            'Solado em borracha antiderrapante',
        ],
        mobileDetails: 'Amortecimento, solado antiderrapante',
        specifications: [
            {
                subtitle: 'Especificações',
                info: [
                    'Tamanhos: 37 a 44',
                    'Peso: 320g',
                    'Material: Tecido mesh',
                ],
            },
            {
                subtitle: 'Características técnicas',
                info: ['Respirável', 'Leve', 'Alta durabilidade'],
            },
            {
                subtitle: 'Acompanha',
                info: ['Caixa original'],
            },
        ],
    },
    {
        image: imageMock.product3_photo1,
        productName: 'Smart TV 50” 4K UHD',
        productCode: 'TV-4K-5050',
        slug: 'smart-tv-50-4k-uhd',
        categorySlug: 'eletronicos',
        description:
            'Smart TV com resolução 4K e integração com assistentes virtuais.',
        powerDetail: '127V / 220V',
        carouselImage: {
            principal: imageMock.product3_photo1,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product3_photo1,
                imageMock.product2_photo1,
                imageMock.product1_photo2,
            ],
        },
        details: ['50 polegadas', 'Suporte HDR10', 'Wi-Fi integrado'],
        mobileDetails: '50”, HDR10, Wi-Fi',
        specifications: [
            {
                subtitle: 'Especificações',
                info: ['Resolução: 3840x2160', 'Conexões: HDMI, USB, Wi-Fi'],
            },
            {
                subtitle: 'Características técnicas',
                info: ['Processador Quad-Core', 'Controle por voz'],
            },
            {
                subtitle: 'Acompanha',
                info: ['Controle remoto', 'Manual'],
            },
        ],
    },
    {
        image: imageMock.product1_photo2,
        productName: 'Violão Clássico Nylon Estudante',
        productCode: 'VIL-NYL-6060',
        slug: 'violao-classico-nylon-estudante',
        categorySlug: 'instrumentos',
        description:
            'Violão de nylon com excelente custo-benefício para iniciantes.',
        powerDetail: 'Acústico',
        carouselImage: {
            principal: imageMock.product1_photo2,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product1_photo2,
                imageMock.product2_photo3,
                imageMock.product3_photo1,
            ],
        },
        details: ['Tampo em Spruce', 'Acabamento natural'],
        mobileDetails: 'Spruce, acabamento natural',
        specifications: [
            {
                subtitle: 'Especificações',
                info: ['Cordas: Nylon', 'Escala: 52mm', 'Tamanho: 39”'],
            },
            {
                subtitle: 'Características técnicas',
                info: ['Som suave', 'Indicado para estudo'],
            },
            {
                subtitle: 'Acompanha',
                info: ['Capa simples'],
            },
        ],
    },
    {
        image: imageMock.product2_photo2,
        productName: 'Notebook Gamer Ryzen 7',
        productCode: 'NTB-R7-7070',
        slug: 'notebook-gamer-ryzen7',
        categorySlug: 'informatica',
        description:
            'Notebook gamer com processador Ryzen 7 e placa GTX 1660Ti.',
        powerDetail: 'Bateria 8h',
        carouselImage: {
            principal: imageMock.product2_photo2,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product2_photo2,
                imageMock.product3_photo1,
                imageMock.product1_photo3,
            ],
        },
        details: ['16GB RAM', '512GB SSD'],
        mobileDetails: '16GB RAM, 512GB SSD',
        specifications: [
            {
                subtitle: 'Especificações',
                info: ['Tela 15.6” Full HD', 'Teclado retroiluminado'],
            },
            {
                subtitle: 'Características técnicas',
                info: ['Ryzen 7 4800H', 'Placa GTX 1660Ti'],
            },
            {
                subtitle: 'Acompanha',
                info: ['Carregador', 'Manual'],
            },
        ],
    },
    {
        image: imageMock.product3_photo1,
        productName: 'Bicicleta Mountain Bike Aro 29',
        productCode: 'BIC-MTB-8080',
        slug: 'bicicleta-mountain-bike-aro29',
        categorySlug: 'esporte',
        description: 'Bicicleta aro 29 ideal para trilhas e estradas de terra.',
        powerDetail: 'Não se aplica',
        carouselImage: {
            principal: imageMock.product3_photo1,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product3_photo1,
                imageMock.product1_photo1,
                imageMock.product2_photo3,
            ],
        },
        details: ['21 marchas', 'Freio a disco'],
        mobileDetails: '21 marchas, freio a disco',
        specifications: [
            {
                subtitle: 'Especificações',
                info: ['Aro 29', 'Quadro alumínio', 'Suspensão dianteira'],
            },
            {
                subtitle: 'Características técnicas',
                info: ['Peso 14kg', 'Câmbio Shimano'],
            },
            {
                subtitle: 'Acompanha',
                info: ['Suporte para garrafinha'],
            },
        ],
    },
    {
        image: imageMock.product1_photo3,
        productName: 'Geladeira Frost Free 400L',
        productCode: 'GEL-FF-9090',
        slug: 'geladeira-frost-free-400l',
        categorySlug: 'eletrodomesticos',
        description:
            'Geladeira frost free duplex com grande capacidade interna.',
        powerDetail: '127V / 220V',
        carouselImage: {
            principal: imageMock.product1_photo3,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product1_photo3,
                imageMock.product1_photo4,
                imageMock.product2_photo2,
            ],
        },
        details: ['Capacidade 400L', 'Frost free'],
        mobileDetails: '400L, Frost free',
        specifications: [
            {
                subtitle: 'Especificações',
                info: ['Capacidade 400L', 'Cor inox', 'Prateleiras ajustáveis'],
            },
            {
                subtitle: 'Características técnicas',
                info: ['Econômica', 'Classe A++'],
            },
            {
                subtitle: 'Acompanha',
                info: ['Manual', 'Prateleiras adicionais'],
            },
        ],
    },
    {
        image: imageMock.product2_photo3,
        productName: 'Drone Câmera 4K',
        productCode: 'DRN-4K-1010',
        slug: 'drone-camera-4k',
        categorySlug: 'eletronicos',
        description: 'Drone com câmera 4K e estabilização eletrônica.',
        powerDetail: 'Bateria 30min',
        carouselImage: {
            principal: imageMock.product2_photo3,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product2_photo3,
                imageMock.product2_photo4,
                imageMock.product1_photo1,
            ],
        },
        details: ['Câmera 4K', 'Alcance 2km'],
        mobileDetails: 'Câmera 4K, alcance 2km',
        specifications: [
            {
                subtitle: 'Especificações',
                info: ['Bateria 30min', 'GPS integrado'],
            },
            {
                subtitle: 'Características técnicas',
                info: ['Controle remoto incluso', 'Estabilização eletrônica'],
            },
            {
                subtitle: 'Acompanha',
                info: ['Carregador', 'Hélices extras'],
            },
        ],
    },
    {
        image: imageMock.product3_photo1,
        productName: 'Curso Online Fotografia Profissional',
        productCode: 'CRS-FOTO-1111',
        slug: 'curso-online-fotografia-profissional',
        categorySlug: 'infoprodutos',
        description:
            'Aprenda fotografia do básico ao avançado com certificado.',
        powerDetail: 'Digital',
        carouselImage: {
            principal: imageMock.product3_photo1,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product3_photo1,
                imageMock.product2_photo1,
                imageMock.product1_photo4,
            ],
        },
        details: ['30h de conteúdo', 'Certificado incluso'],
        mobileDetails: '30h, certificado incluso',
        specifications: [
            {
                subtitle: 'Especificações',
                info: ['100% online', 'Acesso vitalício'],
            },
            {
                subtitle: 'Características técnicas',
                info: ['Exercícios práticos', 'Suporte por fórum'],
            },
            {
                subtitle: 'Acompanha',
                info: ['Material em PDF'],
            },
        ],
    },
    {
        image: imageMock.product1_photo4,
        productName: 'Caixa de Som Bluetooth Portátil',
        productCode: 'SOM-BT-1212',
        slug: 'caixa-de-som-bluetooth-portatil',
        categorySlug: 'eletronicos',
        description:
            'Caixa de som portátil com bateria de 12h e resistência à água.',
        powerDetail: 'Bateria 12h',
        carouselImage: {
            principal: imageMock.product1_photo4,
            caretUp: icons.caretUp,
            caretDown: icons.caretDown,
            thumbnail: [
                imageMock.product1_photo4,
                imageMock.product2_photo2,
                imageMock.product3_photo1,
            ],
        },
        details: ['Bluetooth 5.0', 'Resistência IPX7'],
        mobileDetails: 'Bluetooth 5.0, IPX7',
        specifications: [
            {
                subtitle: 'Especificações',
                info: ['Potência 20W', 'Alcance 10m'],
            },
            {
                subtitle: 'Características técnicas',
                info: ['Compacta', 'Design moderno'],
            },
            {
                subtitle: 'Acompanha',
                info: ['Cabo USB', 'Manual'],
            },
        ],
    },
];
