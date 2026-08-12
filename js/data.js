const carData = [
    {
        id: 1,
        nome: "Tesla Model S",
        imagem: "img/Tesla Model S.webp",
        descricaoCurta: "Sedã elétrico de luxo com alta performance.",
        descricaoLonga: "O Tesla Model S é um sedã elétrico de luxo que redefine a categoria com aceleração impressionante, longo alcance e tecnologia de ponta, incluindo o sistema Autopilot.",
        categoria: "Elétrico",
        nota: 9.5
    },
    {
        id: 2,
        nome: "Porsche 911 Carrera",
        imagem: "img/Porsche 911 Carrera.jpg",
        descricaoCurta: "O icônico carro esportivo alemão.",
        descricaoLonga: "O Porsche 911 Carrera é a referência em carros esportivos, combinando design clássico com engenharia moderna para uma experiência de direção inigualável.",
        categoria: "Esportivo",
        nota: 9.8
    },
    {
        id: 3,
        nome: "Toyota Corolla",
        imagem: "img/Toyota Corolla.jpg",
        descricaoCurta: "O sedã mais vendido do mundo, conhecido pela confiabilidade.",
        descricaoLonga: "O Toyota Corolla é sinônimo de durabilidade e eficiência, oferecendo um interior confortável e tecnologias de segurança avançadas para o dia a dia.",
        categoria: "Sedã",
        nota: 8.7
    },
    {
        id: 4,
        nome: "Ford F-150 Raptor",
        imagem: "img/Ford F-150 Raptor.jpg",
        descricaoCurta: "Picape de alta performance para qualquer terreno.",
        descricaoLonga: "A Ford F-150 Raptor é construída para dominar o off-road, com suspensão reforçada e um motor potente que encara qualquer desafio com facilidade.",
        categoria: "Picape",
        nota: 9.2
    },
    {
        id: 5,
        nome: "Ferrari SF90 Stradale",
        imagem: "img/Ferrari SF90 Stradale.jpg",
        descricaoCurta: "Supercarro híbrido plug-in da marca italiana.",
        descricaoLonga: "A SF90 Stradale representa o ápice da performance da Ferrari, combinando um motor V8 turbo com três motores elétricos para atingir 1000cv.",
        categoria: "Superesportivo",
        nota: 9.9
    },
    {
        id: 6,
        nome: "Jeep Wrangler",
        imagem: "img/Jeep Wrangler.webp",
        descricaoCurta: "O 4x4 definitivo para aventuras ao ar livre.",
        descricaoLonga: "Com seu design icônico e capacidades off-road lendárias, o Jeep Wrangler é o veículo perfeito para quem busca liberdade e aventura em qualquer trilha.",
        categoria: "SUV / Off-road",
        nota: 8.9
    },
    {
        id: 7,
        nome: "Honda Civic Type R",
        imagem: "img/Honda Civic Type R.jpg",
        descricaoCurta: "Hot hatch com DNA de pista para as ruas.",
        descricaoLonga: "O Civic Type R oferece uma experiência de direção visceral, com aerodinâmica agressiva e um motor turbo que o torna um dos tração dianteira mais rápidos.",
        categoria: "Esportivo / Hatch",
        nota: 9.3
    },
    {
        id: 8,
        nome: "BMW X5",
        imagem: "img/BMW X5.webp",
        descricaoCurta: "SUV de luxo que equilibra conforto e dinâmica.",
        descricaoLonga: "O BMW X5 combina a versatilidade de um SUV com o prazer de dirigir típico da marca, oferecendo um interior luxuoso e motores potentes.",
        categoria: "SUV",
        nota: 9.0
    },
    {
        id: 9,
        nome: "Volkswagen Golf GTI",
        imagem: "img/Volkswagen Golf GTI.jpg",
        descricaoCurta: "O clássico 'pocket rocket' alemão.",
        descricaoLonga: "O Golf GTI é o equilíbrio perfeito entre praticidade e diversão, sendo um carro ideal para o uso diário que não abre mão da esportividade.",
        categoria: "Hatch / Esportivo",
        nota: 8.8
    },
    {
        id: 10,
        nome: "Range Rover Vogue",
        imagem: "img/Range Rover Vogue.webp",
        descricaoCurta: "O ápice do luxo e capacidade em um SUV.",
        descricaoLonga: "O Range Rover Vogue oferece um refinamento sem igual, com materiais de altíssima qualidade e tecnologia que permite atravessar rios e subir montanhas.",
        categoria: "SUV de Luxo",
        nota: 9.4
    },
    {
        id: 11,
        nome: "Chevrolet Corvette C8",
        imagem: "img/Chevrolet Corvette C8.jpg",
        descricaoCurta: "O primeiro Corvette de motor central da história.",
        descricaoLonga: "Com motor central-traseiro, o Corvette C8 mudou as regras do jogo, oferecendo performance de supercarro exótico por uma fração do preço.",
        categoria: "Esportivo",
        nota: 9.6
    },
    {
        id: 12,
        nome: "Mercedes-Benz G63 AMG",
        imagem: "img/Mercedes-Benz G63 AMG.webp",
        descricaoCurta: "Puro luxo e potência bruta em formato quadrado.",
        descricaoLonga: "O Classe G da Mercedes-AMG é um ícone de status e poder, combinando um design atemporal com um motor V8 biturbo e luxo extremo no interior.",
        categoria: "SUV / Off-road",
        nota: 9.7
    }
];

// Exportando para uso global (como solicitado JS puro)
window.carData = carData;
