/* CATÁLOGO DO PROJETO LONJÍ
   Cada órgão é uma linha:  Nome|idDoYouTube|top,left|idDaVersao2
   - top,left: posição do ponto em % (deixe vazio para aparecer só na lista)
   - imagem do órgão: assets/orgaos/<nome-sem-acentos-com-hifens>.png
   As coordenadas atuais são APROXIMADAS: ajuste com o Modo Editor (Shift+E). */

const QUEM_SOMOS = "p1bIgXi-B2k";

const slug = t => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
  .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function sistema(id, nome, icone, cor, intro, linhas) {
  const orgaos = linhas.trim().split("\n").map(linha => {
    const [n, video, pos, v2] = linha.trim().split("|");
    return {
      id: slug(n), nome: n, videos: v2 ? [video, v2] : [video],
      hotspot: pos ? { top: +pos.split(",")[0], left: +pos.split(",")[1] } : null,
      imagem: `assets/orgaos/${slug(n)}.png`
    };
  });
  return { id, nome, icone, cor, intro, orgaos, imagem: `assets/sistemas/${id}.png` };
}

const SISTEMAS = [
sistema("respiratorio", "Sistema Respiratório", "🫁", "#0c7c86", ["zrQtkXaUkxM"], `
Alvéolos|1WYPlKqiM_o|61,34
Bronquíolos|aRtEncaRhDc|55,63
Brônquios|fG_D4ehTYdI|52,46
Diafragma|oCD6notcKAc|67,50
Laringe|xNS5ok2EphQ|34,50
Nariz|i8aGIwnyeic|22,43
Pleura|1TeK1_MKuOM|55,70
Pulmão|cCLkfcqarQw|46,39`),

sistema("cardiovascular", "Sistema Cardiovascular", "🫀", "#c92a3f", ["r79Wpn1TrL0"], `
Aorta|w65_Vr2Dm-k|37,53
Artéria|yhGzNtYctJQ|62,40
Artéria coronária|H5RSgekerZQ|26.5,55
Artéria tronco pulmonar|bVnOls5OjI0|23,48|NOLtyIKTF2w
Arteríola|1j1HriiZI-E
Cordas tendíneas|o2WudbnfEWg
Cúspide|4V1ILCw4_SU
Endocárdio|h05m-9xBzZg
Epicárdio|3QkmNOaw8CA
Glóbulos brancos|4uf0KDGriOE||q1RepBA94xg
Glóbulos vermelhos|KLaVZ1D3GzA
Miocárdio|2uvb0cmUPvI|29.5,50|6UKNnwJUKSc
Pericárdio|Vi0PP8FzvCI
Sangue|7iVgKp-hxw4
Vasos capilares|40BO4O8auFE|27,40
Veia|g5VukioOThA|40,21
Veia cava|GuPQRKkGe34|44,49
Valva Tricúspide|SiOkUpBnxeA`),

sistema("digestorio", "Sistema Digestório", "🍎", "#bd530c", ["trQBc4awdkM"], `
Ânus|pU6vuB0x8jY|90,50.5
Apêndice|R6OF6QbQPh0|80.5,45
Boca|cApT_-THBqQ|19.5,37
Ceco|zsgriBUzfS0|76,38.5
Cólon|n2TaAPnW2Us|65.5,50
Dente|mseu41sI7v8|17.5,42.5
Duodeno|UV51Ym1Mdfc|61.5,45
Esôfago|ljIPQGEE2MY|40,50.5
Estômago|NsjY26bySpk|57,57
Faringe|fcmB-A0PaTg|23.5,49
Fígado|mX9tzUdgpQ4|56,40
Glândulas Salivares|Cgl8BMeEHJo|23,54
Íleo|s1C3BApkJyk|77,48
Intestino Delgado|tAW9f_i3BNQ|72,43
Intestino Grosso|Pb4wKpJ0LBM|72,62.5
Jejuno|8_dVevDtHso|69,55
Língua|bM1XVKmxnpU|22,42.5
Pâncreas|S5NWgJbbKwg|61.5,53
Reto|BurFSvlMwWQ|85,50`),

sistema("nervoso", "Sistema Nervoso", "🧠", "#7c3fc4", ["kZY49Aq_U-g"], `
Aracnoide|1J81D538r7I
Axônios|zQPnnTdNFow
Bainha de Mielina|QlnFfr4vM08
Bulbo|Bl7BI6woxr8
Cerebelo|DNGYoZXdmQM|11,53
Cérebro|xiEgQ8I1jqQ|5.5,50
Corpo caloso|MndmGNNeomI
Corpo celular|8fkFjuh7LaU
Dendritos|UDfNdND3ajY
Dura-máter|b-8pwCUp7bw
Hipocampo|lFZSa1oW7yM
Hipotálamo|txUck0vXbig
Líquor Cefalorraquidiano (LCR)|k6MRy7nuQlc
Lobo occipital|wxmB7JEbois
Medula espinal|AqNpeltyDwI|28,50
Meninges|YLdk5WJwLYk
Mesencéfalo|0qtvRLJY89Q
Nervos espinais|_uoh80XkhuQ|23,39
Neurônios|RaP07YtO-is
Pia-máter|cgXKNgQPUQA
Ponte|E7S-EFxk-EM
Sinapse|53sFa_xY5qc
Substância branca|oUpLsN3fRlg
Substância cinzenta|qmo2CFTfFQ8
Tálamo|HKW4_aCh8kI
Telencéfalo|6YIV9vPhZFI
Terceiro ventrículo|DnwHmHkPp2A`),

sistema("linfatico", "Sistema Linfático", "🛡️", "#1d8049", ["FPFNH3EuCkw"], `
Baço|dScGIrGe-50|34.5,58.5
Cisterna do quilo|CruHzsMNrwA|41,49.5
Ductos linfáticos|jS6vDViXRbM|30,50
Linfa|8w9gIXgsBgs
Linfonodo|3eO5y5BBKMY|26,34.5
Medula óssea vermelha|sY7wTuJGkoA|46,42
Tecidos linfáticos|NxFGqmvgKfU
Timo|ysm2bPBTxRE|23,50
Tonsila Faríngea|bPArQ38yqs8|11,50
Tonsilas Palatinas|kyfpPQF29t8|14.6,47.5
Tonsilas Linguais|veWAMLNkP8s
Vasos Linfáticos|iXx6Rr87dnw|71,56`),

sistema("endocrino", "Sistema Endócrino", "⚗️", "#8a6a00", ["ib12BgX7vgY"], `
Andrógeno|MefTukdEXXw
Calcitonina|_1sQbxyDqmg
Estrógeno|j1UpUn6tElc
Glândula Tireoide|izfzb08V0Ek|34,49
Glândulas suprarrenais|hfLXR7JzElE|73,44
Glicose|jd4_93yuIZw
Hipófise|li3YcurTtIU|20,49
Hormônio Antidiurético (ADH)|53r2DTmjPOc
Hormônio do Crescimento Humano (HGH)|zbGD0Tuo-eo
Hormônio Folículo Estimulante (FSH)|3lTHC2oXFAw
Hormônio Luteinizante (LH)|5KYExSJRtnw
Hormônio Prolactina|VX66NS0XICE
Insulina|QhBav8rX5Jk
Ocitocina|SnMhkvgmmM8
Progesterona|lfGUPGGUjI8
Triglicerídeos|w4zenlrWwnA
Glândula Pineal|NcB53RjYPrk|14,49
Proteína|TJ8gT7AzDO4
Testosterona|kTCEJulndsI`),

// Há um vídeo de introdução marcado para refazer: px4Hj3LhJaM
sistema("reprodutor", "Sistema Reprodutor", "🧬", "#bc2f70", ["RgsbV8ZYgpc"], `
Clitóris|dqMMHpsDKjo
Colo Uterino|binzvCvI0DM|83.5,50
Corpo do pênis|8ikQ-hwl2fM|37,50
Corpo lúteo|rJcVZir11cQ|78,60
Ducto Deferente|F9zIWvy48Dc|31,44
Epidídimo|RGBSgRO69lI|39,45
Escroto|i9B1iLSwlWQ|43.8,47
Espermatogônia|oGMXH_Ne87s
Espermatozoide|MbB6N_h2tt8
Glande|4kFVIDuqoZI|40.8,50
Grandes lábios|bR_qiJEvECg
Monte púbico|aNO3_jxyQuk
Ovários|Wb9fp_CkRkk|78,40
Ovócitos|v-lR3UaafXY
Ovócitos secundários|VWPaLFmeWmE
Pênis|QVbY657oNDk|34,50
Pequenos lábios|M-3zBdzxX7s
Prepúcio|yDmtIfNlItk
Próstata|EDGNL6O5AVw|29,50
Raiz do pênis|tppcQvHiDVM|32,50
Testículos|tGKxicQIAzg|41,54.5
Tubas uterinas|MH9HyrA-m0I|74,38
Útero|7cv9ZpumysQ|77,50
Vagina|6hayQ_8Pr80|88.5,50
Fímbrias|Mu1EklMSMbY|77.7,63`),

// Há um vídeo de introdução marcado para refazer: 4J4jYRL7SE4
sistema("urinario", "Sistema Urinário", "💧", "#2563c9", ["um19230dA-g"], `
Artéria renal|aorw4tvDN9k|35,43|V3rY0JutApM
Bexiga|VvAjBO9_NTA|79,50
Néfron|Zj88BOTfcQw|33,72|PQUN0Rs_x5E
Rim / Rins|jYlueVX6Ijo|42,29|BHRogm3VyIo
Ureteres|HxajE2lsnng|58,40.5
Uretra|JDCySjCsnGs|92,50
Veia renal|fw_eJWL8qq8|35,58`),

sistema("tegumentar", "Sistema Tegumentar", "✋", "#8d5a3a", ["ltae9BplNLw"], `
Derme|mKWM9Y0WPUU
Epiderme|2FWwkwrA5Lc
Glândulas ceruminosas|otTOjd08i2A|19,43
Glândulas sebáceas|GINm4cqTrZI
Pele|hf8UmdxQJF0|44,42
Pelo|jqbFYJ2IT0Y|10,49
Unhas|DrmsUGkwJpI|93,81
Glândula sudorípara|T7dSR358XeI`),

sistema("esqueletico", "Sistema Esquelético", "🦴", "#5f6b7a", ["tjINnFOWbRQ"], `
Cíngulo dos membros superiores|BmM_Q-wH7nE|20,68
Clavícula|Ib3pEGRYSUM|19.5,45
Coluna Vertebral|u2I1VC3A9Ac|36,53
Costela|Kvz8NsY6vH8|30,62
Crânio|nSqyZbT-gks|5.5,53
Escápula|Lyxgeh2a1uk|22.5,64
Esqueleto axial|JF3z6IxwK74|42,53
Esterno|VxnByLkUUqM|24.5,53
Falanges|DMIHxEhhVdE|55,23
Hioide|Eq1CDGUxTmw|15,53.5
Ossos da face|2FA063GjjKw|10.5,50
Tórax|KPYZU0rFNgI|27,42
Ulna|0j6HJif1aPc|40.5,28.5
Úmero|os7u6YLHrB4|27,33.5
Cíngulo dos membros inferiores|clW8q55ke_A|43,44
Membros superiores|b6wJ-aWR8wo|33,73
Ossículos da audição|WlUB3teib1A|9.5,61
Fíbula|IXG05prPVkg|77,44.5`),

sistema("sentidos", "Órgãos dos Sentidos", "👁️", "#a86200", ["ii3nro0eQpE"], `
Audição|hAWOhlfqL9I|20,50
Olfato|ZJd-d0sCO34|23,82.5
Paladar|znHIsSkScU8|72,33.5
Tato|JjqkjSd6EtA|70,66
Visão|ZvQ2GnUKAQw|20,17.5`)
];

