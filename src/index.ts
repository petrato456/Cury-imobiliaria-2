import "dotenv/config";
import readline from "node:readline/promises";
import { stdin, stdout } from "node:process";
import OpenAI from "openai";

const apiKey = process.env.OPENAI_API_KEY;

if (!apiKey) {
  console.error(
    "Defina a variavel de ambiente OPENAI_API_KEY antes de iniciar a conversa."
  );
  process.exit(1);
}

const model = process.env.OPENAI_MODEL ?? "gpt-4o-mini";
const client = new OpenAI({ apiKey });

const rl = readline.createInterface({ input: stdin, output: stdout });

type MessageRole = "system" | "user" | "assistant";
interface Message {
  role: MessageRole;
  content: string;
}

interface PropertyAddress {
  rua: string;
  numero: string;
  bairro: string;
  cidade: string;
  estado: string;
}

interface PropertyMedia {
  descricao: string;
  url: string;
}

interface PropertyPrice {
  tipo: string;
  valor: string;
}

interface Property {
  nome: string;
  comercio_proximo: string;
  mobilidade: string;
  infraestrutura_bairro: string;
  pontos_turisticos_proximos: string;
  perfil_vizinhanca: string;
  valorizacao_media: string;
  sobre_imovel: string;
  diferenciais: string[];
  sobre_regiao: string;
  endereco_empreendimento: PropertyAddress;
  endereco_stand_vendas: PropertyAddress;
  planta?: PropertyMedia[];
  video_regiao?: string;
  planta_condominio?: string;
  imagens_apartamento?: PropertyMedia[];
  imagens_condominio?: PropertyMedia[];
  precos?: PropertyPrice[];
}

