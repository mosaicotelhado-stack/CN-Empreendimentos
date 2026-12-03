(function () {
  var TELEFONE_WHATSAPP = "5521983729981";

  var DADOS_SERVICOS = {
    premoldada: {
      titulo: "Construção / Casa Pré-Moldada",
      curto: "Estruturas pré-moldadas, montagem ágil e precisão técnica",
      subtitulo: "Engenharia Industrializada, Agilidade e Precisão Estrutural",
      resumo:
        "Estruturas pré-moldadas com controle dimensional de fábrica, montagem ágil e excelente relação custo-benefício para residências, anexos, galpões e ampliações.",
      topicos: [
        "Elementos estruturais moldados sob rigor técnico e cura monitorada",
        "Redução expressiva do prazo de obra no terreno",
        "Base limpa, planejamento previsível e possibilidade de expansão futura"
      ],
      fotos: [
        {
          src: "fotos/fotospremoldado-1.jpg",
          legenda: "Estrutura e montagem de casa pré-moldada",
          estetica: "Linhas retas, modulação limpa e visual contemporâneo.",
          funcionalidade: "Montagem rápida com encaixes precisos e vãos bem distribuídos.",
          custoBeneficio: "Menor tempo de execução e redução de desperdícios no canteiro."
        },
        {
          src: "fotos/fotospremoldado-2.jpg",
          legenda: "Fechamento lateral e alinhamento construtivo",
          estetica: "Superfícies uniformes prontas para pintura ou revestimento.",
          funcionalidade: "Vedação firme e boa estabilidade dimensional das paredes.",
          custoBeneficio: "Economia na mão de obra de regularização e acabamento."
        },
        {
          src: "fotos/fotospremoldado-3.jpg",
          legenda: "Cobertura e acabamento externo",
          estetica: "Acabamento externo harmonioso com caimento bem definido.",
          funcionalidade: "Proteção eficiente contra chuvas, insolação e umidade.",
          custoBeneficio: "Baixa manutenção preventiva ao longo dos anos."
        },
        {
          src: "fotos/fotospremoldado-4.jpg",
          legenda: "Detalhe construtivo da obra pré-moldada",
          estetica: "Acabamento técnico discreto e bem executado nas junções.",
          funcionalidade: "Facilita futuras ampliações e adaptações do imóvel.",
          custoBeneficio: "Previsibilidade orçamentária do início ao fechamento."
        },
        {
          src: "fotos/fotospremoldado-5.jpg",
          legenda: "Fachada frontal e integração com o terreno",
          estetica: "Presença marcante com proporções equilibradas para a fachada.",
          funcionalidade: "Acesso prático e boa circulação na área externa.",
          custoBeneficio: "Excelente valorização do imóvel por metro quadrado construído."
        },
        {
          src: "fotos/fotospremoldado-6.jpg",
          legenda: "Distribuição interna e pé-direito estruturado",
          estetica: "Ambientes amplos com sensação de amplitude e claridade.",
          funcionalidade: "Melhor ventilação cruzada e organização dos cômodos.",
          custoBeneficio: "Otimização do espaço útil sem inflar o custo estrutural."
        },
        {
          src: "fotos/fotospremoldado-7.jpg",
          legenda: "Varanda e transição para área de lazer",
          estetica: "Conexão visual agradável entre interior e quintal.",
          funcionalidade: "Área sombreada para descanso e convivência diária.",
          custoBeneficio: "Amplia a área utilizável com custo inferior ao da alvenaria tradicional."
        },
        {
          src: "fotos/fotospremoldado-8.jpg",
          legenda: "Reforço de pilares e alinhamento de vigas",
          estetica: "Geométrica limpa que valoriza a leitura estrutural.",
          funcionalidade: "Sustentação segura e distribuição equilibrada de cargas.",
          custoBeneficio: "Segurança estrutural duradoura com menor risco de patologias."
        }
      ]
    },
    pergolado: {
      titulo: "Pergolados",
      curto: "Madeira nobre ou alumínio/ACM para áreas externas",
      subtitulo: "Sombreamento, Conforto Térmico e Estética para Áreas Externas",
      resumo:
        "Projetos de pergolados em madeira nobre ou estrutura em alumínio/ACM, pensados para valorizar jardins, quintais, varandas e espaços de convivência.",
      topicos: [
        "Madeiras selecionadas ou estruturas metálicas/alumínio resistentes ao tempo",
        "Opções abertas, com cobertura translúcida, telha ou sombreamento",
        "Encaixes firmes e acabamento pensado para durabilidade externa"
      ],
      fotos: [
        {
          src: "fotos/fotospergolados-1.jpg",
          legenda: "Pergolado em área externa de lazer",
          estetica: "Acabamento acolhedor que destaca jardins e áreas de convivência.",
          funcionalidade: "Filtra o sol direto mantendo o espaço arejado.",
          custoBeneficio: "Valoriza o lazer externo com alta durabilidade."
        },
        {
          src: "fotos/fotospergolados-2.jpg",
          legenda: "Detalhe de vigamento e encaixe estrutural",
          estetica: "Ritmo visual uniforme entre vigas, caibros e apoios.",
          funcionalidade: "Fixação firme contra esforços e variações climáticas.",
          custoBeneficio: "Menos reparos e maior vida útil do conjunto."
        },
        {
          src: "fotos/fotospergolados-3.jpg",
          legenda: "Integração com jardim e varanda",
          estetica: "Transição suave entre a construção principal e o verde.",
          funcionalidade: "Cria zona de estar confortável em diferentes horários.",
          custoBeneficio: "Solução versátil para ampliar o uso da área externa."
        },
        {
          src: "fotos/fotospergolados-4.jpg",
          legenda: "Cobertura com proteção contra sol e chuva",
          estetica: "Visual limpo e bem acabado na vista superior e lateral.",
          funcionalidade: "Permite usar o espaço mesmo em dias chuvosos ou de sol forte.",
          custoBeneficio: "Protege móveis e pisos externos contra desgaste precoce."
        },
        {
          src: "fotos/fotospergolados-5.jpg",
          legenda: "Acabamento em madeira tratada ou estrutura metálica",
          estetica: "Textura e tonalidade escolhidas conforme o estilo da residência.",
          funcionalidade: "Resistência à maresia, umidade e exposição constante.",
          custoBeneficio: "Tratamento adequado reduz gastos com manutenção frequente."
        },
        {
          src: "fotos/fotospergolados-6.jpg",
          legenda: "Pergolado sobre área gourmet ou churrasqueira",
          estetica: "Clima convidativo para receber família e convidados.",
          funcionalidade: "Favorece a circulação de ar e o conforto térmico.",
          custoBeneficio: "Aumenta o apelo e o valor de uso da área gourmet."
        },
        {
          src: "fotos/fotospergolados-7.jpg",
          legenda: "Alinhamento de colunas e base de apoio",
          estetica: "Prumo e simetria que reforçam o capricho da execução.",
          funcionalidade: "Estabilidade segura com boa drenagem na base.",
          custoBeneficio: "Previne empenamentos e deslocamentos prematuros."
        },
        {
          src: "fotos/fotospergolados-8.jpg",
          legenda: "Composição completa de área externa sombreada",
          estetica: "Conjunto equilibrado que eleva o padrão estético do imóvel.",
          funcionalidade: "Espaço funcional para descanso, leitura ou refeições.",
          custoBeneficio: "Ótimo retorno visual e funcional para o investimento."
        }
      ]
    },
    deck: {
      titulo: "Decks",
      curto: "Decks para piscinas, varandas e áreas gourmet",
      subtitulo: "Superfícies Quentes, Elegantes e Funcionais para Áreas de Lazer",
      resumo:
        "Instalação de decks para áreas de piscina, varandas, churrasqueiras e jardins, com nivelamento adequado e acabamento protetor para uso externo.",
      topicos: [
        "Conforto ao caminhar e visual acolhedor em áreas abertas",
        "Atenção ao escoamento de água, ventilação e fixação",
        "Acabamento preparado para exposição ao sol e à umidade"
      ],
      fotos: [
        {
          src: "fotos/fotosdecks-1.jpg",
          legenda: "Deck instalado em área externa",
          estetica: "Réguas contínuas com aspecto natural e acabamento caprichado.",
          funcionalidade: "Superfície confortável ao pisar e bem nivelada.",
          custoBeneficio: "Transforma áreas abertas em espaços prontos para uso."
        },
        {
          src: "fotos/fotosdecks-2.jpg",
          legenda: "Alinhamento de réguas e acabamento de borda",
          estetica: "Juntas regulares e bordas bem arrematadas.",
          funcionalidade: "Favorece o escoamento de água e a ventilação sob o piso.",
          custoBeneficio: "Evita empoçamento e prolonga a vida útil das réguas."
        },
        {
          src: "fotos/fotosdecks-3.jpg",
          legenda: "Deck integrado a espaço de convivência",
          estetica: "Combina facilmente com jardins, pergolados e áreas de lazer.",
          funcionalidade: "Cria piso contínuo e agradável para circulação.",
          custoBeneficio: "Valorização estética imediata com manutenção simples."
        },
        {
          src: "fotos/fotosdecks-4.jpg",
          legenda: "Deck em área de piscina e solarium",
          estetica: "Visual quente que contrasta bem com a água e o paisagismo.",
          funcionalidade: "Conforto térmico superior ao de pisos que retêm muito calor.",
          custoBeneficio: "Mais conforto no dia a dia com ótimo acabamento externo."
        },
        {
          src: "fotos/fotosdecks-5.jpg",
          legenda: "Estrutura de apoio e nivelamento técnico",
          estetica: "Acabamento final plano sem degraus indesejados no percurso.",
          funcionalidade: "Base firme e caimento correto para escoamento pluvial.",
          custoBeneficio: "Reduz riscos de afundamento ou soltura das peças."
        },
        {
          src: "fotos/fotosdecks-6.jpg",
          legenda: "Acabamento protetor para sol e umidade",
          estetica: "Realça os veios e o tom da superfície com aspecto cuidado.",
          funcionalidade: "Maior resistência à ação do tempo e respingos constantes.",
          custoBeneficio: "Preserva a aparência por mais tempo entre reaplicações."
        },
        {
          src: "fotos/fotosdecks-7.jpg",
          legenda: "Deck em varanda ou espaço gourmet",
          estetica: "Sensação acolhedora ideal para encontros e momentos em família.",
          funcionalidade: "Acomoda mesas, bancos e circulação com segurança.",
          custoBeneficio: "Solução prática para renovar pisos externos antigos."
        },
        {
          src: "fotos/fotosdecks-8.jpg",
          legenda: "Arremate perimetral e degrau de acesso",
          estetica: "Encontros limpos nas extremidades e transições bem marcadas.",
          funcionalidade: "Mais segurança na passagem entre diferentes níveis.",
          custoBeneficio: "Acabamento completo que evita retrabalho posterior."
        }
      ]
    },
    escada: {
      titulo: "Escadas",
      curto: "Escadas retas, em L ou em U com acabamento sob medida",
      subtitulo: "Circulação Segura, Proporção Correta e Acabamento Sob Medida",
      resumo:
        "Execução e acabamento de escadas internas e externas — retas, em L ou em U — com foco em ergonomia, estabilidade estrutural e boa integração ao ambiente.",
      topicos: [
        "Cálculo de espelho e pisada para subir e descer com conforto",
        "Opções em concreto, estrutura mista e degraus com acabamento nobre",
        "Atenção a vãos, patamares, corrimão e guarda-corpo"
      ],
      fotos: [
        {
          src: "fotos/fotosescadas-1.jpg",
          legenda: "Alinhamento de degraus e estrutura",
          estetica: "Degraus uniformes com desenho limpo e bem proporcionado.",
          funcionalidade: "Altura e profundidade pensadas para passada segura e confortável.",
          custoBeneficio: "Execução precisa que evita correções caras após pronta."
        },
        {
          src: "fotos/fotosescadas-2.jpg",
          legenda: "Integração com piso e guarda-corpo",
          estetica: "Harmonia visual com o piso do ambiente e os elementos de proteção.",
          funcionalidade: "Circulação confiável entre pavimentos ou níveis do terreno.",
          custoBeneficio: "Conjunto durável e bem dimensionado para uso diário."
        },
        {
          src: "fotos/fotosescadas-3.jpg",
          legenda: "Execução e acabamento de escada",
          estetica: "Quinas e superfícies bem acabadas que valorizam o projeto.",
          funcionalidade: "Apoio firme dos pés e transição suave nos patamares.",
          custoBeneficio: "Alta durabilidade estrutural com excelente acabamento."
        },
        {
          src: "fotos/fotosescadas-4.jpg",
          legenda: "Escada em L ou em U com patamar intermediário",
          estetica: "Traçado funcional que se adapta bem à planta do imóvel.",
          funcionalidade: "Patamar facilita o giro e torna o trajeto mais descansado.",
          custoBeneficio: "Aproveita melhor o espaço disponível com segurança."
        },
        {
          src: "fotos/fotosescadas-5.jpg",
          legenda: "Degraus com acabamento em madeira ou revestimento nobre",
          estetica: "Toque elegante e aconchegante na circulação interna ou externa.",
          funcionalidade: "Superfície firme com boa aderência e fácil limpeza.",
          custoBeneficio: "Eleva o padrão visual sem exigir obra estrutural complexa."
        },
        {
          src: "fotos/fotosescadas-6.jpg",
          legenda: "Escada externa de acesso a terraço ou quintal",
          estetica: "Integração coerente com a fachada e áreas abertas.",
          funcionalidade: "Acesso prático e seguro entre áreas em diferentes cotas.",
          custoBeneficio: "Valoriza o aproveitamento de coberturas e quintais."
        },
        {
          src: "fotos/fotosescadas-7.jpg",
          legenda: "Acabamento lateral e encontro com parede",
          estetica: "Linhas contínuas e encontros bem definidos sem falhas.",
          funcionalidade: "Fixação estável e resistência ao uso contínuo.",
          custoBeneficio: "Menos desgaste nas bordas e maior longevidade."
        },
        {
          src: "fotos/fotosescadas-8.jpg",
          legenda: "Conjunto final de escada e circulação",
          estetica: "Presença arquitetônica equilibrada e acabamento esmerado.",
          funcionalidade: "Fluxo seguro, prático e bem resolvido no dia a dia.",
          custoBeneficio: "Investimento duradouro em segurança e estética."
        }
      ]
    },
    reforma: {
      titulo: "Reformas e Carpintaria",
      curto: "Telhados, calhas, áreas gourmet e carpintaria nobre",
      subtitulo: "Atualização de Ambientes, Coberturas, Telhados e Carpintaria Nobre",
      resumo:
        "Reformas residenciais e comerciais, revitalização de estruturas, telhados, calhas e trabalhos de carpintaria sob medida com execução caprichada.",
      topicos: [
        "Diagnóstico prático do que pode ser aproveitado, reforçado ou renovado",
        "Execução de telhados, calhas, áreas gourmet e estruturas em madeira",
        "Comunicação direta e acompanhamento do início à entrega"
      ],
      fotos: [
        {
          src: "fotos/fotosreforma-1.jpg",
          legenda: "Reforma e adequação de ambientes",
          estetica: "Renovação visual que moderniza e organiza o espaço.",
          funcionalidade: "Melhora o layout, a iluminação e o uso cotidiano.",
          custoBeneficio: "Renova o imóvel com foco no que realmente precisa mudar."
        },
        {
          src: "fotos/fotosreforma-2.jpg",
          legenda: "Serviço de carpintaria e estrutura",
          estetica: "Trabalhos em madeira com encaixes firmes e acabamento limpo.",
          funcionalidade: "Reforço e adaptação sob medida para cada ambiente.",
          custoBeneficio: "Durabilidade superior em peças feitas para o local."
        },
        {
          src: "fotos/fotosreforma 3.jpg",
          legenda: "Acabamento e entrega da obra",
          estetica: "Detalhes finais alinhados para entrega caprichada.",
          funcionalidade: "Ambientes prontos para uso imediato e sem pendências.",
          custoBeneficio: "Evita gastos extras com retoques após a conclusão."
        },
        {
          src: "fotos/fotosreforma-4.jpg",
          legenda: "Revisão e execução de telhado e cobertura",
          estetica: "Caimento e alinhamento que deixam a cobertura bem resolvida.",
          funcionalidade: "Proteção eficaz contra infiltrações e goteiras.",
          custoBeneficio: "Previne danos internos em forros, paredes e móveis."
        },
        {
          src: "fotos/fotosreforma-5.jpg",
          legenda: "Instalação e ajuste de calhas e escoamento",
          estetica: "Calhas discretas e bem alinhadas à borda do telhado.",
          funcionalidade: "Capta e direciona a água da chuva de forma controlada.",
          custoBeneficio: "Protege fachadas, muros e pisos contra umidade excessiva."
        },
        {
          src: "fotos/fotosreforma-6.jpg",
          legenda: "Reforma de área gourmet e espaço de convívio",
          estetica: "Ambiente convidativo e funcional para confraternizações.",
          funcionalidade: "Organiza bancadas, circulação e apoio de serviço.",
          custoBeneficio: "Aumenta o lazer e o valor percebido da residência."
        },
        {
          src: "fotos/fotosreforma-7.jpg",
          legenda: "Recuperação de estruturas e madeiramento",
          estetica: "Aspecto renovado mantendo as características do projeto.",
          funcionalidade: "Restabelece firmeza e segurança em partes desgastadas.",
          custoBeneficio: "Alternativa econômica frente à substituição completa."
        },
        {
          src: "fotos/fotosreforma-8.jpg",
          legenda: "Integração de carpintaria sob medida",
          estetica: "Peças planejadas que valorizam o acabamento do ambiente.",
          funcionalidade: "Aproveita milimetricamente vãos e espaços específicos.",
          custoBeneficio: "Solução durável e personalizada com excelente aproveitamento."
        }
      ]
    },
    piscinas: {
      titulo: "Piscinas e Áreas de Lazer",
      curto: "Construção, acabamento e integração com decks",
      subtitulo: "Construção, Revestimento e Integração de Áreas Externas",
      resumo:
        "Execução e acabamento de piscinas e espaços de lazer integrados a decks, pergolados e áreas gourmet.",
      topicos: [
        "Planejamento hidráulico, estrutural e de acabamento externo",
        "Integração harmoniosa com decks de madeira e pergolados",
        "Execução técnica focada em durabilidade e segurança"
      ],
      fotos: [
        {
          src: "fotos/fotospiscinas-1.jpg",
          legenda: "Projeto e execução de piscina",
          estetica: "Formato e bordas que valorizam o quintal ou área de lazer.",
          funcionalidade: "Dimensionamento adequado para lazer e circulação ao redor.",
          custoBeneficio: "Planejamento técnico que reduz imprevistos durante a obra."
        },
        {
          src: "fotos/fotospiscinas-2.jpg",
          legenda: "Acabamento e área molhada",
          estetica: "Superfícies bem acabadas e tonalidade que realça a água.",
          funcionalidade: "Facilita a limpeza e oferece segurança nas bordas.",
          custoBeneficio: "Revestimento e execução pensados para longa duração."
        },
        {
          src: "fotos/fotospiscinas-3.jpg",
          legenda: "Área de lazer integrada",
          estetica: "Conexão harmoniosa entre piscina, deck, pergolado e jardim.",
          funcionalidade: "Espaço completo para descanso, banho de sol e convívio.",
          custoBeneficio: "Valoriza fortemente o imóvel e o aproveitamento do terreno."
        },
        {
          src: "fotos/fotospiscinas-4.jpg",
          legenda: "Borda e transição para o piso externo",
          estetica: "Contorno limpo que define bem o perímetro da piscina.",
          funcionalidade: "Ajuda a conter respingos e manter a área externa segura.",
          custoBeneficio: "Acabamento durável com baixa necessidade de correções."
        },
        {
          src: "fotos/fotospiscinas-5.jpg",
          legenda: "Preparação hidráulica e pontos de apoio",
          estetica: "Instalações discretas e integradas ao projeto da área.",
          funcionalidade: "Circulação de água eficiente e manutenção facilitada.",
          custoBeneficio: "Evita intervenções destrutivas futuras por falhas de montagem."
        },
        {
          src: "fotos/fotospiscinas-6.jpg",
          legenda: "Espaço de descanso junto à piscina",
          estetica: "Composição relaxante com visual de resort residencial.",
          funcionalidade: "Combina áreas molhadas e secas com praticidade.",
          custoBeneficio: "Cria um ambiente de lazer completo sem sair de casa."
        },
        {
          src: "fotos/fotospiscinas-7.jpg",
          legenda: "Iluminação e ambientação da área de lazer",
          estetica: "Destaque visual agradável também no período noturno.",
          funcionalidade: "Melhora a visibilidade e a segurança ao redor da piscina.",
          custoBeneficio: "Amplia o uso do espaço com soluções de baixo consumo."
        },
        {
          src: "fotos/fotospiscinas-8.jpg",
          legenda: "Entrega final da área de lazer e piscina",
          estetica: "Acabamento uniforme e pronto para valorizar o imóvel.",
          funcionalidade: "Pronta para uso recreativo com fluxo organizado.",
          custoBeneficio: "Excelente relação entre investimento, lazer e valorização."
        }
      ]
    },
    decoracao: {
      titulo: "Decoração e Acabamentos",
      curto: "Painéis, brises e detalhes arquitetônicos sob medida",
      subtitulo: "Detalhes Arquitetônicos, Painéis e Revestimentos Sob Medida",
      resumo:
        "Soluções decorativas em madeira e acabamentos finos para valorizar ambientes internos e externos.",
      topicos: [
        "Painéis, brises e elementos decorativos sob medida",
        "Acabamento cuidadoso com foco estético e funcional",
        "Integração com iluminação e mobiliário do ambiente"
      ],
      fotos: [
        {
          src: "fotos/fotosdecoracao-1.jpg",
          legenda: "Detalhe de decoração e acabamento",
          estetica: "Acabamento refinado que traz identidade aos ambientes.",
          funcionalidade: "Valoriza paredes, vãos e superfícies sem pesar o espaço.",
          custoBeneficio: "Transforma o visual com intervenções pontuais bem feitas."
        },
        {
          src: "fotos/fotosdecoracao-2.jpg",
          legenda: "Composição arquitetônica sob medida",
          estetica: "Proporções equilibradas e detalhes executados com precisão.",
          funcionalidade: "Adapta-se exatamente às medidas do ambiente.",
          custoBeneficio: "Evita sobras e ajustes improvisados de peças prontas."
        },
        {
          src: "fotos/fotosdecoracao-3.jpg",
          legenda: "Acabamento interno e externo",
          estetica: "Continuidade estética que dá unidade ao projeto.",
          funcionalidade: "Superfícies bem tratadas e fáceis de conservar.",
          custoBeneficio: "Durabilidade que mantém o aspecto novo por mais tempo."
        },
        {
          src: "fotos/fotosdecoracao-4.jpg",
          legenda: "Painéis ripados ou elementos decorativos",
          estetica: "Textura marcante com jogo elegante de luz e sombra.",
          funcionalidade: "Ajuda a setorizar ambientes e disfarçar passagens ou áreas técnicas.",
          custoBeneficio: "Alto impacto visual com excelente aproveitamento de espaço."
        },
        {
          src: "fotos/fotosdecoracao-5.jpg",
          legenda: "Brises e detalhes para controle de incidência solar",
          estetica: "Desenho moderno que valoriza fachadas e varandas.",
          funcionalidade: "Reduz o excesso de sol direto e preserva a privacidade.",
          custoBeneficio: "Melhora o conforto interno com solução durável."
        },
        {
          src: "fotos/fotosdecoracao-6.jpg",
          legenda: "Revestimentos e arremates de alto padrão",
          estetica: "Encontros limpos e acabamento cuidadoso nos cantos.",
          funcionalidade: "Protege áreas de maior contato e facilita a higienização.",
          custoBeneficio: "Reduz manutenção e valoriza o acabamento geral."
        },
        {
          src: "fotos/fotosdecoracao-7.jpg",
          legenda: "Integração com iluminação decorativa",
          estetica: "Valoriza texturas e volumes com iluminação bem posicionada.",
          funcionalidade: "Cria cenas de luz adequadas para cada momento do dia.",
          custoBeneficio: "Destaca o ambiente sem necessidade de grandes reformas."
        },
        {
          src: "fotos/fotosdecoracao-8.jpg",
          legenda: "Detalhes finais de ambientação",
          estetica: "Acabamento harmônico que completa a estética do imóvel.",
          funcionalidade: "Ambientes mais acolhedores, organizados e funcionais.",
          custoBeneficio: "Ótimo retorno estético pelo capricho nos detalhes."
        }
      ]
    },
    rebaixamento: {
      titulo: "Rebaixamento e Forros",
      curto: "Forros em madeira, gesso e iluminação embutida",
      subtitulo: "Forros em Madeira, Gesso e Acabamentos de Teto",
      resumo:
        "Execução de rebaixamento de teto e forros com nivelamento preciso, isolamento e preparação para iluminação embutida.",
      topicos: [
        "Nivelamento técnico e estruturação firme",
        "Preparação para sancas, luminárias e acabamento limpo",
        "Soluções para salas, varandas, áreas gourmet e comércios"
      ],
      fotos: [
        {
          src: "fotos/fotosrebaixamento-1.jpg",
          legenda: "Rebaixamento e estrutura de teto",
          estetica: "Teto uniforme e bem nivelado que valoriza o ambiente.",
          funcionalidade: "Permite embutir luminárias e organizar instalações superiores.",
          custoBeneficio: "Acabamento limpo com estrutura bem dimensionada."
        },
        {
          src: "fotos/fotosrebaixamento-2.jpg",
          legenda: "Nivelamento e acabamento de forro",
          estetica: "Superfície lisa e alinhada sem ondulações aparentes.",
          funcionalidade: "Melhora o acabamento do teto e o conforto do espaço.",
          custoBeneficio: "Execução caprichada que evita retrabalho na pintura."
        },
        {
          src: "fotos/fotosrebaixamento-3.jpg",
          legenda: "Resultado final do rebaixamento",
          estetica: "Visual moderno e bem acabado em salas, varandas ou lojas.",
          funcionalidade: "Distribui melhor a iluminação e esconde fiações ou vigas.",
          custoBeneficio: "Transforma o ambiente com ótimo custo-benefício."
        },
        {
          src: "fotos/fotosrebaixamento-4.jpg",
          legenda: "Forro em madeira ou réguas decorativas",
          estetica: "Aconchego visual e elegância natural no teto.",
          funcionalidade: "Excelente opção para varandas, áreas gourmet e salas.",
          custoBeneficio: "Durabilidade e destaque estético de longa duração."
        },
        {
          src: "fotos/fotosrebaixamento-5.jpg",
          legenda: "Preparação para sancas e spots embutidos",
          estetica: "Recortes precisos para luz indireta e pontos de luz.",
          funcionalidade: "Iluminação direcionada ou difusa conforme a necessidade.",
          custoBeneficio: "Deixa o ambiente pronto para o projeto luminotécnico."
        },
        {
          src: "fotos/fotosrebaixamento-6.jpg",
          legenda: "Rebaixamento em áreas comerciais e escritórios",
          estetica: "Aspecto profissional e organizado para atendimento ou trabalho.",
          funcionalidade: "Facilita a passagem de cabeamento, som ou climatização.",
          custoBeneficio: "Solução prática que agiliza adequações comerciais."
        },
        {
          src: "fotos/fotosrebaixamento-7.jpg",
          legenda: "Encontro com paredes e cortineiros",
          estetica: "Cantos bem definidos e cortineiros discretos e alinhados.",
          funcionalidade: "Acomoda cortinas e acabamentos com limpeza visual.",
          custoBeneficio: "Detalhes que elevam o padrão sem encarecer muito o projeto."
        },
        {
          src: "fotos/fotosrebaixamento-8.jpg",
          legenda: "Conjunto final de teto e iluminação",
          estetica: "Acabamento homogêneo e agradável aos olhos.",
          funcionalidade: "Conforto visual e praticidade na manutenção pontual.",
          custoBeneficio: "Excelente equilíbrio entre estética, função e investimento."
        }
      ]
    },
    manutencao: {
      titulo: "Manutenção Predial e Residencial",
      curto: "Revisão de telhados, calhas e conservação preventiva",
      subtitulo: "Conservação Preventiva, Reparos Estruturais e Telhados",
      resumo:
        "Serviços de manutenção, revisão de telhados, calhas, madeiramento e reparos gerais para manter seu imóvel seguro e valorizado.",
      topicos: [
        "Vistoria técnica e correção de infiltrações, telhados e calhas",
        "Manutenção e revitalização de decks, pergolados e esquadrias",
        "Atendimento ágil e execução limpa"
      ],
      fotos: [
        {
          src: "fotos/fotosmanutencao-1.jpg",
          legenda: "Manutenção e revisão técnica",
          estetica: "Correções discretas que devolvem bom aspecto às áreas afetadas.",
          funcionalidade: "Identifica e resolve falhas antes que virem problemas maiores.",
          custoBeneficio: "Manutenção preventiva custa muito menos que grandes reformas."
        },
        {
          src: "fotos/fotosmanutencao-2.jpg",
          legenda: "Reparo e conservação estrutural",
          estetica: "Reforços e ajustes executados com alinhamento e capricho.",
          funcionalidade: "Garante firmeza, estabilidade e segurança no uso diário.",
          custoBeneficio: "Preserva a estrutura existente e evita trocas prematuras."
        },
        {
          src: "fotos/fotosmanutencao-3.jpg",
          legenda: "Acabamento e entrega da manutenção",
          estetica: "Área limpa e bem finalizada após os reparos.",
          funcionalidade: "Deixa o imóvel funcional e pronto para o dia a dia.",
          custoBeneficio: "Atendimento objetivo que protege o patrimônio."
        },
        {
          src: "fotos/fotosmanutencao-4.jpg",
          legenda: "Limpeza e revisão de calhas e rufos",
          estetica: "Calhas alinhadas e livres de acúmulos visíveis.",
          funcionalidade: "Garante o escoamento correto da água da chuva.",
          custoBeneficio: "Evita infiltrações e manchas caras nas paredes."
        },
        {
          src: "fotos/fotosmanutencao-5.jpg",
          legenda: "Revitalização de decks, pergolados e madeiras",
          estetica: "Recupera o tom e o acabamento das superfícies em madeira.",
          funcionalidade: "Protege contra sol, chuva e desgaste natural.",
          custoBeneficio: "Prolonga a vida útil das estruturas já instaladas."
        },
        {
          src: "fotos/fotosmanutencao-6.jpg",
          legenda: "Ajuste de portas, janelas e ferragens",
          estetica: "Esquadrias alinhadas com fechamento suave e preciso.",
          funcionalidade: "Melhora vedação, abertura e segurança das peças.",
          custoBeneficio: "Pequenos ajustes que evitam danos maiores nas esquadrias."
        },
        {
          src: "fotos/fotosmanutencao-7.jpg",
          legenda: "Correção de infiltrações e pontos críticos",
          estetica: "Superfícies recuperadas com acabamento uniforme.",
          funcionalidade: "Interrompe a umidade e protege os ambientes internos.",
          custoBeneficio: "Evita deterioração de pintura, gesso e revestimentos."
        },
        {
          src: "fotos/fotosmanutencao-8.jpg",
          legenda: "Conservação contínua de imóveis e condomínios",
          estetica: "Aspecto cuidado e organizado em áreas comuns ou privativas.",
          funcionalidade: "Rotina de cuidados que mantém tudo em bom funcionamento.",
          custoBeneficio: "Planejamento econômico para conservar o valor do imóvel."
        }
      ]
    }
  };

  function criarImagemComFallback(srcList, altText) {
    var img = document.createElement("img");
    img.alt = altText || "";
    var lista = (srcList || []).concat(["logo.jpg"]);
    var idx = 0;

    function tentar() {
      if (idx >= lista.length) return;
      var atual = lista[idx++];
      img.src = encodeURI(atual);
    }

    img.addEventListener("error", tentar);
    tentar();
    return img;
  }

  function gerarVariantesNome(caminho) {
    var base = caminho.replace(/\.jpg$/i, "");
    var variantes = [caminho];
    if (base.indexOf(" ") !== -1) {
      variantes.push(base.replace(/ /g, "-") + ".jpg");
    } else if (base.indexOf("-") !== -1) {
      variantes.push(base.replace(/-/g, " ") + ".jpg");
    }
    return variantes;
  }

  function obterParametroServico() {
    var params = new URLSearchParams(window.location.search);
    var servico = (params.get("servico") || "").toLowerCase().trim();
    if (DADOS_SERVICOS[servico]) {
      return servico;
    }
    return "premoldada";
  }

  function renderizarMenuLateral() {
    var containerMenu = document.getElementById("menu-servicos-lateral");
    if (!containerMenu) return;

    var chaveAtiva = window.location.pathname.toLowerCase().indexOf("servico.html") !== -1
      ? obterParametroServico()
      : "";

    containerMenu.innerHTML = "";
    Object.keys(DADOS_SERVICOS).forEach(function (chave) {
      var item = DADOS_SERVICOS[chave];
      var link = document.createElement("a");
      link.className = "botao-servico" + (chave === chaveAtiva ? " ativo" : "");
      link.href = "servico.html?servico=" + encodeURIComponent(chave);

      var tituloSpan = document.createElement("span");
      tituloSpan.textContent = item.titulo;

      var subSpan = document.createElement("span");
      subSpan.className = "botao-servico-sub";
      subSpan.textContent = item.curto;

      link.appendChild(tituloSpan);
      link.appendChild(subSpan);
      containerMenu.appendChild(link);
    });
  }

  function renderizarSegundoCabecalho() {
    var alvo = document.getElementById("segundo-cabecalho-vitrine");
    if (!alvo) return;

    var secao = document.createElement("section");
    secao.className = "segundo-cabecalho";
    secao.setAttribute("aria-label", "Galeria dinâmica de serviços");

    var topo = document.createElement("div");
    topo.className = "vitrine-topo";
    topo.innerHTML =
      '<span class="vitrine-titulo">Nossos Serviços em Destaque</span>' +
      '<div class="vitrine-controles">' +
      '<button type="button" class="btn-carrossel" id="vitrine-anterior" aria-label="Serviço anterior">&#8249;</button>' +
      '<button type="button" class="btn-carrossel" id="vitrine-proximo" aria-label="Próximo serviço">&#8250;</button>' +
      "</div>";

    var trilho = document.createElement("div");
    trilho.className = "vitrine-trilho";
    trilho.id = "vitrine-cards-container";

    var chaves = Object.keys(DADOS_SERVICOS);
    var indiceInicial = 0;

    function desenharCards() {
      trilho.innerHTML = "";
      for (var i = 0; i < chaves.length; i++) {
        var idx = (indiceInicial + i) % chaves.length;
        var chave = chaves[idx];
        var item = DADOS_SERVICOS[chave];
        var fotoPrincipal = item.fotos && item.fotos.length > 0 ? item.fotos[0].src : "logo.jpg";

        var card = document.createElement("a");
        card.className = "card-vitrine";
        card.href = "servico.html?servico=" + encodeURIComponent(chave);

        var imgCard = criarImagemComFallback(gerarVariantesNome(fotoPrincipal), item.titulo);

        var legendaCard = document.createElement("div");
        legendaCard.className = "card-vitrine-legenda";
        legendaCard.textContent = item.titulo;

        card.appendChild(imgCard);
        card.appendChild(legendaCard);
        trilho.appendChild(card);
      }
    }

    secao.appendChild(topo);
    secao.appendChild(trilho);
    alvo.innerHTML = "";
    alvo.appendChild(secao);

    desenharCards();

    var btnAnt = document.getElementById("vitrine-anterior");
    var btnProx = document.getElementById("vitrine-proximo");

    if (btnAnt) {
      btnAnt.addEventListener("click", function () {
        indiceInicial = (indiceInicial - 1 + chaves.length) % chaves.length;
        desenharCards();
      });
    }

    if (btnProx) {
      btnProx.addEventListener("click", function () {
        indiceInicial = (indiceInicial + 1) % chaves.length;
        desenharCards();
      });
    }
  }

  function renderizarPaginaServico() {
    var containerServico = document.getElementById("conteudo-servico");
    if (!containerServico) return;

    var chaveAtual = obterParametroServico();
    var servico = DADOS_SERVICOS[chaveAtual] || DADOS_SERVICOS.premoldada;

    containerServico.innerHTML = "";

    var caixa = document.createElement("div");
    caixa.className = "caixa";

    var h1 = document.createElement("h1");
    h1.textContent = servico.titulo;

    var sub = document.createElement("p");
    sub.className = "servico-subtitulo";
    sub.textContent = servico.subtitulo;

    var hr = document.createElement("hr");
    hr.className = "divisor-amarelo";

    var resumo = document.createElement("p");
    resumo.className = "servico-resumo";
    resumo.textContent = servico.resumo;

    var ul = document.createElement("ul");
    ul.className = "servico-topicos";
    servico.topicos.forEach(function (topico) {
      var li = document.createElement("li");
      li.textContent = topico;
      ul.appendChild(li);
    });

    var galeria = document.createElement("div");
    galeria.className = "galeria-servico";

    servico.fotos.forEach(function (foto) {
      var figure = document.createElement("figure");
      figure.className = "item-galeria";

      var imgFoto = criarImagemComFallback(gerarVariantesNome(foto.src), foto.legenda);
      imgFoto.dataset.estetica = foto.estetica || "";
      imgFoto.dataset.funcionalidade = foto.funcionalidade || "";
      imgFoto.dataset.custoBeneficio = foto.custoBeneficio || "";

      var figcap = document.createElement("figcaption");
      figcap.textContent = foto.legenda;

      var detalhes = document.createElement("div");
      detalhes.className = "galeria-detalhes";

      if (foto.estetica) {
        var pEst = document.createElement("p");
        pEst.innerHTML = "<strong>Estética:</strong> " + foto.estetica;
        detalhes.appendChild(pEst);
      }

      if (foto.funcionalidade) {
        var pFunc = document.createElement("p");
        pFunc.innerHTML = "<strong>Funcionalidade:</strong> " + foto.funcionalidade;
        detalhes.appendChild(pFunc);
      }

      if (foto.custoBeneficio) {
        var pCusto = document.createElement("p");
        pCusto.innerHTML = "<strong>Custo-benefício:</strong> " + foto.custoBeneficio;
        detalhes.appendChild(pCusto);
      }

      figure.appendChild(imgFoto);
      figure.appendChild(figcap);
      figure.appendChild(detalhes);
      galeria.appendChild(figure);
    });

    var rodape = document.createElement("div");
    rodape.className = "banner-rodape";
    rodape.style.marginTop = "18px";

    var linkOrc = document.createElement("a");
    linkOrc.className = "banner-cta";
    linkOrc.href = "orcamento.html";
    linkOrc.textContent = "Ir para Orçamento (Faça Você Mesmo)";

    var linkVoltar = document.createElement("a");
    linkVoltar.className = "banner-cta";
    linkVoltar.href = "index.html";
    linkVoltar.textContent = "Voltar ao Início";

    rodape.appendChild(linkOrc);
    rodape.appendChild(linkVoltar);

    caixa.appendChild(h1);
    caixa.appendChild(sub);
    caixa.appendChild(hr);
    caixa.appendChild(resumo);
    caixa.appendChild(ul);
    caixa.appendChild(galeria);
    caixa.appendChild(rodape);

    containerServico.appendChild(caixa);
  }

  function configurarLightbox() {
    var modal = document.getElementById("lightbox-modal");
    var imgEl = document.getElementById("lightbox-img");
    var tituloEl = document.getElementById("lightbox-titulo");
    var descEl = document.getElementById("lightbox-descricao");
    if (!modal || !imgEl || !tituloEl || !descEl) return;

    document.addEventListener("click", function (ev) {
      var fig = ev.target.closest(".item-galeria");
      if (fig) {
        var img = fig.querySelector("img");
        var cap = fig.querySelector("figcaption");
        if (img) {
          imgEl.src = img.src;
          imgEl.alt = img.alt || "";
          tituloEl.textContent = (cap && cap.textContent) || img.alt || "Imagem do serviço";

          var partes = [];
          if (img.dataset.estetica) partes.push("Estética: " + img.dataset.estetica);
          if (img.dataset.funcionalidade) partes.push("Funcionalidade: " + img.dataset.funcionalidade);
          if (img.dataset.custoBeneficio) partes.push("Custo-benefício: " + img.dataset.custoBeneficio);

          descEl.textContent = partes.length > 0
            ? partes.join(" | ")
            : "CN Empreendimentos — Visualização ampliada";

          modal.classList.add("aberto");
          modal.setAttribute("aria-hidden", "false");
        }
        return;
      }

      if (ev.target === modal) {
        modal.classList.remove("aberto");
        modal.setAttribute("aria-hidden", "true");
      }
    });
  }

  function configurarBotaoWhatsAppFlutuante() {
    var btnZap = document.getElementById("btn-whatsapp-flutuante");
    if (!btnZap) return;

    btnZap.addEventListener("click", function () {
      var msg = encodeURIComponent("Olá! Vim pelo site da CN Empreendimentos e gostaria de solicitar um orçamento.");
      window.open("https://wa.me/" + TELEFONE_WHATSAPP + "?text=" + msg, "_blank", "noopener,noreferrer");
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderizarSegundoCabecalho();
    renderizarMenuLateral();
    renderizarPaginaServico();
    configurarLightbox();
    configurarBotaoWhatsAppFlutuante();
  });
})();