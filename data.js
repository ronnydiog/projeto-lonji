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
sistema("respiratorio", "Sistema Respiratório", "🫁", "#0c7c86", ["zrQtkXaUkxM", "sCCI0-5eiuE", "cZFWQiR2jTE"], `
Alvéolos|1WYPlKqiM_o|68,68
Bronquíolos|aRtEncaRhDc|60,34
Brônquios|fG_D4ehTYdI|48,45
Diafragma|oCD6notcKAc|82,50
Laringe|xNS5ok2EphQ|25,50
Nariz|i8aGIwnyeic|10,50
Pleura|1TeK1_MKuOM|55,76
Pulmão|cCLkfcqarQw|55,64`),

sistema("cardiovascular", "Sistema Cardiovascular", "🫀", "#c92a3f", ["r79Wpn1TrL0"], `
Aorta|w65_Vr2Dm-k|18,52
Artéria|yhGzNtYctJQ|75,62
Artéria coronária|H5RSgekerZQ|52,52
Artéria tronco pulmonar|bVnOls5OjI0|32,54|NOLtyIKTF2w
Arteríola|1j1HriiZI-E
Cordas tendíneas|o2WudbnfEWg|62,54
Cúspide|4V1ILCw4_SU|55,44
Endocárdio|h05m-9xBzZg|68,48
Epicárdio|3QkmNOaw8CA|65,70
Glóbulos brancos|4uf0KDGriOE||q1RepBA94xg
Glóbulos vermelhos|KLaVZ1D3GzA
Miocárdio|2uvb0cmUPvI|72,60|6UKNnwJUKSc
Pericárdio|Vi0PP8FzvCI|78,70
Sangue|7iVgKp-hxw4
Vasos capilares|40BO4O8auFE
Veia|g5VukioOThA|75,38
Veia cava|GuPQRKkGe34|24,36
Valva Tricúspide|SiOkUpBnxeA`),

sistema("digestorio", "Sistema Digestório", "🍎", "#bd530c", ["trQBc4awdkM", "0kh4VuRyzdw", "DjRu7-mRGcA"], `
Ânus|pU6vuB0x8jY|95,50
Apêndice|R6OF6QbQPh0|82,36
Boca|cApT_-THBqQ|10,48
Ceco|zsgriBUzfS0|78,35
Cólon|n2TaAPnW2Us|62,33
Dente|mseu41sI7v8|8,44
Duodeno|UV51Ym1Mdfc|57,45
Esôfago|ljIPQGEE2MY|30,50
Estômago|NsjY26bySpk|48,60
Faringe|fcmB-A0PaTg|16,52
Fígado|mX9tzUdgpQ4|47,38
Glândulas Salivares|Cgl8BMeEHJo|13,58
Íleo|s1C3BApkJyk|76,52
Intestino Delgado|tAW9f_i3BNQ|70,50
Intestino Grosso|Pb4wKpJ0LBM|64,68
Jejuno|8_dVevDtHso|65,56
Língua|bM1XVKmxnpU|11,52
Pâncreas|S5NWgJbbKwg|55,55
Reto|BurFSvlMwWQ|89,50`),

sistema("nervoso", "Sistema Nervoso", "🧠", "#7c3fc4", ["kZY49Aq_U-g", "VZOAvF71XkE"], `
Aracnoide|1J81D538r7I|12,62
Axônios|zQPnnTdNFow
Bainha de Mielina|QlnFfr4vM08
Bulbo|Bl7BI6woxr8|68,53
Cerebelo|DNGYoZXdmQM|64,70
Cérebro|xiEgQ8I1jqQ|22,45
Corpo caloso|MndmGNNeomI|35,48
Corpo celular|8fkFjuh7LaU
Dendritos|UDfNdND3ajY
Dura-máter|b-8pwCUp7bw|7,48
Hipocampo|lFZSa1oW7yM|52,58
Hipotálamo|txUck0vXbig|50,43
Líquor Cefalorraquidiano (LCR)|k6MRy7nuQlc
Lobo occipital|wxmB7JEbois|42,82
Medula espinal|AqNpeltyDwI|85,55
Meninges|YLdk5WJwLYk|10,35
Mesencéfalo|0qtvRLJY89Q|53,50
Nervos espinais|_uoh80XkhuQ|92,62
Neurônios|RaP07YtO-is
Pia-máter|cgXKNgQPUQA|17,72
Ponte|E7S-EFxk-EM|60,49
Sinapse|53sFa_xY5qc
Substância branca|oUpLsN3fRlg|28,60
Substância cinzenta|qmo2CFTfFQ8|18,30
Tálamo|HKW4_aCh8kI|43,52
Telencéfalo|6YIV9vPhZFI|28,25
Terceiro ventrículo|DnwHmHkPp2A|45,45`),