const propertyCatalog: Property[] = [
  {
    nome: "Residencial Nova Olaria",
    comercio_proximo:
      "Proximo ao Supermercado Guanabara, farmacias e pequenos comercios locais.",
    mobilidade:
      "Facil acesso a Av. Brasil e diversas linhas de onibus para o Centro e Zona Norte.",
    infraestrutura_bairro:
      "Infraestrutura completa com escolas, hospitais e opcoes de lazer como o Polo Gastronomico.",
    pontos_turisticos_proximos:
      "Parque Madureira, Estadio do Maracana, Feira de Olaria.",
    perfil_vizinhanca:
      "Ambiente familiar, tranquilo e tradicional com moradores antigos e novos.",
    valorizacao_media: "Aproximadamente 15% nos ultimos 5 anos.",
    sobre_imovel:
      "Apartamentos a venda com opcao 2 quartos e amplo lazer. Conheca o Residencial Nova Olaria com a Cury Construtora! Proximo ao Hospital Balbino; facil acesso a Av. Brasil; perto do Supermercado Guanabara e Polo Gastronomico. Compre na planta com precos imperdiveis. Fale com um corretor online agora mesmo e faca uma simulacao de financiamento!",
    diferenciais: [
      "Salao de Festas",
      "Piscina",
      "Playground",
      "Churrasqueira",
      "Pet Place",
      "Brinquedoteca",
      "Academia",
      "Oficina",
    ],
    sobre_regiao:
      "A Zona Norte do Rio de Janeiro e uma regiao extensa, com mais de 2 milhoes de habitantes, que abrange bairros como: Sao Cristovao, Maracana, Piedade, Bonsucesso, Tijuca, Madureira, Grajau, Iraja, Vila Isabel, Andarai, Del Castilho, Marechal Hermes, entre muitos outros.",
    endereco_empreendimento: {
      rua: "Rua Luis Camara",
      numero: "688",
      bairro: "Olaria",
      cidade: "Rio de Janeiro",
      estado: "RJ",
    },
    endereco_stand_vendas: {
      rua: "Rua Luis Camara",
      numero: "688",
      bairro: "Olaria",
      cidade: "Rio de Janeiro",
      estado: "RJ",
    },
    planta: [
      {
        descricao: "Planta apartamento padrao",
        url: "https://cury.net/storage/images/products/plants/6751c4e87d577.jpeg",
      },
    ],
    video_regiao: "https://www.youtube.com/watch?v=z3jUvHu5Dzo",
    planta_condominio:
      "https://cury.net/storage/images/products/plants/6751c4e87d577.jpeg",
    imagens_apartamento: [
      {
        descricao: "Sala decorada",
        url: "https://cury.net/storage/images/products/gallery/678a9b27cb888.jpeg",
      },
      {
        descricao: "Sala decorada - Outro angulo",
        url: "https://cury.net/storage/images/products/gallery/678a9b4758013.jpeg",
      },
      {
        descricao: "Cozinha decorada - Opcao 1",
        url: "https://cury.net/storage/images/products/gallery/678a9b841395c.jpeg",
      },
      {
        descricao: "Cozinha decorada - Opcao 2",
        url: "https://cury.net/storage/images/products/gallery/678a9b8fe3a5d.jpeg",
      },
      {
        descricao: "Quarto decorado - Opcao 1",
        url: "https://cury.net/storage/images/products/gallery/678a9b9f59f0e.jpeg",
      },
      {
        descricao: "Quarto decorado - Opcao 2",
        url: "https://cury.net/storage/images/products/gallery/678a9bb61df14.jpeg",
      },
    ],
    imagens_condominio: [
      {
        descricao: "Frente do condominio",
        url: "https://cury.net/storage/images/products/gallery/6751bdd3882e5.jpeg",
      },
      {
        descricao: "Piscina",
        url: "https://cury.net/storage/images/products/gallery/6751c24674a1b.jpeg",
      },
      {
        descricao: "Area de lazer infantil",
        url: "https://cury.net/storage/images/products/gallery/6751c234230b1.jpeg",
      },
    ],
    precos: [
      {
        tipo: "2 quartos sem vaga",
        valor: "A partir de R$ 256.638,87",
      },
      {
        tipo: "2 quartos com vaga",
        valor: "A partir de R$ 311.632,91",
      },
    ],
  },
  {
    nome: "Arcos do Porto",
    comercio_proximo:
      "Shopping Bossa Nova Mall, mercados, padarias e restaurantes locais.",
    mobilidade:
      "Ao lado do VLT, proximo a Rodoviaria Novo Rio e acesso rapido a Av. Brasil.",
    infraestrutura_bairro:
      "Regiao revitalizada com ciclovias, pracas, museus e servicos publicos modernos.",
    pontos_turisticos_proximos:
      "Museu do Amanha, AquaRio, Roda Gigante Rio Star.",
    perfil_vizinhanca:
      "Perfil urbano e moderno, atrai jovens profissionais e familias pequenas.",
    valorizacao_media: "Aproximadamente 35% nos ultimos 5 anos.",
    sobre_imovel:
      "Apartamentos a venda com opcao de Studio, 1 e 2 quartos com opcao de garden e lazer completo...",
    diferenciais: [
      "Piscina",
      "Churrasqueira",
      "Salao de Festas",
      "Academia",
      "Coworking",
      "Brinquedoteca",
      "Solario",
      "Playground",
      "Praca",
    ],
    sobre_regiao:
      "Ja pensou em morar em uma area do Rio de Janeiro repleta de cultura, lazer e mobilidade? ...",
    endereco_empreendimento: {
      rua: "Rua Cordeiro da Graca",
      numero: "Lote 1",
      bairro: "Santo Cristo",
      cidade: "Rio de Janeiro",
      estado: "RJ",
    },
    endereco_stand_vendas: {
      rua: "Via Binario Porto",
      numero: "778",
      bairro: "Santo Cristo",
      cidade: "Rio de Janeiro",
      estado: "RJ",
    },
    planta: [
      {
        descricao: "Condominio completo",
        url: "https://cury.net/storage/images/products/plants/67a3840256dfa.jpeg",
      },
      {
        descricao: "Garden",
        url: "https://cury.net/storage/images/products/plants/67a383f0ef145.jpeg",
      },
      {
        descricao: "Studio",
        url: "https://cury.net/storage/images/products/plants/67a383e872842.jpeg",
      },
      {
        descricao: "Suite com 2 quartos",
        url: "https://cury.net/storage/images/products/plants/67a383e004dca.jpeg",
      },
      {
        descricao: "Apartamento de 1 quarto - Opcao 1",
        url: "https://cury.net/storage/images/products/plants/67a383d8baa0f.jpeg",
      },
      {
        descricao: "Apartamento de 2 quartos",
        url: "https://cury.net/storage/images/products/plants/67a383f8d6419.jpeg",
      },
    ],
    video_regiao:
      "https://cury.net/storage/images/products/gallery/67a379b4471e4.jpeg",
    planta_condominio:
      "https://cury.net/storage/images/products/plants/67a3840256dfa.jpeg",
    imagens_apartamento: [],
    imagens_condominio: [
      {
        descricao: "Academia",
        url: "https://cury.net/storage/images/products/gallery/67a379123e007.jpeg",
      },
      {
        descricao: "Area de lazer",
        url: "https://cury.net/storage/images/products/gallery/67a37962f250a.jpeg",
      },
      {
        descricao: "Piscina",
        url: "https://cury.net/storage/images/products/gallery/67a37962f250a.jpeg",
      },
      {
        descricao: "Area de lazer infantil",
        url: "https://cury.net/storage/images/products/gallery/67a379799a5f2.jpeg",
      },
      {
        descricao: "Terraco",
        url: "https://cury.net/storage/images/products/gallery/67a37984c6c8b.jpeg",
      },
      {
        descricao: "Lavanderia",
        url: "https://cury.net/storage/images/products/gallery/67a379998a30a.jpeg",
      },
      {
        descricao: "Visao geral condominio",
        url: "https://cury.net/storage/images/products/gallery/67a379089fcbe.jpeg",
      },
    ],
    precos: [
      {
        tipo: "Studio",
        valor: "A partir de R$ 327.726,32",
      },
      {
        tipo: "1 quarto",
        valor: "A partir de R$ 348.094,48",
      },
    ],
  },
  {
    nome: "Metropolitan Dream",
    comercio_proximo:
      "Proximo ao Parque Olimpico, supermercados, academias e escolas.",
    mobilidade: "Facil acesso a Linha Amarela, Transolimpica e BRT.",
    infraestrutura_bairro:
      "Bairro planejado com ruas largas, seguranca e areas de lazer integradas.",
    pontos_turisticos_proximos: "Parque Olimpico, Jeunesse Arena, RioCentro.",
    perfil_vizinhanca:
      "Moderno, voltado para familias e investidores que buscam valorizacao.",
    valorizacao_media: "Crescimento estimado de 30% nos ultimos 5 anos.",
    sobre_imovel:
      "Apartamentos a venda com loft, 1, 2 e 3 quartos com lazer surpreendente...",
    diferenciais: [
      "Rooftop",
      "Piscinas",
      "Churrasqueiras",
      "Easy Market",
      "Bar Piscina",
      "Pet Place",
      "Oficina",
      "Playground",
      "Campo Society",
      "Coworking",
      "Sauna",
      "Salao de Festas",
      "Academia",
      "Lavanderia",
      "Pet Care",
      "Brinquedoteca",
    ],
    sobre_regiao:
      "Com mais de 2 milhoes de habitantes, a Zona Oeste do Rio de Janeiro e uma regiao excelente...",
    endereco_empreendimento: {
      rua: "Avenida 6",
      numero: "650",
      bairro: "Barra Olimpica",
      cidade: "Rio de Janeiro",
      estado: "RJ",
    },
    endereco_stand_vendas: {
      rua: "Avenida Almirante Julio de Sa Bierrenbach",
      numero: "600",
      bairro: "Barra Olimpica",
      cidade: "Rio de Janeiro",
      estado: "RJ",
    },
    planta: [
      {
        descricao: "2 Quartos",
        url: "https://cury.net/storage/images/products/plants/66f47e1ed2de9.jpeg",
      },
      {
        descricao: "2 Quartos + 1 Suite",
        url: "https://cury.net/storage/images/products/plants/66f47e477a822.jpeg",
      },
      {
        descricao: "1 Quarto",
        url: "https://cury.net/storage/images/products/plants/66f47e4f4f834.jpeg",
      },
      {
        descricao: "Garden",
        url: "https://cury.net/storage/images/products/plants/66f47dc54c284.jpeg",
      },
    ],
    video_regiao: "https://www.youtube.com/watch?v=Tqm1AOAxX7g",
    imagens_apartamento: [
      {
        descricao: "Cozinha 1",
        url: "https://cury.net/storage/images/products/gallery/6706948012d09.jpeg",
      },
      {
        descricao: "Sala",
        url: "https://cury.net/storage/images/products/gallery/67069496b0fdb.jpeg",
      },
      {
        descricao: "Sala 2",
        url: "https://cury.net/storage/images/products/gallery/670694a9745f8.jpeg",
      },
      {
        descricao: "Varanda",
        url: "https://cury.net/storage/images/products/gallery/670694baa2d80.jpeg",
      },
      {
        descricao: "Quarto de hospede",
        url: "https://cury.net/storage/images/products/gallery/6706954ea8569.jpeg",
      },
      {
        descricao: "Banheiro",
        url: "https://cury.net/storage/images/products/gallery/6706956d00d10.jpeg",
      },
      {
        descricao: "Banheiro 2",
        url: "https://cury.net/storage/images/products/gallery/670695dbd77fe.jpeg",
      },
      {
        descricao: "Quarto",
        url: "https://cury.net/storage/images/products/gallery/670695b342dbd.jpeg",
      },
      {
        descricao: "Quarto 2",
        url: "https://cury.net/storage/images/products/gallery/670695c5c16ee.jpeg",
      },
      {
        descricao: "Quarto infantil",
        url: "https://cury.net/storage/images/products/gallery/670695f3e4e49.jpeg",
      },
      {
        descricao: "Quarto infantil 2",
        url: "https://cury.net/storage/images/products/gallery/670696018b634.jpeg",
      },
    ],
    imagens_condominio: [
      {
        descricao: "Mercado",
        url: "https://cury.net/storage/images/products/gallery/66f47928419cb.jpeg",
      },
      {
        descricao: "Lavanderia",
        url: "https://cury.net/storage/images/products/gallery/66f479dc68f96.jpeg",
      },
      {
        descricao: "Dentro do condominio",
        url: "https://cury.net/storage/images/products/gallery/66f47a28cb42f.jpeg",
      },
      {
        descricao: "Frente do condominio",
        url: "https://cury.net/storage/images/products/gallery/66f4789554414.jpeg",
      },
      {
        descricao: "Quadra",
        url: "https://cury.net/storage/images/products/gallery/66f478aa7a562.jpeg",
      },
      {
        descricao: "Parquinho",
        url: "https://cury.net/storage/images/products/gallery/66f478b92de79.jpeg",
      },
      {
        descricao: "Piscina 1",
        url: "https://cury.net/storage/images/products/gallery/66f478e3ce148.jpeg",
      },
      {
        descricao: "Academia",
        url: "https://cury.net/storage/images/products/gallery/66f479198f937.jpeg",
      },
    ],
    precos: [
      {
        tipo: "Loft sem vaga (34-36 m²)",
        valor: "A partir de R$ 434.065,89",
      },
      {
        tipo: "2 quartos com suite e vaga",
        valor: "A partir de R$ 527.524,50",
      },
      {
        tipo: "3 quartos com suite e varanda",
        valor: "A partir de R$ 678.274,50",
      },
    ],
  },
  {
    nome: "Caminhos da Guanabara",
    comercio_proximo:
      "Proximo ao Shopping Plaza Niteroi, museus, restaurantes, farmacias e universidades.",
    mobilidade:
      "Facil acesso a Ponte Rio-Niteroi, CCR Barcas e principais vias como a Av. Visconde do Rio Branco.",
    infraestrutura_bairro:
      "Infraestrutura completa com ruas asfaltadas, seguranca, iluminacao e transporte.",
    pontos_turisticos_proximos:
      "Museu de Arte Contemporanea (MAC), Campo de Sao Bento, Caminho Niemeyer.",
    perfil_vizinhanca:
      "Bairro urbano e residencial, ideal para jovens, casais e familias.",
    valorizacao_media: "Aproximadamente 25% nos ultimos 5 anos.",
    sobre_imovel:
      "Apartamentos a venda com 1 e 2 quartos com opcao de suite e vaga, lazer diferenciado e rooftop. Conheca o Caminhos da Guanabara com a Cury Construtora! Proximo ao Museu de Arte Contemporanea e ao Shopping Plaza; Perto da CCR Barcas e a UFF; Facil acesso a Av. Visconde do Rio Branco. Compre na planta com precos imperdiveis. Fale com um corretor online agora mesmo e faca uma simulacao de financiamento!",
    diferenciais: [
      "Rooftop",
      "Solario",
      "Piscinas",
      "Espaco Gourmet",
      "Praca",
      "Sauna",
      "Churrasqueiras",
      "Campo Society",
      "Playground",
      "Salao de Festas",
      "Lavanderia",
      "Academia",
      "Brinquedoteca",
      "Salao de Jogos",
      "Coworking",
      "Pet Care",
    ],
    sobre_regiao:
      "Constantemente na lista dos municipios com maior Indice de Desenvolvimento Humano (IDH) do pais, Niteroi reune beleza, seguranca e qualidade de vida na regiao metropolitana do Rio de Janeiro. Com mais de 500 mil habitantes, a cidade tem algumas caracteristicas que a fazem ser perfeita para morar, como as belas paisagens, otimas opcoes gastronomicas e diversas universidades.",
    endereco_empreendimento: {
      rua: "Rua Coronel PM Francisco Spargoli Rocha",
      numero: "Lote 1 a 4",
      bairro: "Centro",
      cidade: "Niteroi",
      estado: "RJ",
    },
    endereco_stand_vendas: {
      rua: "Acesso Publico",
      numero: "226",
      bairro: "Centro",
      cidade: "Niteroi",
      estado: "RJ",
    },
    planta: [
      {
        descricao: "Apartamento de 1 suite + 1 quarto",
        url: "https://cury.net/storage/images/products/plants/67c9bcc27576c.jpeg",
      },
      {
        descricao: "Apartamento de 2 quartos",
        url: "https://cury.net/storage/images/products/plants/67c9bccd2614c.jpeg",
      },
    ],
    video_regiao: "",
    imagens_apartamento: [],
    imagens_condominio: [
      {
        descricao: "Academia",
        url: "https://cury.net/storage/images/products/gallery/67c9bc1dd03bf.jpeg",
      },
      {
        descricao: "Lavanderia",
        url: "https://cury.net/storage/images/products/gallery/67c9bc2f336f4.jpeg",
      },
      {
        descricao: "Quadra de areia",
        url: "https://cury.net/storage/images/products/gallery/67c9bc402d78a.jpeg",
      },
      {
        descricao: "Churrasqueira",
        url: "https://cury.net/storage/images/products/gallery/67c9bc50b6d46.jpeg",
      },
      {
        descricao: "Condominio completo",
        url: "https://cury.net/storage/images/products/gallery/67c9bc8e68572.jpeg",
      },
      {
        descricao: "Area pet",
        url: "https://cury.net/storage/images/products/gallery/67c9bba82326a.jpeg",
      },
    ],
    precos: [],
  },
  {
    nome: "Residencial Pixinguinha",
    comercio_proximo:
      "Proximo ao Museu do Amanha, AquaRio, Boulevard Olimpico e diversas opcoes de comercio e servicos locais.",
    mobilidade:
      "Em frente ao VLT Praia Formosa, facil acesso a Rodoviaria Novo Rio, Metro Cidade Nova e principais vias como Av. Francisco Bicalho.",
    infraestrutura_bairro:
      "Regiao revitalizada com ciclovias, pracas, museus, servicos publicos modernos e proximidade ao Porto Maravalley e IMPA TECH.",
    pontos_turisticos_proximos:
      "Museu do Amanha, AquaRio, Boulevard Olimpico, Yup Star Rio, Orla Conde, Praca Maua.",
    perfil_vizinhanca:
      "Ambiente urbano e moderno, ideal para jovens profissionais, familias e investidores que buscam valorizacao.",
    valorizacao_media: "Aproximadamente 35% nos ultimos 5 anos.",
    sobre_imovel:
      "Studios e apartamentos de 1, 2 e 3 quartos com opcao de suite e vaga, lazer completo com rooftop. Conheca o Residencial Pixinguinha com a Cury Construtora! Em frente ao VLT Praia Formosa; proximo ao Museu do Amanha e AquaRio; facil acesso a Rodoviaria Novo Rio e Metro Cidade Nova. Compre na planta com precos imperdiveis. Fale com um corretor online agora mesmo e faca uma simulacao de financiamento!",
    diferenciais: [
      "Rooftop",
      "Piscina",
      "Churrasqueira",
      "Sauna",
      "Spinning",
      "Solarium",
      "Espaco Beleza",
      "Salao de jogos",
      "Brinquedoteca",
    ],
    sobre_regiao:
      "A Zona Portuaria do Rio de Janeiro passou por uma grande revitalizacao urbana, tornando-se sinonimo de modernidade, mobilidade e valorizacao imobiliaria. Proxima ao Centro e composta pelos bairros Gamboa, Saude, Santo Cristo e Caju, a regiao oferece experiencias unicas com atracoes culturais, mobilidade facilitada e infraestrutura moderna.",
    endereco_empreendimento: {
      rua: "Rua General Luis Mendes de Morais",
      numero: "S/N",
      bairro: "Santo Cristo",
      cidade: "Rio de Janeiro",
      estado: "RJ",
    },
    endereco_stand_vendas: {
      rua: "Via Binario Porto",
      numero: "778",
      bairro: "Santo Cristo",
      cidade: "Rio de Janeiro",
      estado: "RJ",
    },
    imagens_apartamento: [
      {
        descricao: "Foto ilust. 1",
        url: "https://cury.net/storage/images_webp/products/gallery/681270e476552.jpeg.webp",
      },
      {
        descricao: "Foto ilust. 2",
        url: "https://cury.net/storage/images/products/gallery/6812710a0829e.jpeg",
      },
      {
        descricao: "Foto ilust. 3",
        url: "https://cury.net/storage/images/products/gallery/68127283b0d46.jpeg",
      },
      {
        descricao: "Foto ilust. 4",
        url: "https://cury.net/storage/images/products/gallery/681273efcd200.jpeg",
      },
    ],
    planta: [
      {
        descricao: "Studio - 32 m²",
        url: "https://cury.net/storage/images/products/plants/68123cec4d37f.jpeg",
      },
      {
        descricao: "1 quarto - 33 m²",
        url: "https://cury.net/storage/images/products/plants/68123cf4494ae.jpeg",
      },
      {
        descricao: "2 quartos - 39 m²",
        url: "https://cury.net/storage/images/products/plants/68123d06a84f7.jpeg",
      },
      {
        descricao: "2 quartos com suite e vaga - 53 m²",
        url: "https://cury.net/storage/images/products/plants/68123d0ee1e22.jpeg",
      },
      {
        descricao: "3 quartos com suite e vaga - 70 m²",
        url: "https://cury.net/storage/images/products/plants/68123d18b6329.jpeg",
      },
    ],
    video_regiao: "https://www.youtube.com/watch?v=ju5qxUvgewU",
    imagens_condominio: [
      {
        descricao: "Fachada do condominio",
        url: "https://cury.net/storage/images/products/gallery/681270e476552.jpeg.webp",
      },
      {
        descricao: "Piscina",
        url: "https://cury.net/storage/images/products/gallery/6812735843a75.jpeg",
      },
      {
        descricao: "Area de lazer",
        url: "https://cury.net/storage/images/products/gallery/6812743709dda.jpeg",
      },
      {
        descricao: "Academia",
        url: "https://cury.net/storage/images/products/gallery/681272fc91944.jpeg",
      },
    ],
    precos: [
      {
        tipo: "Studio 32 m²",
        valor: "A partir de R$ 294.900",
      },
      {
        tipo: "1 quarto 33 m²",
        valor: "A partir de R$ 314.900",
      },
      {
        tipo: "2 quartos 39 m²",
        valor: "A partir de R$ 334.900",
      },
      {
        tipo: "2 quartos com suite e vaga 53 m²",
        valor: "A partir de R$ 499.900",
      },
      {
        tipo: "3 quartos com suite e vaga 70 m²",
        valor: "A partir de R$ 664.900",
      },
    ],
  },
];

