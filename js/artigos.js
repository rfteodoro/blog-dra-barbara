/* ==========================================================================
   Artigos do blog.
   Para publicar um novo artigo, copie um bloco { ... } abaixo, ajuste o id,
   o título, a categoria, a data e o conteúdo. O site gera tudo sozinho.
   ========================================================================== */

const ARTIGOS = [
  {
    id: "exames-preventivos",
    imagem: "images/exames-preventivos.svg",
    titulo: "Os exames preventivos que toda mulher deve conhecer",
    categoria: "Prevenção",
    data: "2026-12-15",
    resumo: "Um guia tranquilo sobre o check-up anual: o que costuma fazer parte e o que vale perguntar na sua consulta.",
    tempo: "5 min de leitura",
    conteudo: `
      <p>Prevenção não é fazer muitos exames: é fazer <strong>os exames certos, na idade certa</strong>. A lista de cada mulher muda com a idade, histórico familiar, sintomas e fatores de risco — por isso o check-up é individualizado. Mas alguns pontos costumam aparecer em quase toda consulta.</p>

      <h2>O básico do check-up anual</h2>
      <ul>
        <li><strong>Pressão arterial</strong> e medidas de peso e circunferência abdominal;</li>
        <li><strong>Glicemia</strong> e <strong>perfil lipídico</strong> (colesterol) a partir de faixas específicas ou antes, se houver fator de risco;</li>
        <li><strong>Hemograma</strong> e <strong>função da tireoide</strong> quando há sintomas ou indicação clínica;</li>
        <li><strong>Vacinas em dia</strong>: HPV, hepatite B, dT (tétano e difteria) e outras conforme idade.</li>
      </ul>

      <h2>Exames de rastreio por faixa de idade</h2>
      <ul>
        <li><strong>Citologia oncótica (o "preventivo")</strong>: rastreia o câncer de colo do útero, geralmente entre 25 e 64 anos, conforme a rotina;</li>
        <li><strong>Mamografia</strong>: discutida conforme idade e histórico familiar de câncer de mama;</li>
        <li><strong>Densitometria óssea</strong>: avaliada na pós-menopausa ou com fatores de risco;</li>
        <li><strong>Rastreio de câncer colorretal</strong>: a partir de determinada idade, combinado com histórico familiar.</li>
      </ul>

      <h2>Perguntas que valem a consulta</h2>
      <ul>
        <li>"Meus exames do ano passado tinham algo que precisa repetir?"</li>
        <li>"Meu histórico familiar muda a idade dos meus rastreios?"</li>
        <li>"Estas vacinas estão em dia?"</li>
      </ul>

      <h2>Quando não esperar o check-up</h2>
      <p>Sintomas como dor pélvica súbita e intensa, sangramento fora do período menstrual, nódulo na mama ou febre com corrimento merecem atendimento antes da consulta de rotina.</p>

      <div class="aviso">Este texto é educativo e não substitui a avaliação médica. Diretrizes variam por país e por perfil de risco.</div>
    `
  },
  {
    id: "anticoncepcional-mitos",
    imagem: "images/anticoncepcional-mitos.svg",
    titulo: "Anticoncepcional: mitos e verdades que ainda confundem",
    categoria: "Contracepção",
    data: "2026-12-12",
    resumo: "Engorda? Precisa de pausa? DIU é só para quem já teve filho? Vamos por partes.",
    tempo: "4 min de leitura",
    conteudo: `
      <p>Poucas conversas de consultório rendem tanto quanto a do método anticoncepcional. A escolha ideal é a que combina com <strong>sua saúde, sua rotina e seus objetivos</strong> — e há muito mito no caminho.</p>

      <h2>Mitos comuns</h2>
      <h3>"Precisa fazer pausa da pílula de vez em quando"</h3>
      <p>Não. A pausa periódica não é necessária e só reduz a proteção. Se quiser engravidar ou trocar de método, isso é outra conversa, feita com sua médica.</p>

      <h3>"DIU é só para quem já teve filho"</h3>
      <p>Não é verdade. O DIU pode ser usado por quem nunca engravidou. Existe DIU de cobre e DIU com hormônio, e ambos estão entre os métodos mais eficazes.</p>

      <h3>"Pílula engorda"</h3>
      <p>A resposta não é simples: algumas pessoas relatam retenção de líquido ou mudança de apetite com certos hormônios. Se algo não está bem com você, vale reavaliar o método com sua médica em vez de desistir de cuidar da saúde.</p>

      <h2>Verdades importantes</h2>
      <ul>
        <li><strong>Métodos de longa duração</strong> (DIU, implante) têm alta eficácia e exigem pouco do dia a dia;</li>
        <li><strong>Anticoncepcional não protege contra ISTs</strong> — e isso vale sempre: preservativo é insubstituível nessa função;</li>
        <li><strong>Cada método tem riscos e benefícios próprios</strong>: histórico de trombose, pressão alta, enxaqueca com aura e tabagismo, por exemplo, pesam na escolha;</li>
        <li><strong>Sangramento irregular no início</strong> pode acontecer e costuma melhorar com o tempo;</li>
        <li><strong>Você tem direito de entender</strong> cada opção antes de decidir.</li>
      </ul>

      <h2>Como decidir?</h2>
      <p>Some: eficácia, frequência de uso, efeitos colaterais que você tolera, proteção extra (DIU hormonal pode reduzir cólica e fluxo) e planos de gravidez futura. Isso é uma conversa de consulta, não de força de vontade.</p>

      <div class="aviso">Este texto é educativo e não substitui a avaliação médica. Nunca inicie ou pause um anticoncepcional por conta própria.</div>
    `
  },
  {
    id: "tpm-quando-investigar",
    imagem: "images/tpm-quando-investigar.svg",
    titulo: "TPM ou algo mais? Quando vale investigar os sintomas",
    categoria: "Ciclo menstrual",
    data: "2026-12-08",
    resumo: "Irritação, inchaço e tristeza antes da menstruação são comuns. Mas há limites que pedem avaliação.",
    tempo: "5 min de leitura",
    conteudo: `
      <p>A TPM (tensão pré-menstrual) é o conjunto de sintomas físicos e emocionais que aparece na segunda metade do ciclo, geralmente alguns dias antes da menstruação, e melhora quando ela chega. É comum: a maioria das pessoas com útero sente algo.</p>

      <h2>O que costuma fazer parte</h2>
      <ul>
        <li>Inchaço, sensibilidade nas mamas, cólica leve;</li>
        <li>Irritabilidade, cansaço, vontade de doce;</li>
        <li>Alteração de sono e de concentração.</li>
      </ul>

      <h2>Quando vale investigar</h2>
      <ul>
        <li>Os sintomas <strong>atrapalham trabalho, estudos ou relações</strong> todo mês;</li>
        <li><strong>Humor muito grave</strong> (tristeza intensa, ansiedade, raiva desproporcional) na fase pré-menstrual, com alívio depois da menstruação — isso pode ser TDPM (transtorno disfórico pré-menstrual);</li>
        <li>Dor <strong>desproporcional</strong> ou que não passa com analgésico simples — pense em endometriose;</li>
        <li>Ciclos muito irregulares, acne intensa ou pelos em excesso — pense em SOP;</li>
        <li>Sintomas que não batem com a fase do ciclo, ou que persistem o mês inteiro.</li>
      </ul>

      <h2>Por que isso importa</h2>
      <p>Hipotireoidismo, anemia, depressão e ansiedade podem se disfarçar de "TPM eterna". Um registro de sintomas por 2 a 3 ciclos (o que sentiu, quando, quanto atrapalhou) ajuda muito na consulta.</p>

      <h2>O que ajuda no dia a dia</h2>
      <ul>
        <li>Sono regular, exercício físico e menos álcool/cafeína em excesso;</li>
        <li>Organizar semanas mais pesadas fora dos dias finais do ciclo, quando possível;</li>
        <li>Conversar com sua médica: existem tratamentos eficazes quando a TPM/TDPM atrapalham de verdade.</li>
      </ul>

      <div class="aviso">Este texto é educativo e não substitui a avaliação médica.</div>
    `
  },
  {
    id: "menopausa",
    imagem: "images/menopausa.svg",
    titulo: "Menopausa: o que muda no corpo e como se preparar",
    categoria: "Menopausa",
    data: "2026-12-10",
    resumo: "Climatério, menopausa e pós-menopausa não são sinônimos. Entenda cada um e o que a ciência oferece hoje.",
    tempo: "6 min de leitura",
    conteudo: `
      <p>Primeiro, os nomes: o <strong>climatério</strong> é a fase de transição (pode durar anos); a <strong>menopausa</strong> é tecnicamente a última menstruação (12 meses sem menstruar, em média entre os 45 e 55 anos); e a <strong>pós-menopausa</strong> é o que vem depois. Cada fase tem sintomas e cuidados próprios.</p>

      <h2>O que pode mudar</h2>
      <ul>
        <li><strong>Ondas de calor</strong> e sudorese noturna;</li>
        <li>Alterações de sono, humor e libido;</li>
        <li><strong>Secura vaginal</strong> e desconforto nas relações;</li>
        <li>Ciclos irregulares antes da parada definitiva;</li>
        <li>A longo prazo: perda de massa óssea (osteoporose) e mudanças no risco cardiovascular.</li>
      </ul>

      <h2>O que a ciência oferece hoje</h2>
      <p>A <strong>terapia hormonal</strong> é eficaz para ondas de calor e alguns outros sintomas, quando indicada. Ela tem janela de tempo e benefícios/riscos individuais: histórico de câncer de mama, trombose e outros fatores mudam a indicação. Já a <strong>terapia vaginal local</strong> ajuda muito na secura. Além disso: exercício de força, cálcio e vitamina D quando preciso, sono e acompanhamento cardiológico importam em qualquer cenário.</p>

      <h2>Sinal que SEMPRE pede investigação</h2>
      <blockquote>Sangramento vaginal após a menopausa (mesmo uma gota) precisa ser avaliado por um médico.</blockquote>

      <h2>Como se preparar</h2>
      <ul>
        <li>Comece o acompanhamento antes dos sintomas ficarem difíceis;</li>
        <li>Descreva sintomas e impacto no dia a dia, sem minimizar;</li>
        <li>Pergunte sobre todas as opções (hormonal, não hormonal, hábitos);</li>
        <li>Mantenha mamografia, preventivo e densitometria conforme indicado.</li>
      </ul>

      <div class="aviso">Este texto é educativo e não substitui a avaliação médica.</div>
    `
  },
  {
    id: "hpv-vacina",
    imagem: "images/hpv-vacina.svg",
    titulo: "HPV e vacina: o que você precisa saber",
    categoria: "Prevenção",
    data: "2026-12-05",
    resumo: "O HPV é tão comum quanto pouco compreendido. O que ele causa, quem deve se vacinar e por que o preventivo importa.",
    tempo: "5 min de leitura",
    conteudo: `
      <p>O HPV (papilomavírus humano) é um grupo de vírus muito comum, transmitido principalmente por contato sexual. A maioria das infecções o corpo elimina sozinho. Alguns tipos, porém, persistem e podem causar verrugas genitais ou, com o tempo, câncer de colo do útero, ânus, boca e garganta.</p>

      <h2>A vacina</h2>
      <ul>
        <li>Protege contra os tipos de HPV mais associados a câncer e verrugas;</li>
        <li>Funciona melhor <strong>antes</strong> da exposição ao vírus, por isso é indicada na infância/adolescência — mas pode ser discutida em outras idades, com vantagem individual;</li>
        <li>Homens também se vacinam: eles transmitem e adoecem;</li>
        <li>Está disponível no SUS para faixas específicas e na rede privada.</li>
      </ul>

      <h2>Preservativo e rastreio</h2>
      <p>O preservativo reduz a transmissão, mas não elimina totalmente (o HPV se espalha pela pele de áreas não cobertas). E como a vacina não cobre todos os tipos, o <strong>preventivo (citologia) e o teste de HPV</strong> continuam essenciais na rotina da mulher.</p>

      <h2>Se apareceu verruga</h2>
      <p>Verrugas genitais têm tratamento no consultório. Procure sua médica: diagnóstico e conduta são individuais, e a maioria das pessoas se resolve bem com tratamento.</p>

      <h2>Mensagem importante</h2>
      <p>Ter HPV não é sinal de "descuido" — é uma infecção viral comum. O foco é prevenção (vacina + preservativo) e detecção precoce (exames de rotina).</p>

      <div class="aviso">Este texto é educativo e não substitui a avaliação médica.</div>
    `
  },
  {
    id: "consulta-ginecologica",
    imagem: "images/consulta-ginecologica.svg",
    titulo: "Consulta ginecológica: como se preparar e o que esperar",
    categoria: "Bem-estar",
    data: "2026-12-01",
    resumo: "Não precisa decorar nada: um checklist simples para chegar tranquila e sair com suas dúvidas respondidas.",
    tempo: "4 min de leitura",
    conteudo: `
      <p>A consulta ginecológica pode ser desconfortável só de pensar para algumas pessoas. Saber o que esperar ajuda muito — e você tem o direito de perguntar, pausar e recusar exames.</p>

      <h2>Antes da consulta</h2>
      <ul>
        <li><strong>Leve</strong>: exames antigos, lista de medicamentos (com doses) e o nome do último anticoncepcional usado;</li>
        <li><strong>Anote suas dúvidas</strong> no celular ou num papel: é comum esquecer no calor da conversa;</li>
        <li>Se for fazer o preventivo, evite, nas 48h anteriores, relação sexual, duchas e uso de cremes vaginais (segundo a orientação recebida);</li>
        <li><strong>Não precisa depilar</strong> nem fazer nada "especial": o exame é sobre saúde, não estética.</li>
      </ul>

      <h2>O que costuma acontecer</h2>
      <ul>
        <li>Conversa primeiro: queixa, histórico, ciclo, vida sexual se você quiser falar;</li>
        <li>Exame físico (mamas, abdômen) e exame ginecológico <strong>se houver indicação</strong> e consentimento;</li>
        <li>Exames solicitados com explicação do porquê de cada um.</li>
      </ul>

      <h2>Seus direitos</h2>
      <ul>
        <li>Pedir <strong>acompanhante</strong> ou alguém de confiança na sala;</li>
        <li>Pedir que a médica explique cada passo antes de fazer;</li>
        <li>Recusar qualquer exame e entender as consequências da recusa;</li>
        <li>Confidencialidade: o que você fala ali fica ali.</li>
      </ul>

      <h2>Na saída</h2>
      <p>Antes de ir embora, confirme: o que eu tenho que fazer agora? Que exames foram pedidos e por quê? Quando volto? Se algo não ficou claro, pergunte de novo — é parte do trabalho dela responder.</p>

      <div class="aviso">Este texto é educativo e não substitui a avaliação médica.</div>
    `
  }
];