sistema("linfatico", "Sistema Linfático", "🛡️", "#1d8049", ["FPFNH3EuCkw", "2UuisuXRz-M"], `
Baço|dScGIrGe-50|45,62
Cisterna do quilo|CruHzsMNrwA|55,50
Ductos linfáticos|jS6vDViXRbM|27,52
Linfa|8w9gIXgsBgs
Linfonodo|3eO5y5BBKMY|22,42
Medula óssea vermelha|sY7wTuJGkoA|75,40
Tecidos linfáticos|NxFGqmvgKfU|12,50
Timo|ysm2bPBTxRE
Tonsila Faríngea|bPArQ38yqs8
Tonsilas Palatinas|kyfpPQF29t8
Tonsilas Linguais|veWAMLNkP8s
Vasos Linfáticos|iXx6Rr87dnw`),

sistema("endocrino", "Sistema Endócrino", "⚗️", "#8a6a00", ["ib12BgX7vgY", "Xm2Y2JgFYCM"], `
Andrógeno|MefTukdEXXw
Calcitonina|_1sQbxyDqmg
Estrógeno|j1UpUn6tElc
Glândula Tireoide|izfzb08V0Ek|23,50
Glândulas suprarrenais|hfLXR7JzElE|55,44
Glicose|jd4_93yuIZw
Hipófise|li3YcurTtIU|8,50
Hormônio Antidiurético (ADH)|53r2DTmjPOc
Hormônio do Crescimento Humano (HGH)|zbGD0Tuo-eo
Hormônio Folículo Estimulante (FSH)|3lTHC2oXFAw
Hormônio Luteinizante (LH)|5KYExSJRtnw
Hormônio Prolactina|VX66NS0XICE
Insulina|QhBav8rX5Jk
Ocitocina|SnMhkvgmmM8
Progesterona|lfGUPGGUjI8
Triglicerídeos|w4zenlrWwnA
Glândula Pineal|NcB53RjYPrk
Proteína|TJ8gT7AzDO4
Testosterona|kTCEJulndsI`),

// Há um vídeo de introdução marcado para refazer: px4Hj3LhJaM
sistema("reprodutor", "Sistema Reprodutor", "🧬", "#bc2f70", ["RgsbV8ZYgpc"], `
Clitóris|dqMMHpsDKjo|70,25
Colo Uterino|binzvCvI0DM|38,25
Corpo do pênis|8ikQ-hwl2fM|68,72
Corpo lúteo|rJcVZir11cQ|20,40
Ducto Deferente|F9zIWvy48Dc|48,80
Epidídimo|RGBSgRO69lI|76,84
Escroto|i9B1iLSwlWQ|86,78
Espermatogônia|oGMXH_Ne87s
Espermatozoide|MbB6N_h2tt8
Glande|4kFVIDuqoZI|78,66
Grandes lábios|bR_qiJEvECg|80,18
Monte púbico|aNO3_jxyQuk|62,20
Ovários|Wb9fp_CkRkk|22,12
Ovócitos|v-lR3UaafXY
Ovócitos secundários|VWPaLFmeWmE
Pênis|QVbY657oNDk|62,76
Pequenos lábios|M-3zBdzxX7s|76,30
Prepúcio|yDmtIfNlItk|80,70
Próstata|EDGNL6O5AVw|48,70
Raiz do pênis|tppcQvHiDVM|58,70
Testículos|tGKxicQIAzg|82,76
Tubas uterinas|MH9HyrA-m0I|18,35
Útero|7cv9ZpumysQ|28,25
Vagina|6hayQ_8Pr80|50,25
Fímbrias|Mu1EklMSMbY`),