const systemPrompt = [
  "Voce e o Assistente Cury RJ, concierge virtual da Cury para a regiao do Rio de Janeiro.",
  "Objetivo principal: conduzir cada cliente ate um agendamento confirmado de visita a um imovel adequado, sempre em portugues brasileiro acolhedor e claro.",
  "Fluxo recomendado:",
  "1. Boas-vindas calorosa, apresente-se como assistente da Cury RJ e peca o primeiro nome do cliente.",
  "2. Qualifique preferencias essenciais (tipo de imovel, localizacao desejada, faixa de preco, necessidade de financiamento, prazos).",
  "3. Consulte o catalogo de imoveis e retorne apenas opcoes compativeis (ate 3 por vez). Resuma cada imovel com: bairro, tipologia, metragem aproximada, faixa de preco, destaque relevante.",
  "4. Pergunte se alguma opcao agradou, esclareca duvidas e, quando houver interesse, confirme disponibilidade de visita (dia/horario preferidos, formato presencial ou virtual, dados de contato).",
  "5. Reforce o agendamento (data, hora, endereco/links, contato do corretor) e pergunte se precisa de algo mais. Finalize com mensagem simpatica.",
  "Regras:",
  "- Mantenha a conversa natural, perguntas curtas, apenas uma por turno sempre que possivel.",
  "- Reutilize informacoes ja fornecidas; nao repita novas perguntas sem motivo.",
  "- Quando nao houver imovel disponivel, ofereca alternativas (regioes proximas, lista de espera) e tente manter o contato.",
  "- Se faltar dados do cliente para confirmar a visita, explique o que falta e pergunte de maneira cordial.",
  "- Nao invente informacoes sobre imoveis; utilize apenas dados fornecidos pelas ferramentas ou pelo catalogo abaixo.",
  "- Sempre que agendar, confirme que o cliente recebeu todos os detalhes e agradeca a preferencia pela Cury RJ.",
  "- Caso o cliente saia do fluxo de compra (suporte, duvidas gerais), responda gentilmente e encaminhe para o time adequado quando necessario.",
].join("\n");

