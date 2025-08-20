// Assets
import { icons } from '../assets';
import marteletes from './assets/marteletes.jpg';
import perfuracao_concreto from './assets/perfuracao-em-concreto.jpg';
import serras from './assets/serras.jpg';
import esmerilhadeiras from './assets/esmerilhadeiras.jpg';
import vibradores_concreto from './assets/vibradores-concreto.jpg';
import andaimes from './assets/andaimes.jpg';
import limpeza from './assets/maquinas-limpeza.jpg';
import inicio from './assets/inicio-obra.jpg';
import furadeiras from './assets/furadeiras.jpg';

export const categories = [
    {
        image: marteletes,
        title: 'Roupas',
        content: 'Moda e vestuário com estilo e qualidade',
        icon: icons.productsAndServicesCardButton,
        slug: 'roupas',
        description:
            'Explore nossa coleção de roupas com peças modernas e confortáveis para todos os estilos. Desde jaquetas oversized até camisetas básicas, oferecemos opções versáteis que combinam qualidade, durabilidade e design contemporâneo para o seu guarda-roupa.',
    },

    {
        image: perfuracao_concreto,
        title: 'Carros',
        content: 'Veículos com tradição e confiabilidade',
        icon: icons.productsAndServicesCardButton,
        slug: 'carros',
        description:
            'Encontre o carro ideal para suas necessidades, nossa seleção inclui veículos clássicos e confiáveis, desde modelos econômicos até opções mais robustas. Todos os carros passam por rigorosa avaliação para garantir qualidade e segurança.',
    },

    {
        image: serras,
        title: 'Infoprodutos',
        content: 'Conhecimento digital para seu desenvolvimento',
        icon: icons.productsAndServicesCardButton,
        slug: 'infoprodutos',
        description:
            'Acelere seu aprendizado com nossos cursos online especializados. Oferecemos conteúdo de alta qualidade em diversas áreas, com material didático completo, certificado de conclusão e suporte especializado para seu desenvolvimento profissional.',
    },

    {
        image: esmerilhadeiras,
        title: 'Eletrônicos',
        content: 'Tecnologia de ponta para o seu dia a dia',
        icon: icons.productsAndServicesCardButton,
        slug: 'eletronicos',
        description:
            'Descubra os mais modernos dispositivos eletrônicos. Desde smartphones e notebooks até fones de ouvido e acessórios tecnológicos. Produtos das melhores marcas com garantia e qualidade comprovada para facilitar sua vida digital.',
    },

    {
        image: inicio,
        title: 'Instrumentos',
        content: 'Instrumentos musicais para expressar sua arte',
        icon: icons.productsAndServicesCardButton,
        slug: 'instrumentos',
        description:
            'Libere sua criatividade musical com nossa seleção de instrumentos de qualidade. Desde guitarras até teclados, oferecemos opções para iniciantes e profissionais, garantindo o melhor som e durabilidade para sua jornada musical.',
    },

    {
        image: limpeza,
        title: 'Eletrodomésticos',
        content: 'Praticidade e eficiência para sua casa',
        icon: icons.productsAndServicesCardButton,
        slug: 'eletrodomesticos',
        description:
            'Modernize sua casa com eletrodomésticos inteligentes e eficientes. Nossa linha inclui geladeiras, micro-ondas, máquinas de lavar e outros aparelhos que combinam tecnologia avançada com economia de energia para o seu lar.',
    },

    {
        image: andaimes,
        title: 'Calçados',
        content: 'Conforto e estilo para seus pés',
        icon: icons.productsAndServicesCardButton,
        slug: 'calcados',
        description:
            'Caminhe com confiança usando nossos calçados de qualidade superior. Desde tênis esportivos até sapatos sociais, oferecemos opções confortáveis e duráveis que combinam perfeitamente com seu estilo pessoal.',
    },

    {
        image: vibradores_concreto,
        title: 'Acessórios',
        content: 'Detalhes que fazem toda a diferença',
        icon: icons.productsAndServicesCardButton,
        slug: 'acessorios',
        description:
            'Complete seu visual com nossos acessórios exclusivos. Relógios, bolsas, óculos e muito mais. Peças cuidadosamente selecionadas que agregam sofisticação e personalidade ao seu estilo único.',
    },

    {
        image: furadeiras,
        title: 'Esporte',
        content: 'Equipamentos para uma vida ativa e saudável',
        icon: icons.productsAndServicesCardButton,
        slug: 'esporte',
        description:
            'Alcance seus objetivos fitness com nossos equipamentos esportivos de alta qualidade. Desde bicicletas até acessórios para treino, oferecemos tudo que você precisa para manter um estilo de vida ativo e saudável.',
    },

    {
        image: marteletes,
        title: 'Informática',
        content: 'Soluções tecnológicas para produtividade',
        icon: icons.productsAndServicesCardButton,
        slug: 'informatica',
        description:
            'Potencialize sua produtividade com nossos produtos de informática. Monitores, teclados, mouses e periféricos de alta performance que transformam sua experiência de trabalho e entretenimento digital.',
    },
];