/* Texto exibido abaixo do vídeo. Chave = nome do órgão sem acentos, com hífens. */
const DESCRICOES = {
  "nariz": { texto: "O nariz é uma protuberância situada no centro da face, sendo sua parte exterior denominada nariz externo, e a escavação que apresenta interiormente é conhecida por cavidade nasal. O ar entra no trato respiratório através de duas aberturas chamadas narinas. Em seguida, flui pelas cavidades nasais direita e esquerda, que estão revestidas por mucosa respiratória. O septo nasal separa essas duas cavidades. A cavidade nasal contém células receptoras para o olfato.", referencia: "ANATOMIA, Aula de. Sistema Respiratório: nariz. Acesso em: 26 fev. 2015." },
  "laringe": { texto: "A laringe é um órgão curto que conecta a faringe com a traqueia. Ela se situa na linha mediana do pescoço. A laringe tem três funções: atua como passagem para o ar durante a respiração; produz som, ou seja, a voz (por esta razão é chamada de caixa de voz); e impede que o alimento e objetos estranhos entrem nas estruturas respiratórias (como a traqueia).", referencia: "ANATOMIA, Aula de. Sistema Respiratório. Designed by Jonas Edison Wecker. Acesso em: 26 fev. 2015." },
  "alveolos": { texto: "Sacos localizados no final dos bronquíolos respiratórios, onde são realizadas as trocas gasosas ou hematose (entrada de oxigênio e saída de gás carbônico).", referencia: "ZORZI, Rafael; STARLING, Iriam Gomes. Corpo Humano: órgãos, sistemas e funcionamento. Rio de Janeiro: Senac Nacional, 2010. 232 p." },
  "bronquios": { texto: "É a divisão da traqueia em sua porção inferior. Os brônquios podem ser primários ou secundários: os primários se dividem em esquerdo e direito, e os secundários se subdividem dentro dos pulmões, ventilando individualmente cada lobo.", referencia: "ZORZI, Rafael; STARLING, Iriam Gomes. Corpo Humano: órgãos, sistemas e funcionamento. Rio de Janeiro: Senac Nacional, 2010. 232 p." },
  "bronquiolos": { texto: "São divisões menores dos brônquios, com milímetros de espessura, que ainda se subdividem formando os bronquíolos respiratórios, onde se encontram os alvéolos.", referencia: "ZORZI, Rafael; STARLING, Iriam Gomes. Corpo Humano: órgãos, sistemas e funcionamento. Rio de Janeiro: Senac Nacional, 2010. 232 p." },
  "pleura": { texto: "É uma membrana serosa de dupla camada que envolve e protege cada pulmão. A camada externa é denominada pleura parietal, e a interna, pleura visceral. Entre a camada externa e a interna há a cavidade pleural, que contém pequena quantidade de líquido lubrificante para facilitar a respiração.", referencia: "ANATOMIA, Aula de. Sistema Respiratório. Designed by Jonas Edison Wecker. Disponível em: http://www.auladeanatomia.com/respiratorio/sistemarespiratorio.htm#laringe. Acesso em: 26 fev. 2015." },
  "pulmao": { texto: "Os pulmões são órgãos essenciais na respiração. São duas vísceras situadas uma de cada lado, no interior do tórax, onde se dá o encontro do ar atmosférico com o sangue circulante, ocorrendo então as trocas gasosas (hematose).", referencia: "ANATOMIA, Aula de. Sistema Respiratório. Designed by Jonas Edison Wecker. Acesso em: 26 fev. 2015." },
  "diafragma": { texto: "É um músculo estriado esquelético em forma de cúpula. O diafragma localiza-se junto às vértebras lombares, às costelas inferiores e ao esterno. É importante para a respiração e parte da digestão. Trabalha em conjunto com os pulmões no processo de inspiração e expiração.", referencia: "DEMORE, Givas. Estudo de Canto. 2009. Acesso em: 26 fev. 2015." },
  "arteria-renal": { texto: "São dois vasos sanguíneos que são responsáveis pelo aporte de sangue para os rins.", referencia: "CARDOZO, Marco Aurélio. Doenças Vasculares: Estenose da artéria renal. Acesso em: 25 fev. 2015." },
  "bexiga": { texto: "É um órgão muscular oco, situado na cavidade pélvica. Recebe a urina por 2 ureteres e armazena a urina até ela ser excretada através da uretra. Nos homens, está diretamente na frente do reto e, nas mulheres, está na frente da vagina.", referencia: "TORTORA, Gerard J.; DERRICKSON, Bryan. Corpo Humano: fundamentos de anatomia e fisiologia. 8. ed. Porto Alegre: Artmed, 2012." },
  "nefron": { texto: "São as unidades funcionais dos rins, totalizando aproximadamente um milhão em cada rim. Sua função consiste em filtrar o plasma sanguíneo das substâncias que devem ser eliminadas do organismo.", referencia: "SISTEMARENAL. Sistema Renal: Fisiologia do Néfron. 2009. Acesso em: 24 fev. 2015. ANATOMIA, Aula de. Sistema Urinário: Néfron." },
  "rim-rins": { texto: "É um par de órgãos em formato de grão de feijão localizado em ambos os lados da coluna vertebral. O rim direito fica um pouco abaixo do esquerdo, porque o fígado ocupa uma grande área acima deste do lado direito.", referencia: "TORTORA, Gerard J.; DERRICKSON, Bryan. Corpo Humano: fundamentos de anatomia e fisiologia. 8. ed. Porto Alegre: Artmed, 2012." },
  "ureteres": { texto: "São tubos que transportam a urina dos rins para a bexiga. Órgãos pouco calibrosos, os ureteres têm menos de 6 mm de diâmetro e 25 a 30 cm de comprimento. Diferenciam-se em duas partes: abdominal e pélvica.", referencia: "ANATOMIA, Aula de. Sistema Urinário: Ureter. Acesso em: 25 fev. 2015." },
  "uretra": { texto: "É a porção final do sistema urinário, formada por um pequeno tubo que vai da parte baixa da bexiga urinária ao exterior do corpo. No sexo feminino, a uretra é curta (aproximadamente 4 cm) e se localiza anteriormente à vagina.", referencia: "TORTORA, Gerard J.; DERRICKSON, Bryan. Corpo Humano: fundamentos de anatomia e fisiologia. 8. ed. Porto Alegre: Artmed, 2012. SPENCE, Alexander P. Anatomia Humana Básica. 2. ed. São Paulo: Manole, 1991." },
  "veia-renal": { texto: "São dois vasos sanguíneos responsáveis pela difusão de sangue renal para o restante do corpo.", referencia: "OLIVEIRA, Marcelo. Veia. Acesso em: 25 fev. 2015." },
  "tato": { texto: "É o primeiro sentido a se desenvolver no embrião humano. O órgão responsável é a pele, que nos permite perceber as texturas, a temperatura e as sensações de dor.", referencia: "SOBIOLOGIA. Tato. Acesso em: 24 fev. 2014." },
  "olfato": { texto: "O olfato é o sentido que permite perceber pequenas partículas que são desprendidas dos objetos e transportadas pelo ar até o nariz, e do nariz para o cérebro, onde são interpretadas como cheiro.", referencia: "ZORZI, Rafael; STARLING, Iriam Gomes. Corpo Humano: órgãos, sistemas e funcionamento. Rio de Janeiro: Senac Nacional, 2010. 232 p." },
  "paladar": { texto: "Este sentido, também conhecido como gustação, permite distinguir o sabor dos alimentos como doce, salgado, amargo, azedo e outras substâncias. Tem como principal órgão a língua.", referencia: "ZORZI, Rafael; STARLING, Iriam Gomes. Corpo Humano: órgãos, sistemas e funcionamento. Rio de Janeiro: Senac Nacional, 2010. 232 p." },
  "visao": { texto: "Os órgãos responsáveis por esse sentido são os olhos, que nos permitem captar os estímulos luminosos do meio e perceber as formas, cores e luminosidade dos objetos e de tudo que esteja ao nosso alcance.", referencia: "ZORZI, Rafael; STARLING, Iriam Gomes. Corpo Humano: órgãos, sistemas e funcionamento. Rio de Janeiro: Senac Nacional, 2010. 232 p." },
  "audicao": { texto: "O órgão responsável por este sentido é a orelha (popularmente conhecida como ouvido), com ela captamos os sons que se propagam pelo ar.", referencia: "ZORZI, Rafael; STARLING, Iriam Gomes. Corpo Humano: órgãos, sistemas e funcionamento. Rio de Janeiro: Senac Nacional, 2010. 232 p." },
  "esqueleto-axial": {
    texto: "O esqueleto axial forma o eixo central do corpo humano e é composto por 80 ossos. Compreende o crânio (ossos cranianos e da face), a coluna vertebral, o osso hioide e a caixa torácica (costelas e esterno). Sua função principal é proteger os órgãos vitais, como o encéfalo, a medula espinal e o coração, além de sustentar a postura do corpo.",
    referencia: ""
  }
};