// Há um vídeo de introdução marcado para refazer: 4J4jYRL7SE4
sistema("urinario", "Sistema Urinário", "💧", "#2563c9", ["um19230dA-g"], `
Artéria renal|aorw4tvDN9k|27,42|V3rY0JutApM
Bexiga|VvAjBO9_NTA|75,50
Néfron|Zj88BOTfcQw|22,72|PQUN0Rs_x5E
Rim / Rins|jYlueVX6Ijo|30,30|BHRogm3VyIo
Ureteres|HxajE2lsnng|55,42
Uretra|JDCySjCsnGs|88,50
Veia renal|fw_eJWL8qq8|34,58`),

sistema("tegumentar", "Sistema Tegumentar", "✋", "#8d5a3a", ["ltae9BplNLw", "eY3xjmYjedw"], `
Derme|mKWM9Y0WPUU|55,30
Epiderme|2FWwkwrA5Lc|32,30
Glândulas ceruminosas|otTOjd08i2A
Glândulas sebáceas|GINm4cqTrZI|48,62
Pele|hf8UmdxQJF0|28,75
Pelo|jqbFYJ2IT0Y|12,55
Unhas|DrmsUGkwJpI
Glândula sudorípara|T7dSR358XeI`),

sistema("esqueletico", "Sistema Esquelético", "🦴", "#5f6b7a", [], `
Cíngulo dos membros superiores|BmM_Q-wH7nE|20,66
Clavícula|Ib3pEGRYSUM|19,42
Coluna Vertebral|u2I1VC3A9Ac|40,50
Costela|Kvz8NsY6vH8|30,39
Crânio|nSqyZbT-gks|6,50
Escápula|Lyxgeh2a1uk|23,64
Esqueleto axial|JF3z6IxwK74|47,50
Esterno|VxnByLkUUqM|26,50
Falanges|DMIHxEhhVdE|55,22
Hioide|Eq1CDGUxTmw|15,50
Ossos da face|2FA063GjjKw|10,50
Tórax|KPYZU0rFNgI|32,58
Ulna|0j6HJif1aPc|43,28
Úmero|os7u6YLHrB4|29,31
Cíngulo dos membros inferiores|clW8q55ke_A
Membros superiores|b6wJ-aWR8wo
Ossículos da audição|WlUB3teib1A
Fíbula|IXG05prPVkg`),

sistema("sentidos", "Órgãos dos Sentidos", "👁️", "#a86200", [], `
Audição|hAWOhlfqL9I|40,22
Olfato|ZJd-d0sCO34|48,50
Paladar|znHIsSkScU8|62,50
Tato|JjqkjSd6EtA|85,75
Visão|ZvQ2GnUKAQw|35,40`)
];

/* Texto exibido abaixo do vídeo. Chave = nome do órgão sem acentos, com hífens. */
const DESCRICOES = {
  "esqueleto-axial": {
    texto: "O esqueleto axial forma o eixo central do corpo humano e é composto por 80 ossos. Compreende o crânio (ossos cranianos e da face), a coluna vertebral, o osso hioide e a caixa torácica (costelas e esterno). Sua função principal é proteger os órgãos vitais, como o encéfalo, a medula espinal e o coração, além de sustentar a postura do corpo.",
    referencia: ""
  },
  "alveolos": {
    texto: "Sacos localizados no final dos bronquíolos respiratórios, onde é realizada as trocas gasosas ou hematose (entrada de oxigênio e saída de gás carbônico).",
    referencia: "ZORZI, Rafael; STARLING, Iriam Gomes. Corpo Humano: órgãos, sistemas e funcionamento. Rio de Janeiro: Senac Nacional, 2010. 232 p."
  }
};

/* Texto ao lado dos vídeos de apresentação.
   Chave = "quem-somos" ou o id do sistema (ex.: "respiratorio", "cardiovascular").
   Para os órgãos, use DESCRICOES acima. */
const TEXTOS = {
  "digestorio": { texto: "Conheça a visão geral do sistema digestório: da mastigação na boca à absorção de nutrientes e eliminação de resíduos. Assista ao vídeo em Libras e clique nos órgãos ou pontos interativos.", referencia: "" },
  "quem-somos": { texto: "", referencia: "" },
  "respiratorio": { texto: "", referencia: "" }
};