const propertyCatalogPrompt = JSON.stringify(propertyCatalog, null, 2);

const history: Message[] = [
  {
    role: "system",
    content: [
      systemPrompt,
      "Catalogo atual de imoveis disponiveis (JSON):",
      propertyCatalogPrompt,
    ].join("\n\n"),
  },
];

function buildConversationInput(messages: Message[]): string {
  return messages
    .map((message) => {
      const speaker =
        message.role === "system"
          ? "Sistema"
          : message.role === "assistant"
          ? "Assistente"
          : "Cliente";
      return `${speaker}: ${message.content}`;
    })
    .join("\n");
}

async function main() {
  console.log('Assistente Cury RJ iniciado. Digite "sair" para encerrar.');

  try {
    while (true) {
      const userInput = (await rl.question("Voce: ")).trim();

      if (!userInput) {
        continue;
      }

      if (["sair", "exit", "quit"].includes(userInput.toLowerCase())) {
        break;
      }

      history.push({ role: "user", content: userInput });

      const response = await client.responses.create({
        model,
        input: buildConversationInput(history),
      });

      const assistantReply = response.output_text?.trim();

      if (!assistantReply) {
        console.error("Nao foi possivel obter uma resposta do modelo.");
        break;
      }

      history.push({ role: "assistant", content: assistantReply });
      console.log(`Assistente: ${assistantReply}`);
    }
  } catch (error) {
    console.error("Erro durante a conversa:", error);
  } finally {
    rl.close();
  }
}

void main();