/* Texto ao lado dos vídeos de apresentação.
   Chave = "quem-somos" ou o id do sistema (ex.: "respiratorio", "cardiovascular").
   Para os órgãos, use DESCRICOES acima. */
const TEXTOS = {
  "cardiovascular": {
    "texto": "O sistema cardiovascular, é responsável pela circulação do sangue por todo o corpo, para que haja o devido transporte de nutrientes e oxigênio. Esse transporte ocorre por veias, artérias, arteríolas e capilares que se ramificam e se interligam por todo o corpo. Há também transporte de gases, resíduos, hormônios, calor e mecanismos de defesa. A circulação pode ocorrer do corpo para o coração, ou do coração para o pulmão, tais circulações chamam-se: grande circulação ou circulação sistêmica e pequena circulação ou circulação pulmonar, respectivamente.",
    "referencia": ""
  },
  "digestorio": {
    "texto": "O sistema digestório mede aproximadamente, 10 a 11 metros de comprimento. É responsável por absorver os nutrientes presentes nos alimentos que são ingeridos, para o crescimento de diversos tecidos corporais e reparação dos tecidos danificados, ou seja, responsável pelo crescimento e desenvolvimento humano.",
    "referencia": ""
  },
  "endocrino": {
    "texto": "O sistema endócrino é formado por diversas glândulas que se localizam em diferentes partes do corpo. Essas glândulas têm como princípio a produção de hormônios, que por meio da circulação sanguíneas percorrem todo o corpo. Cada glândula tem suas características escretoras específicas e apesar de estarem distantes umas das outras, elas se interligam fisiologicamente mantendo uma intercomunicação entre si.",
    "referencia": ""
  },
  "esqueletico": {
    "texto": "O sistema Esquelético humano é uma estrutura viva que tem a capacidade de crescer, ajustar-se e refazer-se. O esqueleto cresce simultaneamente com as demais estruturas do corpo. Tem por funções: Sustentação: fornece uma estrutura para o corpo, sustenta os tecidos moles, pontos de fixação dos tendões e da maioria dos músculos. Proteção: protege os órgãos internos de lesões. Movimento: os músculos esqueléticos estão unidos aos ossos, permitindo os movimentos. Reserva de minerais: como o cálcio e o fósforo. Produção de células do sangue: em alguns ossos são produzidos células tais como, leucócitos, plaquetas, entre outras.",
    "referencia": ""
  },
  "reprodutor": {
    "texto": "O sistema reprodutor é constituído por uma divisão resultante da diferenciação de sexos, masculino e feminino, partindo do princípio de assegurar a continuidade da espécie. No homem desenvolvem os testículos, produzem hormônios, além de conter os epidídimos, glândulas, vesículas, escroto, pênis as células germinativas (espermatozoides). Nas mulheres desenvolvem os ovários, produzem os hormônios. Incluindo as tubas uterinas, o útero, a vagina e a vulva e seus gametas (ovócitos).",
    "referencia": ""
  },
  "respiratorio": {
    "texto": "O sistema respiratório fornece oxigênio e remove gás carbônico do organismo, auxiliando as células no metabolismo, atuando em conjunto com o sistema circulatório. O sistema respiratório também está envolvido com a vocalização.",
    "referencia": ""
  },
  "tegumentar": {
    "texto": "O sistema Tegumentar é a parte exterior do corpo, é constituído por pele (maior órgão do corpo), unhas, pelos glândulas. Dada sua visibilidade, a pele reflete emoções e alguns aspectos da fisiologia, como evidenciado pelo franzido , pela cor da face e pelo suor. Ressaltando a importância das características e funções dos seus acessórios - unhas, pelos, glândulas - para funcionamento e compreensão do sistema como um todo.",
    "referencia": ""
  },
  "urinario": {
    "texto": "O sistema urinário tem por função primordial a filtragem do sangue do corpo, eliminando substâncias tóxicas para o organismo através da urina. Os rins são órgãos muito vascularizados. Cerca de 1,2 litros de sangue passam por eles a cada minuto. Eles eliminam os resíduos metabólicos, drogas e medicamentos do sangue, além de água, ajudando a manter a sua composição normal.",
    "referencia": ""
  },
  "sentidos": {
    "texto": "Os sentidos do corpo humano têm a função de definir as sensações. São eles: paladar, olfato, visão e audição e o tato. Nas sensações táteis, é resultado da estimulação de receptores táteis na pele, seja por meio de pressão, vibração, coceira, cócegas, estímulo térmico (quente e frio) ou até mesmo de dor. O olfato descreve os cheiros. O paladar, inclui a língua para que haja uma total localização dos 5 sabores: doce, salgado, ácido e amargo. O paladar e o olfato trabalham juntos quando é para distinguir odores ou comida podre. A visão é onde se encontra mais da metade dos receptores sensitivos do corpo. A audição descreve sons e equilíbrio para o cérebro através de vibrações produzidas pelo tímpano.",
    "referencia": ""
  },
  "quem-somos": {
    "texto": "Desde outubro de 2014 a nossa equipe vem trabalhando na elaboração e execução do projeto Lonjí. Entre nós há estudantes do curso de bacharelado em enfermagem, aluno surdo de curso técnico, pedagoga, administradores, especialistas e intérpretes de Libras.",
    "referencia": ""
  },
  "nervoso": {
    "texto": "O Sistema Nervoso é o principal sistema que comanda e faz comunicação com os demais sistemas. As ações, pensamentos, emoções e as atividades do corpo são controlados por este sistema. As células se comunicam através de sinais elétricos, que são ágeis e específicos e geram respostas imediatas.",
    "referencia": ""
  },
  "linfatico": {
    "texto": "O sistema linfático é composto por uma rede de capilares e vasos coletores (vasos linfáticos). Esses vasos recebem o líquido tecidual (linfa) do corpo e o transportam para o sistema cardiovascular. É formado também pelos linfonodos, que filtram os líquidos acumulados pelos vasos, e por complexos órgãos linfoides. Este sistema também é um importante elemento do sistema imunológico, pois ajuda as células de defesa na proteção contra microrganismos, tais como bactérias e vírus.",
    "referencia": ""
  }
};
