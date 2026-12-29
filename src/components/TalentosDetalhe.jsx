import React from 'react';

const NOMES = {
  humano: 'Humano',
  asura: 'Asura',
  charr: 'Charr',
  animus: 'Animus',
  kodan: 'Kodan',
  sylvari: 'Sylvari',
  norn: 'Norn',
  skritt: 'Skritt',
  drakan: 'Drakan',
  quaggan: 'Quaggan',
  hylek: 'Hylek',
  magnus: 'Magnus',
  oficiais: 'Oficiais',
};

function Stats({ tamanho, idade, pv, habilidades, idiomas, deslocamento }) {
  return (
    <table className="tabela-stats">
      <tbody>
        <tr><td><strong>Tamanho</strong></td><td>{tamanho}</td><td><strong>Idade</strong></td><td>{idade}</td></tr>
        <tr><td><strong>Pontos de Vida</strong></td><td>{pv}</td><td><strong>Deslocamento</strong></td><td>{deslocamento}</td></tr>
        <tr><td><strong>Habilidades</strong></td><td colSpan={3}>{habilidades}</td></tr>
        <tr><td><strong>Idiomas</strong></td><td colSpan={3}>{idiomas}</td></tr>
      </tbody>
    </table>
  );
}

function Humano() {
  return <>
    <Stats tamanho="1,50–2,00m (Médio)" idade="50–90 anos" pv="8" habilidades="2 escolhidas livremente" idiomas="Tyrian + Metade do Modificador de Inteligência (arredondado para cima)" deslocamento="7,5m (25 pés)" />

    <h2>🎲 Habilidades</h2>

    <HabilidadeCard titulo="Improvisação" img="https://i.imgur.com/KYubu3P.png" placeholder="🧑🏻">
      <p><strong>Descrição.</strong> A determinação humana não depende de favores divinos nem de herança arcana. Ela nasce das preparações, da disciplina e da vontade de estar sempre pronto para o inesperado.</p>
      <p><strong>Efeito.</strong> Durante suas preparações diárias, você recebe <strong>1 Ponto Heroico</strong>, que dura até o início das suas próximas preparações diárias. Se não for gasto até lá, é perdido. Ao gastar um Ponto Heroico para rerrolar um teste, adicione <strong>+1 de bônus de circunstância</strong> ao resultado final.</p>
    </HabilidadeCard>

    <HabilidadeCard titulo="Espírito Cooperativo" img="https://i.imgur.com/WNFaIhY.png" placeholder="🧑🏻">
      <p><strong>Descrição.</strong> Poucos povos compreendem o poder da cooperação como os humanos. A capacidade de elevar um aliado no momento certo, com uma palavra, um gesto ou um desvio calculado, é parte do que torna a humanidade tão difícil de derrotar.</p>
      <p><em>Frequência: Uma vez por dia.</em></p>
      <p><strong>Efeito.</strong> Quando você usa a ação <strong>Auxiliar (Aid)</strong> em um teste de perícia ou ataque, você pode realizar a atividade com <strong>1 nível de sucesso superior</strong>. Uma vez por dia, você pode gastar 1 Ponto Heroico para recuperar o uso desta habilidade.</p>
    </HabilidadeCard>

    <details className="talentos-ancestralidade">
      <summary>📀 Talentos de Ancestralidade Independentes</summary>
      <div className="talentos-corpo">
        <TalentosNiveis>
          {{
            1: <>
              <TalentoCard
                titulo="Potencial Multifacetado"
                tags="Humano · Versatilidade"
                img="https://i.imgur.com/6YdgdZU.png"
                descricao="Você nunca se contentou em ser bom em uma única coisa. Da forja ao mercado, da estrada à corte, você absorve um pouco de cada ofício que cruza seu caminho, moldando uma competência ampla que poucos conseguem igualar."
                efeito={<p>Você se torna <strong>Trained</strong> em duas perícias à sua escolha. Além disso, você recebe um <strong>General Feat de 1° nível</strong>, desde que atenda aos pré-requisitos.</p>}
              />
              <TalentoCard
                titulo="Potencial Cosmopolita"
                tags="Humano · Linguístico"
                img="https://i.imgur.com/5kD6k7H.png"
                descricao="Sua ambição não se limita à sua terra natal. Você busca aperfeiçoar seu ofício enquanto absorve os costumes e as línguas de todos que encontra pelo caminho, tornando-se tão fluente em seu chamado quanto em conversa."
                efeito={<p>Você aprende <strong>dois idiomas adicionais</strong> à sua escolha. Além disso, você recebe um <strong>Talento de Classe de 1° nível adicional</strong> da sua classe, desde que atenda aos pré-requisitos.</p>}
              />
              <TalentoCard
                titulo="Elo de Confiança"
                tags="Humano · Suporte"
                img="https://i.imgur.com/ojKGCti.png"
                descricao="Você não enxerga seus aliados como peças isoladas, mas como extensões da mesma vontade humana de superar tudo em conjunto. Quando escolhe alguém para proteger, sua atenção se torna total, e nada o distrai desse propósito até que a ajuda seja prestada."
                efeito={<>
                  <p><em>Frequência: Uma vez por cena (combate, exploração, negociação, ou qualquer outra situação que o Mestre considere uma cena).</em></p>
                  <p>No início de uma cena, como uma <strong>ação livre com o traço Concentração</strong>, você escolhe um aliado para prestar atenção. Enquanto estiver focado dessa forma, você não pode usar Auxiliar (Aid) em nenhum outro aliado, e ainda precisa estar em uma posição plausível para ajudar o aliado escolhido. Esse foco permite que você use a reação de Auxiliar nesse aliado mesmo sem ter especificado previamente como estava se preparando para ajudar, e você recebe um <strong>bônus de circunstância de +4</strong> no seu teste de Auxiliar realizado dessa forma. Assim que você usa a reação no aliado escolhido, seja qual for o resultado, a atenção termina.</p>
                </>}
              />
              <TalentoCard
                titulo="Resiliência e União"
                tags="Humano · Mental"
                img="https://i.imgur.com/iQcmOZY.png"
                descricao="Você é o pilar que sustenta a coragem do grupo. Sua mera presença e suas palavras de ordem impedem que o desespero se instale no coração de seus aliados."
                efeito={<>
                  <p>Você recebe um <strong>bônus de status de +1</strong> em testes de resistência contra efeitos de Medo e contra efeitos com o traço Sanidade. Ademais, você ganha a seguinte habilidade:</p>
                  <p><strong>Grito de Solidariedade</strong> (Reação) [Auditório] [Linguístico]<br />
                  <em>Frequência: Uma vez a cada 1 hora.</em><br />
                  <em>Gatilho: Você ou um aliado dentro de uma emanação de 30 pés é alvo de um efeito com o traço Medo ou Sanidade.</em><br />
                  Você solta um grito de encorajamento ou uma ordem direta. Você e todos os aliados na área recebem um <strong>bônus de circunstância de +1</strong> no teste de resistência contra o efeito gatilho.</p>
                </>}
              />
              <TalentoCard
                titulo="Improviso Talentoso"
                tags="Humano · Reação"
                img="https://i.imgur.com/TPZOrSW.png"
                descricao="A versatilidade humana permite que você tente tarefas mesmo sem treinamento formal, confiando em criatividade e experiência de vida."
                efeito={<>
                  <p>(Reação)<br />
                  <em>Frequência: 1 vez por dia. Você pode gastar 1 Ponto Heroico para recuperar o uso desta habilidade.</em><br />
                  <em>Gatilho: Você está prestes a realizar um teste com uma perícia (que não seja Lore) na qual não possui treinamento.</em></p>
                  <p>Você trata sua proficiência como <strong>Trained</strong> para esse teste.</p>
                  <p><strong>Nota:</strong> Esta habilidade não pode ser usada em atividades de longo prazo ou de Downtime (como Pesquisa, Artesanato, Ganhar Dinheiro ao longo de vários dias, etc.), já que essas tarefas permitiriam reutilizá-la repetidas vezes sobre o mesmo teste. Ela serve apenas para testes pontuais, de uma única rolagem.</p>
                </>}
              />
              <TalentoCard
                titulo="Vontade Emprestada"
                tags="Humano · Reação"
                img="https://i.imgur.com/Qz4nTtf.png"
                descricao="Sua determinação não se esgota em você mesmo. No instante exato em que um companheiro hesita ou falha, você empresta a ele um pedaço da sua própria vontade, e por um momento a sorte dele se torna a sua."
                efeito={<>
                  <p>(Reação)<br />
                  <em>Gatilho: Um aliado falha em um teste de resistência ou de perícia enquanto você está adjacente a ele, ou um aliado erra um Strike contra um inimigo ao qual você está adjacente.</em></p>
                  <p>Você gasta <strong>1 Ponto Heroico</strong>. O aliado rerrola o teste ou ataque que disparou esta reação e recebe um <strong>bônus de circunstância de +1</strong> ao novo resultado.</p>
                  <p>Uma vez por dia, se o aliado obtiver um acerto crítico no resultado da rerrolagem concedida por este talento, você recupera 1 Ponto Heroico.</p>
                </>}
              />
              <TalentoCard
                titulo="Vanguarda Instintiva"
                tags="Humano · Combate"
                img="https://i.imgur.com/HsAIz86.png"
                descricao="O perigo desperta em você um arranque que poucos conseguem acompanhar. Antes que os outros sequer compreendam o que acontece, você já está em movimento, golpeando, avançando, agindo enquanto o resto ainda hesita."
                efeito={<>
                  <p>Você recebe um <strong>bônus de circunstância de +2</strong> em testes de iniciativa.</p>
                  <p>Além disso, no seu primeiro turno em um combate, você pode gastar <strong>1 Ponto Heroico</strong> para ficar <strong>Quickened</strong>. Você só pode usar a ação adicional desse Quickened para realizar uma ação de Strike, Stride, Step ou Interact.</p>
                </>}
              />
              <TalentoCard
                titulo="Têmpera Inabalável"
                tags="Humano · Vitalidade"
                img="https://i.imgur.com/TWKf0JW.png"
                descricao="Há em você uma teimosia física que beira o sobrenatural. Onde outros desabam, você apenas range os dentes e segue de pé, sustentado por um vigor bruto que se recusa a ceder."
                efeito={<p>Você aumenta seus <strong>Pontos de Vida máximos em 1</strong> para cada nível que possuir. Além disso, você recebe um <strong>bônus de status de +1</strong> em testes de resistência de Fortitude contra efeitos com o traço Doença ou Vitalidade.</p>}
              />
              <TalentoCard
                titulo="Crônica dos Mil Caminhos"
                tags="Humano · Social"
                img="https://i.imgur.com/59NP4FV.png"
                descricao="Cada vila, cada porto, cada cidade murada deixou uma página em sua memória. Você já viu tantos lugares que os reconhece quase de relance: o jeito como as pessoas se cumprimentam, a quem baixam os olhos, qual nome sussurram em prece. Onde os outros veem estranhos, você lê uma comunidade inteira."
                efeito={<>
                  <p><em>Pré-requisito: Treinado em Sociedade.</em></p>
                  <p><em>Frequência: Uma vez por dia, e apenas uma vez por assentamento. No caso de cidades grandes ou capitais, o Mestre pode permitir o uso mais de uma vez, desde que em bairros ou distritos diferentes.</em></p>
                  <p>Ao adentrar um novo assentamento habitado, você pode observá-lo e circular por ele durante <strong>1 hora</strong>. Ao final, realize um teste de <strong>Sociedade</strong>. Este teste é sempre resolvido com um grau de sucesso superior ao obtido.</p>
                  <ul>
                    <li><strong>Sucesso Crítico:</strong> Como o Sucesso, e você ainda pode fazer ao Mestre duas perguntas adicionais sobre a comunidade, que ele responde com aquilo que seu personagem conseguiria razoavelmente inferir após uma hora de observação atenta.</li>
                    <li><strong>Sucesso:</strong> Como a Falha, e você também identifica a divindade mais cultuada, a principal autoridade local, e um Anathema e um Edito da comunidade.</li>
                    <li><strong>Falha:</strong> Você identifica o idioma e a ancestralidade predominantes da comunidade.</li>
                  </ul>
                </>}
              />
              <TalentoCard
                titulo="Memória Afetiva"
                tags="Humano · Mental"
                img="https://i.imgur.com/TGql2Zg.png"
                descricao="A vida humana é curta, e talvez por isso cada rosto, cada despedida e cada vitória pese tanto. Você carrega suas lembranças mais preciosas como brasas guardadas no peito: elas o aquecem em silêncio durante a jornada, e, quando você mais precisa, pode soprá-las até virarem chama."
                efeito={<>
                  <p>Você designa <strong>3 Memórias Afetivas</strong>, momentos significativos vividos durante a campanha ou que façam parte da sua história pessoal na Lore. A ideia e a narrativa de cada memória cabem a você; o que define sua mecânica é a temática do momento, encaixada em uma das três naturezas abaixo.</p>
                  <p>Durante suas preparações diárias, você ativa uma de suas Memórias Afetivas, ganhando seu efeito passivo até as próximas preparações. A qualquer momento, você pode reviver intensamente essa memória para usar seu efeito ativo; ao fazê-lo, a memória se esvai e você perde o efeito passivo pelo resto do dia.</p>
                  <p>Uma Memória Afetiva ativada não pode ser ativada novamente até que todas as suas três memórias tenham sido usadas. Após um ciclo completo, o Mestre pode pedir que você designe novas memórias para continuar utilizando este talento.</p>
                  <p><strong>Memória de Movimento</strong> (uma fuga, uma perseguição, uma corrida que importou)</p>
                  <ul>
                    <li><strong>Passivo:</strong> Você recebe +5 pés de Velocidade.</li>
                    <li><strong>Ativo:</strong> Com uma ação, você realiza dois Strides e ignora terreno difícil durante esse movimento.</li>
                  </ul>
                  <p><strong>Memória de Conflito</strong> (uma batalha, uma perda, um instante de coragem)</p>
                  <ul>
                    <li><strong>Passivo:</strong> Para cada nível de penalidade de Ataque Múltiplo (MAP) que você tiver acumulado, você recebe +1 em jogadas de ataque e +1 no dano.</li>
                    <li><strong>Ativo:</strong> Após realizar um Strike, você gasta 2 ações para realizar dois ataques adicionais. Ambos usam um MAP de 2, independentemente de quantos ataques você já tenha feito no turno.</li>
                  </ul>
                  <p><strong>Memória de Vínculo</strong> (um laço, um reencontro, alguém que ainda importa)</p>
                  <ul>
                    <li><strong>Passivo:</strong> O bônus de circunstância concedido ao gastar um Ponto Heroico para rerrolar aumenta de +1 para +2.</li>
                    <li><strong>Ativo:</strong> Você imediatamente ganha 1 Ponto Heroico, que dura até as suas próximas preparações diárias.</li>
                  </ul>
                </>}
              />
              <TalentoCard
                titulo="Fôlego Arcano"
                tags="Humano · Arcano"
                img="https://i.imgur.com/aeYEulO.png"
                descricao="Onde um conjurador comum aceitaria que a fonte secou, você se recusa. Por pura teimosia, você mergulha fundo e arranca da exaustão uma última fagulha de poder, como quem puxa um fôlego que já não deveria ter."
                efeito={<>
                  <p><em>Pré-requisito: Capaz de conjurar magias.</em></p>
                  <p><em>Frequência: Uma vez por dia.</em></p>
                  <p>Gastando <strong>1 ação</strong> e <strong>1 Ponto Heroico</strong>, você recupera um <strong>espaço de magia de 1º nível</strong> que já tenha utilizado, ou, se for um conjurador preparado, recupera uma <strong>magia preparada de 1º nível</strong> que já tenha conjurado neste dia. A magia recuperada é automaticamente <strong>Heightened em 1 nível</strong> (tornando-se efetivamente uma magia de 2º nível), desde que você seja capaz de conjurá-la dessa forma.</p>
                </>}
              />
            </>,
            5: <>
              <TalentoCard
                titulo="Potencial Consolidado"
                tags="Humano · Versatilidade"
                img="https://i.imgur.com/fiJunlP.png"
                descricao="O potencial que um dia foi apenas promessa agora se firmou em maestria. Anos de prática, estrada e convívio consolidaram em você uma competência que poucos alcançam, e uma fluência que atravessa fronteiras."
                efeito={<p>Você recebe um <strong>Talento de Classe de 3° nível adicional</strong> da sua classe, desde que atenda aos pré-requisitos. Além disso, você se torna <strong>Expert</strong> em uma perícia na qual já seja Treinado, e aprende um <strong>idioma adicional</strong> à sua escolha.</p>}
              />
              <TalentoCard
                titulo="Arranque Resiliente"
                tags="Humano · Combate"
                img="https://i.imgur.com/8EqZKMz.png"
                descricao="Você não apenas reage mais rápido que os outros: você entra na luta blindado pela própria prontidão. O mesmo ímpeto que o coloca à frente também o mantém de pé quando os primeiros golpes chegam."
                efeito={<>
                  <p><em>Pré-requisito: Vanguarda Instintiva.</em></p>
                  <p><em>Frequência: Uma vez a cada 1 hora.</em></p>
                  <p>Sempre que você rola iniciativa no início de um combate, você recebe <strong>Pontos de Vida Temporários</strong> iguais ao seu nível. Esses Pontos de Vida Temporários duram até o final da primeira rodada de combate.</p>
                  <p>Se você utilizar o Quickened concedido por Vanguarda Instintiva nesse combate, esses Pontos de Vida Temporários são <strong>dobrados</strong> (igual ao dobro do seu nível) e passam a durar até o final do combate ou até serem consumidos.</p>
                </>}
              />
              <TalentoCard
                titulo="Fonte Inesgotável"
                tags="Humano · Versatilidade"
                img="https://i.imgur.com/EG3AHbW.png"
                descricao="A sorte que outros esperam encontrar, você aprendeu a carregar consigo. Sua reserva de vontade heroica transbordou os limites que prendem os mortais comuns."
                efeito={<p>Ao final de suas preparações diárias, você ganha <strong>1 Ponto Heroico adicional</strong> (além do concedido pela Improvisação). Ademais, o limite máximo de Pontos Heroicos que você pode acumular aumenta de <strong>3 para 4</strong>.</p>}
              />
              <TalentoCard
                titulo="Virada ao Acaso"
                tags="Humano · Reação"
                img="https://i.imgur.com/OO1VORY.png"
                descricao="No instante entre o golpe e o impacto, algo em você torce a realidade a seu favor. A lâmina desliza um triz para o lado, a flecha perde o curso, e o preço disso é o breve desequilíbrio de quem forçou a própria sorte."
                efeito={<>
                  <p>(Reação)<br />
                  <em>Frequência: Uma vez por dia. Você pode gastar 1 Ponto Heroico para recuperar o uso desta habilidade.</em><br />
                  <em>Gatilho: Você é alvo de uma jogada de ataque de um inimigo.</em></p>
                  <p>Você força a sorte contra o ataque. O inimigo resolve essa jogada de ataque com um <strong>grau de sucesso inferior</strong> (um acerto crítico vira acerto, um acerto vira erro, e assim por diante).</p>
                  <p>Após usar esta reação, você fica <strong>Desajeitado 1 (Clumsy 1)</strong>. Este Desajeitado dura indefinidamente até que você gaste 1 ação para retomar o equilíbrio e removê-lo. Se, mesmo com o grau reduzido, o ataque ainda acertar você, o preço é maior: você fica <strong>Desajeitado 2 (Clumsy 2)</strong> e precisa gastar 2 ações para retomar o equilíbrio (que podem ser fracionadas). Você não pode usar esta reação novamente enquanto estiver Desajeitado por ela.</p>
                </>}
              />
              <TalentoCard
                titulo="Laços de Passagem"
                tags="Humano · Social"
                img="https://i.imgur.com/VmjTk0l.png"
                descricao="Não basta ler uma comunidade de fora: você sabe entrar nela. Um nome citado no lugar certo, um sotaque reconhecido, um costume respeitado, e portas que permaneceriam fechadas se abrem para você."
                efeito={<>
                  <p><em>Pré-requisito: Crônica dos Mil Caminhos.</em></p>
                  <p>Você se torna <strong>Expert em Sociedade</strong> (ou, se já for Expert, em outra perícia relacionada na qual seja Treinado). Além disso, ao adentrar um novo assentamento habitado, você pode passar 1 hora circulando por ele e realizar um teste de Sociedade. Você pode utilizar esta análise simultaneamente a Crônica dos Mil Caminhos e Estranho em Lugar Nenhum. Nesse caso, passe apenas 1 hora analisando o assentamento, realize um único teste e aplique o mesmo grau de sucesso separadamente aos efeitos de cada talento utilizado. O teste é sempre resolvido com um grau de sucesso superior ao obtido, mas essa melhoria ocorre apenas uma vez, independentemente da quantidade de talentos utilizados. Cada talento utilizado consome sua própria frequência. A frequência de Laços de Passagem é de uma vez por dia, e apenas uma vez por assentamento (no caso de cidades grandes ou capitais, o Mestre pode permitir o uso mais de uma vez, em bairros ou distritos diferentes).</p>
                  <ul>
                    <li><strong>Sucesso Crítico:</strong> Como o Sucesso, e você possui outro indivíduo com atitude Prestativa (Helpful) no assentamento, possivelmente disposto a ajudar ou fornecer informações.</li>
                    <li><strong>Sucesso:</strong> Como a Falha, e você possui um indivíduo com atitude Amigável (Friendly) no assentamento, possivelmente disposto a negociar ajuda ou informações.</li>
                    <li><strong>Falha:</strong> Você sabe o nome e a temática de uma instituição ou organização deste assentamento.</li>
                  </ul>
                </>}
              />
              <TalentoCard
                titulo="Deixa e Golpe"
                tags="Humano · Suporte"
                img="https://i.imgur.com/iCWJXEG.png"
                descricao="Prestar atenção em um aliado deixou de ser apenas cuidado: virou oportunidade. Você acompanha cada movimento dele com tamanha sintonia que, no instante em que ele abre uma brecha na defesa inimiga, você já está lá para aproveitá-la."
                efeito={<>
                  <p><em>Pré-requisito: Elo de Confiança.</em></p>
                  <p><em>Frequência: Uma vez por encontro.</em> Com 2 ações, quando sua atenção sobre um aliado termina (por Elo de Confiança), você pode imediatamente reestabelecer a atenção sobre outro aliado.</p>
                  <p>Além disso, enquanto estiver prestando atenção em um aliado (por Elo de Confiança), você tem acesso às duas opções de reação a seguir. Cada uma pode ser usada uma vez por atenção, e usá-las não encerra sua atenção sobre o aliado.</p>
                  <p><strong>Golpe em Uníssono</strong> (Reação)<br />
                  <em>Gatilho: Um aliado em quem você está prestando atenção obtém um acerto crítico em um Strike corpo a corpo.</em><br />
                  Você realiza imediatamente um Strike corpo a corpo contra o mesmo inimigo.</p>
                  <p><strong>Eco Feiticeiro</strong> (Reação)<br />
                  <em>Gatilho: Um aliado adjacente em quem você está prestando atenção, por meio de uma magia, faz com que um inimigo falhe criticamente em um teste de resistência.</em><br />
                  Você imediatamente conjura um truque (cantrip) com tempo de conjuração de até 2 ações contra esse inimigo. Após usar esta reação, você fica <strong>Lento 1 (Slowed 1)</strong> no seu próximo turno.</p>
                </>}
              />
              <TalentoCard
                titulo="Poço Arcano"
                tags="Humano · Arcano"
                img="https://i.imgur.com/9oR4r6C.png"
                descricao="A fonte que você um dia arranhou com esforço revelou-se um poço fundo, e você aprendeu a mergulhar mais longe nele. Cada gole que traz de volta arde com mais força que o anterior."
                efeito={<>
                  <p><em>Pré-requisito: Fôlego Arcano.</em></p>
                  <p><em>Frequência: Uma vez por dia.</em></p>
                  <p>A recuperação de um espaço de magia de 1º nível concedida por Fôlego Arcano não exige mais o gasto de um <strong>Ponto Heroico</strong>.</p>
                  <p>(1 Ação) Você gasta <strong>1 Ponto Heroico</strong>, recuperando um <strong>espaço de magia de 2º nível</strong> que já tenha utilizado (ou, se for um conjurador preparado, uma magia preparada de 2º nível que já tenha conjurado neste dia).</p>
                  <p>Ademais, sempre que utilizar a recuperação tanto do Poço Arcano quanto do Fôlego Arcano, você recebe um <strong>bônus de circunstância de +1</strong> em jogadas de ataque com magia e a CD de suas magias aumenta em 1 até o final do turno.</p>
                </>}
              />
            </>,
            9: <>
              <TalentoCard
                titulo="Momento Decisivo"
                img="https://i.imgur.com/Qltm6gF.jpeg"
                tags="Humano · Fortuna"
                descricao="Há instantes em que sorte e talento deixam de importar. Diante do golpe que decidiria tudo, sua vontade se impõe ao medo, à dor e ao próprio acaso."
                efeito={<>
                  <p><strong>(Ação Livre)</strong> [Fortune]<br />
                  <em>Frequência: Uma vez. Você recupera o uso durante suas Preparações Diárias.</em><br />
                  <em>Gatilho: Você está prestes a realizar um teste de resistência.</em><br />
                  Você gasta <strong>1 Ponto Heroico</strong>. Se a fonte do teste possuir nível igual ou inferior ao seu nível +2, você não realiza o teste e obtém automaticamente um <strong>Sucesso</strong>. Se a fonte possuir nível igual ou superior ao seu nível +3, realize o teste normalmente; caso obtenha uma Falha Crítica ou Falha, melhore o resultado em um grau. Um Sucesso ou Sucesso Crítico não é alterado. Para determinar o nível da fonte, utilize o nível da criatura, perigo ou item responsável pelo efeito. Caso ela não possua um nível definido, o Mestre determina qual parte deste talento se aplica.</p>
                  <p>Uma vez entre suas Preparações Diárias, caso já tenha utilizado Momento Decisivo, quando obtiver um <strong>Sucesso Crítico</strong> em um teste de resistência provocado por uma criatura inimiga de nível igual ou superior ao seu nível +2, você recupera o uso deste talento.</p>
                </>}
              />
              <TalentoCard
                titulo="Centelha Compartilhada"
                img="https://i.imgur.com/jBrZEeO.jpeg"
                tags="Humano · Suporte"
                descricao="Durante as horas silenciosas antes da jornada, você deposita em um companheiro parte da vontade que o mantém de pé. Quando a sorte vacila, essa centelha desperta e o impulsiona adiante."
                efeito={<>
                  <p>Durante suas <strong>Preparações Diárias</strong>, escolha um aliado presente. Ele recebe <strong>1 Ponto Heroico</strong>, respeitando seu limite máximo. Esse ponto dura até o início de suas próximas Preparações Diárias e é perdido caso não seja utilizado.</p>
                  <p>Quando o aliado gasta esse Ponto Heroico para rerrolar um teste, ele recebe o mesmo bônus de circunstância que sua habilidade Improvisação concederia ao resultado final. Caso também possua Improvisação, utiliza o maior dos dois bônus, sem acumulá-los. Uma criatura não pode possuir mais de 1 Ponto Heroico concedido por Centelha Compartilhada ao mesmo tempo, independentemente da fonte.</p>
                </>}
              />
              <TalentoCard
                titulo="Potencial Adaptável"
                img="https://i.imgur.com/AyJWV61.jpeg"
                tags="Humano · Versatilidade"
                descricao="A versatilidade humana não nasce de dominar todas as técnicas ao mesmo tempo, mas de reconhecer qual delas será necessária. A cada novo dia, você reorganiza experiências, hábitos e ensinamentos para se preparar exatamente para os desafios que o aguardam."
                efeito={<>
                  <p>Durante suas <strong>Preparações Diárias</strong>, escolha um <strong>Talento Geral de até 3° nível</strong> ou um <strong>Talento de Perícia de até 7° nível</strong> ao qual você tenha acesso e cujos pré-requisitos cumpra independentemente deste talento. Você recebe o talento escolhido até o início de suas próximas Preparações Diárias, realizando nesse momento quaisquer escolhas exigidas por ele. Todas as escolhas e benefícios concedidos diretamente pelo talento terminam quando você o perde.</p>
                  <p><strong>Restrições.</strong> O talento escolhido:</p>
                  <ul>
                    <li>Não pode possuir o traço Arquétipo.</li>
                    <li>Não pode conceder outro talento, fórmulas, pet, familiar, companheiro animal ou vínculo permanente.</li>
                    <li>Não pode torná-lo Treinado nem aumentar diretamente seu grau de proficiência em uma perícia ou Lore.</li>
                    <li>Não pode ser utilizado para cumprir os pré-requisitos de outro talento ou opção de personagem.</li>
                    <li>Não pode ser utilizado em atividades de Downtime.</li>
                    <li>Não pode ser utilizado para adquirir permanentemente uma magia, criatura, treinamento ou outra opção de personagem.</li>
                    <li>Não pode produzir um efeito cuja duração ultrapasse suas próximas Preparações Diárias.</li>
                  </ul>
                  <p>Efeitos instantâneos já resolvidos não são revertidos quando você perde o talento. Perder e escolher novamente o mesmo talento não recupera usos nem encerra imunidades antes do momento em que isso ocorreria normalmente.</p>
                </>}
              />
              <TalentoCard
                titulo="Mestre do Improviso"
                img="https://i.imgur.com/GTCAW6m.jpeg"
                tags="Humano · Perícia"
                descricao="Para você, improvisar deixou de ser uma tentativa desesperada e se tornou uma demonstração de verdadeira competência. Mesmo diante de uma tarefa completamente desconhecida, sua experiência permite reproduzir por instinto técnicas que outros levaram anos para dominar."
                efeito={<>
                  <p><em>Pré-requisitos: Improviso Talentoso; Master em pelo menos uma perícia.</em></p>
                  <p>Você pode utilizar <strong>Improviso Talentoso duas vezes</strong> entre suas Preparações Diárias, em vez de uma. Sempre que gastar <strong>1 Ponto Heroico</strong> para recuperar o uso de Improviso Talentoso, você recupera apenas um desses usos.</p>
                  <p>Uma vez entre suas Preparações Diárias, ao utilizar Improviso Talentoso, você pode tratar seu grau de proficiência como <strong>Master</strong>, em vez de Trained, para o teste que acionou a reação. Isso permite realizar uma ação que exija um grau de proficiência de até Master. Recuperar um uso de Improviso Talentoso não recupera este aprimoramento. Todas as limitações de Improviso Talentoso continuam se aplicando a estes usos.</p>
                </>}
              />
              <TalentoCard
                titulo="Entrada Triunfal"
                img="https://i.imgur.com/NhEEt6W.jpeg"
                tags="Humano · Presença"
                descricao="Você sabe transformar sua chegada no momento que redefine uma cena. Seja por meio de uma aparição heroica, uma ameaça incontestável ou uma ordem dada no instante perfeito, sua presença concede aos aliados a certeza de que a vitória ainda é possível e faz os inimigos hesitarem."
                efeito={<>
                  <p><strong>Entrada Triunfal (Ação Livre)</strong><br />
                  <em>Frequência: Uma vez. Você recupera o uso durante suas Preparações Diárias.</em><br />
                  <em>Gatilho: Você rola iniciativa.</em><br />
                  <em>Requisito: Pelo menos uma outra criatura consegue perceber você.</em></p>
                  <p>Escolha uma das entradas abaixo. Entrada Triunfal recebe os traços indicados pela opção escolhida.</p>
                  <ul>
                    <li><strong>Entrada Inspiradora</strong> [Visual] [Emotion] [Mental]<br />
                    Escolha até <strong>3 aliados</strong> a até 30 pés que possam vê-lo. Eles recebem Pontos de Vida Temporários iguais à metade do seu nível, arredondada para cima, que duram até o final da primeira rodada do combate. Ao gastar <strong>1 Ponto Heroico</strong>, você também recebe esses Pontos de Vida Temporários e todas as criaturas afetadas recebem +1 de bônus de status em seu primeiro Strike realizado durante a primeira rodada.</li>
                    <li><strong>Entrada Imponente</strong> [Auditory] [Emotion] [Mental]<br />
                    Escolha <strong>1 inimigo</strong> a até 30 pés que possa ouvi-lo. Até o final da primeira rodada do combate, esse inimigo não pode utilizar reações. Ao gastar <strong>1 Ponto Heroico</strong>, escolha um segundo inimigo válido. Ele sofre o mesmo efeito e ambos recebem uma penalidade de circunstância de 5 pés em todas as suas Velocidades até o final da primeira rodada.</li>
                    <li><strong>Entrada Decisiva</strong> [Mental]<br />
                    Escolha até <strong>2 aliados</strong> a até 30 pés que possam perceber sua presença. Cada aliado pode utilizar sua reação para realizar imediatamente um Step. Ao gastar <strong>1 Ponto Heroico</strong>, você também pode utilizar sua reação para realizar esse Step, e todos os Steps concedidos por esta entrada podem percorrer até 10 pés, em vez de 5 pés, seguindo as demais regras de Step.</li>
                  </ul>
                  <p>Sempre que gastar <strong>1 Ponto Heroico</strong> para aprimorar uma das opções de Entrada Triunfal, você recupera o uso deste talento após resolver seus efeitos. Cada uma das três entradas só pode ser escolhida uma vez entre suas Preparações Diárias, mesmo que você recupere o uso de Entrada Triunfal.</p>
                </>}
              />
              <TalentoCard
                titulo="Estranho em Lugar Nenhum"
                img="https://i.imgur.com/Yk7SBeA.jpeg"
                tags="Humano · Social"
                descricao="Nenhum lugar permanece estranho para você por muito tempo. Depois de observar o movimento das ruas, os hábitos dos moradores e as portas pelas quais cada pessoa entra, você encontra um espaço capaz de acolhê-lo como se já fizesse parte daquela comunidade."
                efeito={<>
                  <p><em>Pré-requisito: Laços de Passagem.</em></p>
                  <p>Você se torna <strong>Master em Sociedade</strong> ou, se já for Master, em outra perícia relacionada na qual seja Expert.</p>
                  <p><em>Frequência: Uma vez por dia, e apenas uma vez por assentamento. No caso de cidades grandes ou capitais, o Mestre pode permitir o uso mais de uma vez, desde que em bairros ou distritos diferentes.</em></p>
                  <p>Ao adentrar um novo assentamento habitado, você pode passar <strong>1 hora</strong> circulando por ele e realizar um teste de Sociedade. Você pode utilizar esta análise simultaneamente a Crônica dos Mil Caminhos e Laços de Passagem. Nesse caso, realize um único teste e aplique o mesmo grau de sucesso separadamente aos efeitos de cada talento utilizado. O teste é sempre resolvido com um grau de sucesso superior ao obtido, mas essa melhoria ocorre apenas uma vez, independentemente da quantidade de talentos utilizados. Cada talento utilizado consome sua própria frequência.</p>
                  <p>Antes do teste, escolha um tipo de <strong>Ponto de Apoio</strong>, como Abrigo, Arquivo, Oficina, Entreposto, Santuário ou Loja. O Mestre determina quais tipos existem naquele local, podendo restringir, substituir ou ampliar as opções de acordo com o porte, a pluralidade e a riqueza do assentamento, mas deve oferecer ao menos uma opção adequada. Após sua escolha, o Mestre determina qual é o estabelecimento ou espaço específico encontrado.</p>
                  <ul>
                    <li><strong>Falha:</strong> Você identifica o Ponto de Apoio e pode frequentá-lo nas mesmas condições oferecidas ao público, respeitando seus horários, pagamentos e exigências habituais.</li>
                    <li><strong>Sucesso:</strong> Como a Falha, mas, enquanto permanecer no assentamento, você possui acesso privilegiado às áreas, instalações e recursos do Ponto de Apoio normalmente reservados a membros, funcionários ou pessoas de confiança. Você pode estender esse acesso a até cinco aliados que o acompanhem e não precisa realizar testes apenas para entrar ou utilizar essas instalações.</li>
                    <li><strong>Sucesso Crítico:</strong> Como o Sucesso, mas você recebe uma chave, credencial, símbolo, senha ou permissão equivalente que lhe concede acesso permanente ao Ponto de Apoio. Você pode utilizá-lo como uma base de operações e mantém esse acesso em visitas futuras. Ele só pode ser perdido se você trair deliberadamente a confiança recebida ou se uma mudança importante na história tornar o local indisponível.</li>
                  </ul>
                  <p>Esse acesso não concede propriedade sobre o local nem torna gratuitas suas mercadorias, materiais, tratamentos, transportes ou serviços profissionais. Custos e testes relacionados ao uso efetivo de seus recursos ainda são resolvidos normalmente.</p>
                </>}
              />
              <TalentoCard
                titulo="Confluência Mágica"
                img="https://i.imgur.com/hklMtSm.jpeg"
                tags="Humano · Arcano"
                descricao="Você mergulhou tão profundamente em sua própria fonte de magia que encontrou correntes que jamais deveriam alcançá-lo. Por um breve instante, sua vontade atravessa as fronteiras entre as tradições e dá forma a um poder completamente alheio aos seus estudos."
                efeito={<>
                  <p><em>Pré-requisito: Poço Arcano.</em></p>
                  <p><em>Frequência: Uma vez. Você recupera o uso durante suas Preparações Diárias.</em></p>
                  <p>A recuperação de um espaço de magia ou magia preparada de 2º nível concedida por Poço Arcano não exige mais o gasto de um <strong>Ponto Heroico</strong>.</p>
                  <p>Quando adquirir este talento, escolha uma tradição mágica entre Arcana, Divina, Ocultista ou Primal com a qual você não seja capaz de conjurar magias. Essa escolha é permanente. Durante suas <strong>Preparações Diárias</strong>, escolha uma magia comum de até 3º nível pertencente a essa tradição.</p>
                  <p>Até suas próximas Preparações Diárias, você pode conjurar a magia escolhida uma vez como uma magia de 3º nível, sem gastar um espaço de magia ou Ponto Heroico. Utilize sua CD de magia de classe e seu modificador de ataque com magia, além do tempo de conjuração e dos custos normais da magia. Para essa conjuração, aplique o bônus de circunstância de +1 concedido por Poço Arcano à jogada de ataque com magia ou à CD da magia, conforme aplicável.</p>
                </>}
              />
            </>
          }}
        </TalentosNiveis>
      </div>
    </details>

    <h2>🧬 Heranças</h2>
    <div className="heranca-grid">
      <HerancaCard
        identificador="Herança"
        titulo="Habilidoso"
        placeholder="🧑🏻"
        descricao="Sua origem foi marcada por treino constante e aperfeiçoamento técnico. Onde outros contam com talento bruto ou sorte, você confia em prática, método e repetição."
        elemento="Técnico · Geral"
        sing1={<>Torna-se Treinado em uma perícia à escolha; progressão automática: <strong>Expert</strong> nível 3, <strong>Master</strong> nível 7, <strong>Legendary</strong> nível 15.</>}
        sing2={<>Uma vez a cada <strong>10 minutos</strong>, ao usar Ponto Heroico para rerrolar, pode remover o traço <strong>Fortune</strong> do resultado.</>}
        talentos={{
          1: <>
            <TalentoCard
              titulo="Execução Forçada"
              tags="Humano · Habilidoso"
              efeito={<>
                <p><strong>1x por combate.</strong> Ao usar a perícia da herança, aumenta <strong>1 grau de sucesso</strong>.</p>
                <p>Depois: <strong>Clumsy 1</strong> (perícias físicas) ou <strong>Stupefied 1</strong> (mentais) até fim do próximo turno.</p>
              </>}
            />
          </>
        }}
      />

      <HerancaCard
        identificador="Herança"
        titulo="Versátil"
        placeholder="🧑🏻"
        descricao="Sua ambição lhe concedeu uma habilidade especial, selecionada no início de sua jornada."
        elemento="Universal · Geral"
        sing1={<>Selecione um <strong>General Feat</strong> para o qual você preenche os pré-requisitos.</>}
        talentos={{
          1: <>
            <TalentoCard
              titulo="Caminhos Entrelaçados"
              tags="Humano · Versátil"
              efeito={<p>Permite selecionar uma <strong>Multiclass Dedication Feat de nível 2</strong>.</p>}
            />
          </>,
          5: <>
            <TalentoCard
              titulo="Disciplina Compartilhada"
              tags="Humano · Versátil · Movimento"
              efeito={<p><strong>Reação:</strong> aliado a 30 pés obtém sucesso crítico → você ganha <strong>+1 de circunstância</strong> no próximo teste da mesma perícia ou ataque (até 1 minuto).</p>}
            />
            <TalentoCard
              titulo="Ambição Desenfreada"
              tags="Humano · Versátil"
              efeito={<p>Ganha <strong>Talento de Classe adicional de 4° nível</strong> ou inferior (própria classe ou de Dedicação).</p>}
            />
          </>
        }}
      />

      <HerancaCard
        identificador="Herança"
        titulo="Criomante"
        placeholder="🧑🏻"
        descricao="O poder do inverno flui em você. Você manipula o frio e o gelo com naturalidade."
        elemento="Frio · Arcano"
        sing1={<>Resistência a Frio = <strong>metade do nível</strong> (mín. 1).</>}
        sing2={<>Aprende o truque <em>Criomancia</em> (Arcana/Primal, 2 ações): cria efeitos de gelo e neve inofensivos.</>}
        sing3={<><strong>+1 de dano por dado</strong> em dano de Frio de magias.</>}
        talentos={{
          1: <>
            <TalentoCard
              titulo="Sopro Invernal"
              tags="Humano · Criomante · Frio"
              efeito={<>
                <p>Aprende <strong>Frostbite</strong> com melhorias:</p>
                <ul>
                  <li>Alcance: <strong>120 pés</strong>.</li>
                  <li>Falha: aplica <strong>fraqueza a Bludgeoning</strong>.</li>
                  <li>Falha crítica: <strong>dobra</strong> a fraqueza.</li>
                </ul>
              </>}
            />
          </>
        }}
      />

      <HerancaCard
        identificador="Herança"
        titulo="Piromante"
        placeholder="🧑🏻"
        descricao="Você possui uma afinidade natural com altas temperaturas, manipulando calor e chamas com facilidade."
        elemento="Fogo · Arcano"
        sing1={<>Resistência a Fogo = <strong>metade do nível</strong> (mín. 1).</>}
        sing2={<>Aprende o truque <em>Piromancia</em> (Arcana/Primal, 2 ações): cria chamas inofensivas.</>}
        sing3={<><strong>+1 de dano por dado</strong> em dano de Fogo de magias.</>}
        talentos={{
          1: <>
            <TalentoCard
              titulo="Centelha Indomável"
              tags="Humano · Piromante · Fogo"
              efeito={<>
                <p>Aprende <strong>Ignition</strong> com melhorias:</p>
                <ul>
                  <li>Alcance à distância: <strong>60 pés</strong>.</li>
                  <li>Corpo a corpo: <strong>10 pés</strong>.</li>
                  <li>Dados: <strong>d6</strong> à distância / <strong>d8</strong> corpo a corpo.</li>
                </ul>
              </>}
            />
          </>
        }}
      />

      <HerancaCard
        identificador="Herança"
        titulo="Zéfiro"
        placeholder="🧑🏻"
        descricao="Você herdou um preparo físico notório, movendo-se com uma velocidade que poucos conseguem acompanhar."
        elemento="Vento · Físico"
        sing1={<>Velocidade base <strong>+5 pés</strong>.</>}
        sing2={<><strong>Surto de Adrenalina</strong> (1 ação, 1x/10min): move-se duas vezes a velocidade, ignorando terreno difícil não-mágico.</>}
        talentos={{
          1: <>
            <TalentoCard
              titulo="Corrente Favorável"
              tags="Humano · Zéfiro · Movimento"
              efeito={<>
                <p>Ao usar Surto de Adrenalina, <strong>ignora Reações de movimento</strong>.</p>
                <p><strong>+1 de circunstância</strong> em Reflexos até o início do próximo turno.</p>
              </>}
            />
          </>
        }}
      />

      <HerancaCard
        identificador="Herança"
        titulo="Tenebris"
        placeholder="🧑🏻"
        img="https://i.pinimg.com/736x/25/f5/79/25f57960fb4d7f09d9b89445c98d9e50.jpg"
        imgPopout="https://i.pinimg.com/736x/b2/c7/61/b2c761e7af8bbca9ef9ed6f7fbacb0d1.jpg"
        imgPosition="center 20%"
        descricao="A escuridão nunca foi um obstáculo para você, mas um lar. Onde outros tateiam às cegas, você se move com a naturalidade de quem pertence ao subsolo e ao vazio entre as luzes."
        elemento="Sombras · Furtividade"
        sing1={<>Treinado em <strong>Furtividade (Stealth)</strong>.</>}
        sing2={<><strong>Adaptação Sombria:</strong> Você ganha Visão na Penumbra (Low-Light Vision) e recebe um bônus de circunstância de +1 em testes de Percepção baseados em visão em ambientes de penumbra ou escuridão.</>}
        sing3={<><strong>Olhos do Abismo (1 Ação)</strong> — <em>Frequência: Uma vez a cada 1 hora.</em><br />Você concentra sua visão e desperta a herança adormecida em seus olhos. Por 1 minuto, desde que não haja luz solar direta nem outra fonte de luz extrema no horizonte, seus olhos distinguem detalhes finos a longas distâncias que seriam um borrão indistinto para a visão comum: os traços de um rosto do outro lado de um vale, a inscrição em um estandarte no alto de uma torre, o movimento de uma criatura tão distante quanto o alcance de uma flecha bem lançada. Durante esse período, você também recebe um <strong>bônus de circunstância de +2</strong> em testes de Percepção baseados em visão, inclusive ao usar a ação Buscar (Seek) ou observar ativamente algo à distância (este bônus substitui o +1 de Adaptação Sombria enquanto durar).</>}
        talentos={{
          1: <>
            <TalentoCard
              titulo="Presságio das Profundezas"
              tags="Humano · Tenebris"
              img="https://i.imgur.com/T68R1g7.png"
              descricao="O que começou como um vislumbre distante tornou-se um estado de caça. Seus olhos não apenas alcançam a escuridão, eles a dominam, e cada alvo distante é apenas uma presa que ainda não sabe que foi vista."
              efeito={<>
                <p><em>Pré-requisito: Herança Tenebris.</em></p>
                <p>Enquanto Olhos do Abismo estiver ativo e você não estiver sob luz plena direta, você recebe os seguintes benefícios:</p>
                <ul>
                  <li>Você recebe um <strong>bônus de circunstância de +1</strong> em Strikes contra criaturas a 9 metros (30 pés) ou mais de você.</li>
                  <li>Seus Strikes com armas contra criaturas a 9 metros (30 pés) ou mais causam <strong>1 de dano Vazio (Void) adicional</strong>. Este dano aumenta conforme a runa de Impacto (Striking) da arma: +2 com Striking, +3 com Greater Striking, +4 com Major Striking.</li>
                </ul>
              </>}
            />
            <TalentoCard
              titulo="Pupilas do Vazio"
              tags="Humano · Tenebris"
              img="https://i.imgur.com/ma8CeqM.png"
              descricao="Uma vida nas trevas ensinou seus olhos a se protegerem. A luz súbita que cega os outros é, para você, apenas mais um clarão que você aprendeu a atravessar."
              efeito={<>
                <p>Você ganha <strong>Visão no Escuro (Darkvision)</strong>. Ademais, você recebe um <strong>bônus de circunstância de +1</strong> em testes de resistência contra efeitos visuais.</p>
                <p>Uma vez por dia (você pode gastar 1 Ponto Heroico para recuperar o uso desta habilidade), ao realizar um teste de resistência contra um efeito visual que possa deixá-lo com a condição Cego (Blinded) ou Ofuscado (Dazzled), você realiza esse teste com um <strong>grau de sucesso superior</strong>.</p>
              </>}
            />
            <TalentoCard
              titulo="Manto de Sombras"
              tags="Humano · Tenebris"
              img="https://i.imgur.com/1xF3nRR.png"
              descricao="Você não se esconde na escuridão. Você veste a escuridão. Onde há ausência de luz, há um lugar para você desaparecer, e reaparecer só quando for tarde demais para o inimigo."
              efeito={<>
                <p>Enquanto estiver em uma área de penumbra ou escuridão, você pode usar a ação <strong>Esconder-se (Hide)</strong> mesmo sem cobertura ou ocultação, desde que esteja a pelo menos 3 metros (10 pés) de qualquer fonte de luz plena.</p>
                <p>Ademais, uma vez por rodada, quando você realiza um Strike com uma arma contra uma criatura a 9 metros (30 pés) ou mais da qual está Escondido (Hidden) ou Indetectável (Undetected), você não revela sua posição em uma falha (você ainda a revela normalmente em um acerto).</p>
              </>}
            />
          </>,
          5: <>
            <TalentoCard
              titulo="Passo Umbral"
              tags="Humano · Tenebris"
              img="https://i.imgur.com/HbSZ1kt.png"
              descricao="A escuridão não é um lugar. É um único lugar, dobrado sobre si mesmo incontáveis vezes. Você aprendeu a atravessar a dobra."
              efeito={<>
                <p><em>Pré-requisito: Pupilas do Vazio.</em></p>
                <p>(1 Ação) [Teleportation]<br />
                <em>Frequência: Uma vez por dia. Você pode gastar 1 Ponto Heroico para recuperar o uso desta habilidade (sem ação necessária).</em></p>
                <p>Você deve estar em uma área de penumbra ou escuridão. Você desaparece e reaparece instantaneamente em outra área de penumbra ou escuridão à sua escolha, dentro de 36 metros (120 pés) e para a qual você tenha linha de visão. Este movimento não provoca reações.</p>
              </>}
            />
            <TalentoCard
              titulo="Refúgio da Meia-Noite"
              tags="Humano · Tenebris"
              img="https://i.imgur.com/7Osh7tj.png"
              descricao="Há um ponto além da furtividade em que você deixa de se esconder e simplesmente deixa de existir para os olhos alheios. A noite se fecha sobre você como um manto, e enquanto ela durar, o mundo esquece que você está lá."
              efeito={<>
                <p>(1 Ação)<br />
                <em>Requisito: Você está Indetectável (Undetected) por todas as criaturas e em uma área de penumbra ou escuridão.</em></p>
                <p>Você se torna <strong>Invisível</strong> por até 1 hora. Esta invisibilidade termina prematuramente se você entrar em uma área de luz plena ou for exposto a ela, ou se você realizar uma ação hostil.</p>
                <p>Enquanto estiver invisível dessa forma, você tem acesso a duas ações especiais:</p>
                <ul>
                  <li><strong>Deslizar nas Sombras (2 Ações) [Movimento]:</strong> você se teletransporta através de um trecho contínuo de penumbra ou escuridão que possa ver, por uma distância de até sua Velocidade de caminhada.</li>
                  <li><strong>Sufocar a Chama (2 Ações):</strong> você apaga uma única fonte de luz simples e não mágica que não esteja sendo carregada por uma criatura, como uma tocha em um suporte, uma vela ou uma lamparina, dentro de 9 metros (30 pés).</li>
                </ul>
              </>}
            />
          </>,
          9: <>
            <TalentoCard
              titulo="Cicatriz da Escuridão"
              img="https://i.imgur.com/ooqaidL.jpeg"
              tags="Humano · Tenebris"
              descricao="A escuridão se lembra de sua passagem. Quando você atravessa a dobra entre duas sombras, pode deixar parte do caminho para trás, seja como um vínculo que o conduz de volta ou como uma porta pela qual um aliado pode segui-lo."
              efeito={<>
                <p><em>Pré-requisito: Passo Umbral.</em></p>
                <p>Sempre que utilizar Passo Umbral, você pode usá-lo normalmente ou escolher um dos aprimoramentos abaixo. Escolher um aprimoramento não exige ações adicionais, mas você não pode escolher ambos no mesmo uso.</p>
                <ul>
                  <li><strong>Âncora Umbral:</strong> Uma ligação permanece entre você e o local de partida. Ao final do seu turno atual, você pode retornar ao espaço de onde partiu, sem gastar uma ação. Se esse espaço estiver ocupado, você reaparece no espaço desocupado mais próximo que esteja em uma área de penumbra ou escuridão. Caso não exista um espaço válido ou o local de partida esteja sob luz plena, a ligação é rompida e você permanece onde está.</li>
                  <li><strong>Fenda Umbral:</strong> Uma passagem conecta os locais de partida e chegada até o início do seu próximo turno. Um aliado adjacente à passagem no local de partida pode utilizar a ação abaixo. Se qualquer uma das extremidades for exposta à luz plena, a Fenda Umbral se fecha imediatamente.</li>
                </ul>
                <p><strong>Atravessar a Fenda (1 Ação)</strong> [Manipulate] [Teleportation]</p>
                <p>O aliado interage com a Fenda Umbral e se teletransporta para um espaço desocupado adjacente ao local de chegada de Passo Umbral. Após o aliado atravessar, a Fenda Umbral se fecha.</p>
              </>}
            />
            <TalentoCard
              titulo="Vigília do Abismo"
              img="https://i.imgur.com/EIo7RQr.jpeg"
              tags="Humano · Tenebris"
              descricao="A escuridão aprendeu a guardar seus olhos. Você deixa uma fissura negra pelo mundo, uma cicatriz imóvel que permanece fechada e silenciosa até que sua vontade a faça despertar."
              efeito={<>
                <p>Entre suas Preparações Diárias, você pode manifestar <strong>uma Marca da Vigília</strong>. Manifestar a marca exige uma atividade de 10 minutos e uma superfície sólida e imóvel ao seu alcance. Ela assume a forma de uma fissura vertical de escuridão absoluta, permanece imóvel e desaparece durante suas próximas Preparações Diárias.</p>
                <p>Enquanto estiver fechada e em uma área de escuridão, a marca fica <strong>Concealed</strong>, inclusive para criaturas com Darkvision. Se a superfície na qual foi manifestada for destruída ou se a marca for exposta à luz plena, ela desaparece imediatamente. Uma marca perdida ou consumida não pode ser substituída antes de suas próximas Preparações Diárias.</p>
                <p><strong>Espiar pela Marca (1 Ação)</strong> [Concentrate]</p>
                <p>Sua Marca da Vigília se abre, formando um olho completamente negro, e você passa a enxergar a partir do espaço da marca até o início do seu próximo turno. Você pode Sustentar o efeito por até 10 minutos.</p>
                <p>Enquanto estiver conectado, você utiliza seus sentidos visuais e pode realizar ações de Percepção baseadas em visão a partir da marca, incluindo utilizar os benefícios de Olhos do Abismo. Você não recebe sons ou outras informações sensoriais e não pode utilizar essa visão para estabelecer linha de efeito.</p>
                <p>Durante a conexão, você fica <strong>Cego</strong> em relação aos arredores do próprio corpo, fica <strong>Immobilized</strong> e não pode utilizar ações com o traço Teleportation. Se for deslocado por qualquer razão, a conexão termina imediatamente. Enquanto estiver aberta, a marca não recebe o benefício de Concealed concedido por este talento.</p>
                <p><strong>Recolher-se à Marca (2 Ações)</strong> [Concentrate] [Manipulate] [Teleportation]<br />
                <em>Custo: Sua Marca da Vigília é consumida.</em><br />
                <em>Requisito: Você está em uma área de penumbra ou escuridão, encontra-se a até 500 pés de sua Marca da Vigília e existe um espaço desocupado suficientemente grande adjacente a ela.</em></p>
                <p>Você se teletransporta para o espaço válido adjacente à marca, sem precisar de linha de visão.</p>
              </>}
            />
          </>
        }}
      />

      <HerancaCard
        identificador="Herança"
        titulo="Intelectual"
        placeholder="🧑🏻"
        descricao="Você herdou um dom mental admirável, acumulando idiomas e conhecimento com facilidade incomum."
        elemento="Arcano · Mental"
        sing1={<>Ganha os talentos <strong>Multilingual</strong> e <strong>Additional Lore</strong>.</>}
        sing2={<><strong>+1 de circunstância</strong> em Recall Knowledge para idiomas conhecidos.</>}
        talentos={{
          1: <>
            <TalentoCard
              titulo="Argumentação Erudita"
              tags="Humano · Intelectual"
              efeito={<p><strong>1x/dia:</strong> usa Arcana, Nature, Occultism ou Religion no lugar de Diplomacy em <strong>Request</strong> ou <strong>Make an Impression</strong>.</p>}
            />
          </>
        }}
      />

      <HerancaCard
        identificador="Herança"
        titulo="Luminar"
        placeholder="🧑🏻"
        img="https://i.pinimg.com/736x/bd/6c/bc/bd6cbc86fb5310c3d60ec68b62b7d2d9.jpg"
        imgPopout="https://i.pinimg.com/736x/8b/bd/9b/8bbd9bdd7b1ddff61f4f30c442fc908b.jpg"
        imgPosition="center 20%"
        descricao="Uma centelha de graça celestial arde em sua alma, manifestando-se como um halo de luz que paira sobre sua cabeça. Onde você caminha, o sofrimento encontra alívio e os aliados encontram coragem."
        elemento="Luz · Divino"
        sing1={<>Treinado em <strong>Medicina</strong>.</>}
        sing2={<><strong>Luz Inata:</strong> Um halo angelical paira sobre sua cabeça, queimando com luz plena em uma emanação de 10 pés ao seu redor. Gastando 1 ação, você pode acender ou apagar esse halo conforme sua vontade. O halo se apaga automaticamente caso você fique inconsciente.</>}
        sing3={<><strong>Graça Celestial:</strong> Você recebe as duas habilidades a seguir.<br /><br /><strong>Benção Radiante (1 Ação)</strong> — <em>Frequência: Uma vez a cada 10 minutos. Requisito: Seu halo de Luz Inata está ativo.</em><br />Você emana energia sagrada na área iluminada pelo seu halo (uma emanação de 10 pés centrada em você). Até o final do seu próximo turno, você e seus aliados na área recebem <strong>+1 de bônus de status</strong> em jogadas de ataque e testes de resistência.<br /><br /><strong>Sentir Sofrimento (1 Ação)</strong> — <em>Frequência: Uma vez a cada 10 minutos.</em><br />Você estende sua percepção espiritual em uma emanação de 60 pés e identifica a criatura viva mais ferida dentro da área (aquela com menor proporção de Pontos de Vida restantes). Você apenas percebe qual criatura é, não seus valores exatos de vida.</>}
        talentos={{
          1: <>
            <TalentoCard
              titulo="Salvação Pelas Mãos"
              tags="Humano · Luminar"
              img="https://i.imgur.com/wZYZ00m.png"
              descricao="A mesma luz que paira sobre você pode se concentrar em suas mãos. Onde você toca, a dor recua e a coragem se firma, ainda que por um breve instante."
              efeito={<>
                <p><em>Frequência: Uma vez a cada 1 hora. Você pode gastar 1 Ponto Heroico para recuperar o uso desta habilidade (sem ação necessária).</em></p>
                <p>(1 Ação) Você toca uma criatura adjacente (ou a si mesmo) e canaliza sua luz interior. O alvo recupera <strong>1d8 Pontos de Vida</strong> e recebe um <strong>bônus de status de +1 na CA</strong> até o início do seu próximo turno. A cura aumenta em 1d8 para cada 2 níveis que você tiver acima do 1°.</p>
              </>}
            />
            <TalentoCard
              titulo="Halo Restaurador"
              tags="Humano · Luminar · Luz"
              img="https://i.imgur.com/nXusSB5.png"
              descricao="Seu halo brilha com intensidade reconfortante, e sua presença traz alívio imediato aos que sofrem."
              efeito={<>
                <p>O raio do seu halo de Luz Inata (e, consequentemente, da emanação da Bênção Radiante) aumenta de 10 para <strong>20 pés</strong>. Além disso, quando você utiliza Bênção Radiante, todos os aliados dentro da emanação recuperam <strong>1d6 Pontos de Vida</strong>. Uma criatura só pode se beneficiar dessa cura uma vez por hora.</p>
                <p>Ademais, se você tiver utilizado Sentir Sofrimento desde o seu último turno e a criatura identificada estiver dentro da área de sua Bênção Radiante, ela recupera o <strong>dobro da cura</strong>.</p>
                <p>A cura aumenta em 1d6 para cada 4 níveis que você tiver acima do 1°.</p>
              </>}
            />
          </>,
          5: <>
            <TalentoCard
              titulo="Ímpeto Seráfico"
              tags="Humano · Luminar · Movimento"
              img="https://i.imgur.com/GcNpxxi.png"
              descricao="Por um breve instante, a graça celestial manifesta-se fisicamente em você. Asas de pura luz se abrem às suas costas, permitindo um voo impossível aos mortais comuns."
              efeito={<>
                <p>Você ganha os dois modos de voo a seguir.</p>
                <p><strong>Voo Radiante (1 Ação) [Flourish]:</strong> Você manifesta asas de luz e realiza um Stride com velocidade de voo igual à sua Velocidade de caminhada. Como esta ação possui o traço Flourish, você só pode usá-la uma vez por turno. Se você terminar esse movimento no ar sem suporte, você cai normalmente.</p>
                <p><strong>Investida Celestial (2 Ações)</strong> — <em>Frequência: Uma vez por dia.</em><br />
                Suas asas irrompem em plena glória e você cruza o campo como um meteoro sagrado. Você voa por uma distância de até 3 vezes a sua Velocidade, podendo mudar de direção ao final de cada trecho igual à sua Velocidade. Você pode atravessar o espaço de outras criaturas durante esse movimento. Este movimento não provoca reações. Cada criatura cujo espaço você atravessa é afetada uma única vez por uso:</p>
                <ul>
                  <li>Aliados recuperam <strong>2d6 Pontos de Vida</strong> (+1d6 a cada 2 níveis acima do 5°).</li>
                  <li>Inimigos realizam um <strong>teste de resistência de Fortitude Básico</strong> contra sua CD de Classe, sofrendo o <strong>dobro da cura</strong> em dano de vitalidade ou espiritual (sua escolha ao utilizar esta habilidade).</li>
                </ul>
                <p>Se você terminar esse movimento no ar sem suporte, você cai normalmente. Após usar esta habilidade, você fica <strong>Lento 1 (Slowed 1)</strong> no início do seu próximo turno.</p>
              </>}
            />
            <TalentoCard
              titulo="Clarão do Julgamento"
              tags="Humano · Luminar · Luz"
              img="https://i.imgur.com/XsTW22e.png"
              descricao="O halo sobre sua cabeça irrompe em um julgamento radiante: quatro lanças de luz que amparam o inocente e punem os cruéis que o cercam."
              efeito={<>
                <p>(3 Ações) <em>Frequência: Uma vez por dia.</em></p>
                <p>Você imediatamente ativa sua habilidade Sentir Sofrimento sem gastar o uso dela, identificando o aliado mais ferido e, a partir dele, os alvos abaixo. Em seguida, você manifesta quatro lanças de luz sagrada:</p>
                <ul>
                  <li><strong>Primeira lança (cura):</strong> atinge o aliado mais ferido dentro da área, curando-o em 2d6 Pontos de Vida (metade do dano das lanças ofensivas).</li>
                  <li><strong>Segunda, terceira e quarta lanças (ataque):</strong> cada uma atinge um dos três inimigos mais próximos do aliado curado (três inimigos diferentes). Faça uma jogada de ataque com o seu bônus de ataque de Strike normal contra cada um; essas jogadas não sofrem nem aplicam penalidade de ataque múltiplo (MAP). Em um acerto, o inimigo sofre 2d6 de dano de fogo mais 2d6 de dano de vitalidade ou espiritual (sua escolha ao utilizar esta habilidade). Em um acerto crítico, dobre o dano.</li>
                </ul>
                <p>Todos os valores de dano e de cura aumentam em 1d6 (dano de cada tipo) e 1d6 (cura) para cada 2 níveis que você possuir acima do 5°.</p>
                <p>O esforço de canalizar tamanho poder sagrado cobra seu preço: no início do seu próximo turno, você fica <strong>Lento 1 (Slowed 1)</strong>, perdendo 1 ação naquele turno.</p>
              </>}
            />
            <TalentoCard
              titulo="Auréola Protetora"
              tags="Humano · Luminar · Luz"
              img="https://i.imgur.com/0b8ISm9.png"
              descricao="Sua centelha celestial não apenas restaura, ela protege. A mesma luz que cura os aliados permanece sobre eles como uma barreira, amortecendo os golpes que ainda estão por vir."
              efeito={<>
                <p><em>Pré-requisito: Halo Restaurador.</em></p>
                <p>O raio do seu halo de Luz Inata (e, consequentemente, da emanação da Bênção Radiante) aumenta de 20 para <strong>30 pés</strong>. Além disso, a cura concedida pelo Halo Restaurador é aprimorada: seus dados de cura passam de <strong>d6 para d8</strong> (mantendo a mesma quantidade de dados).</p>
                <p>Sempre que um aliado (ou você mesmo) recupera Pontos de Vida por meio do Halo Restaurador, ele também recebe uma quantidade igual de <strong>Pontos de Vida Temporários</strong>, que duram 1 minuto.</p>
              </>}
            />
          </>,
          9: <>
            <TalentoCard
              titulo="Coroa Confiada"
              img="https://i.imgur.com/NHt57TJ.jpeg"
              tags="Humano · Luminar · Luz"
              descricao="Você retira a auréola da própria cabeça e a deposita sobre aquele que escolheu proteger. Um fio de luz permanece entre vocês, guiando seus passos e renovando as forças do portador a cada pulsação. Quando essa ligação se rompe, a coroa se parte em um último clarão."
              efeito={<>
                <p><em>Pré-requisito: Auréola Protetora.</em></p>
                <p><strong>Coroa Confiada (2 Ações)</strong> [Concentrate] [Manipulate]<br />
                <em>Frequência: Uma vez entre suas Preparações Diárias.<br />
                Requisito: Seu halo de Luz Inata está ativo.<br />
                Alcance: Toque.<br />
                Alvo: Um aliado voluntário.<br />
                Duração: Sustentada por até 1 minuto.</em></p>
                <p>Seu halo deixa de pairar sobre você e passa a acompanhar o alvo, que se torna o <strong>portador da auréola</strong>. A luz do halo e as emanações de suas habilidades relacionadas a ele passam a ser centradas no portador, mas somente você pode ativar essas habilidades.</p>
                <p>Enquanto o vínculo permanecer ativo, você recebe os seguintes benefícios:</p>
                <ul>
                  <li><strong>Luz que Sustenta:</strong> Ao Sustentar o vínculo, o portador recupera Pontos de Vida iguais à metade do seu nível, arredondada para cima. Ele só pode recuperar Pontos de Vida dessa forma uma vez por rodada.</li>
                  <li><strong>Caminho até a Coroa:</strong> Ao realizar uma ação com o traço Move na qual cada espaço percorrido o aproxime do portador, você flutua rente ao chão, atraído por sua auréola. Durante esse movimento, recebe +10 pés de bônus de circunstância em suas Velocidades e ignora terreno difícil, inclusive mágico. Essa flutuação não permite ganhar altitude nem atravessar abismos.</li>
                  <li><strong>Bênção Compartilhada:</strong> Quando você utiliza Bênção Radiante, o portador recebe +2 de bônus de status em suas jogadas de ataque e testes de resistência, em vez de +1.</li>
                  <li><strong>Última Graça:</strong> Depois de Sustentar o vínculo ao menos uma vez, quando utilizar Bênção Radiante, você pode considerar que todos os dados da cura que o portador receberia de Halo Restaurador obtiveram seus resultados máximos. A duplicação concedida por Sentir Sofrimento, caso aplicável, é calculada depois dessa maximização. Após resolver completamente a Bênção Radiante, o vínculo termina, a auréola se despedaça e você fica <strong>Stunned 1</strong>.</li>
                </ul>
                <p>Se a distância entre vocês exceder 60 pés, se os Pontos de Vida do portador forem reduzidos a 0 ou se você ficar inconsciente, o vínculo termina imediatamente. Sempre que o vínculo termina, a auréola se despedaça e se apaga, em vez de retornar para você. Você pode manifestá-la novamente utilizando normalmente a ação de Luz Inata.</p>
              </>}
            />
            <TalentoCard
              titulo="Súplica Silenciosa"
              img="https://i.imgur.com/ejYmFm9.jpeg"
              tags="Humano · Luminar · Luz"
              descricao="A dor alheia toca sua centelha como um chamado distante. Num clarão, você atravessa o espaço e surge junto ao ferido, levando alívio imediato ou preparando o milagre que virá em seguida."
              efeito={<>
                <p>A emanação de Sentir Sofrimento aumenta de 60 para <strong>120 pés</strong>, e essa habilidade deixa de possuir uma frequência. Ela passa a identificar o aliado vivo com a menor proporção de Pontos de Vida que você possa perceber dentro da área, incluindo uma criatura não hostil que esteja tentando proteger, mesmo que não a conheça. Sentir Sofrimento não altera o grau de detecção de nenhuma criatura.</p>
                <p>Você também recebe a ação livre abaixo.</p>
                <p><strong>Responder ao Clamor (Ação Livre)</strong> [Teleportation]<br />
                <em>Frequência: Uma vez a cada 10 minutos.<br />
                Gatilho: Você identifica um aliado por meio de Sentir Sofrimento.<br />
                Requisito: Você consegue ver o aliado identificado e existe um espaço desocupado suficientemente grande para você adjacente a ele que também possa ver.</em></p>
                <p>Você se teletransporta para o espaço válido adjacente ao aliado identificado e escolhe um dos seguintes benefícios:</p>
                <ul>
                  <li><strong>Alívio Imediato:</strong> O aliado recupera Pontos de Vida iguais ao seu nível.</li>
                  <li><strong>Intervenção Celestial:</strong> Até o final do seu turno, na próxima vez que você fizer o aliado recuperar Pontos de Vida, ele recupera uma quantidade adicional de Pontos de Vida igual ao dobro do seu nível.</li>
                </ul>
              </>}
            />
          </>
        }}
      />

      <HerancaCard
        identificador="Herança"
        titulo="Tiferino"
        placeholder="🧑🏻"
        descricao="Uma linhagem infernal corre em suas veias, concedendo-lhe uma cauda preênsil e resistência mental."
        elemento="Infernal · Mental"
        sing1={<>Resistência a Dano Mental = <strong>metade do nível</strong> (mín. 1).</>}
        sing2={<><strong>Cauda preênsil</strong> capaz de manipular objetos de até 1 Light (não pode usar armas ou escudos).</>}
        talentos={{
          1: <>
            <TalentoCard
              titulo="Golpe Sorrateiro"
              tags="Humano · Tiferino · Profano · Floreio"
              efeito={<>
                <p>Cauda pode empunhar arma <strong>Agile</strong>.</p>
                <p>Ao atacar com arma <strong>Finesse</strong> na mão, realiza um Strike adicional com a arma da cauda como parte da mesma ação.</p>
              </>}
            />
          </>
        }}
      />
    </div>
  </>;
}

function Asura() {
  const talentosPendentes = Object.fromEntries(
    [1, 5, 9, 13, 17].map(nivel => [nivel, <p><em>A preencher.</em></p>])
  );

  return <>
    <Stats tamanho="0,60 a 1,00m (Pequeno)" idade="80 a 150 anos" pv="6" habilidades="Inteligência, Sabedoria + 1 livre. Penalidade em Força" idiomas="Tyrian + Metade do Modificador de Inteligência (arredondado para cima)" deslocamento="7,5m (25 pés)" />

    <h2>🎲 Habilidades</h2>

    <HabilidadeCard titulo="Sensibilidade Arcana" img="https://i.imgur.com/obyngUP.jpeg" placeholder="🧠">
      <p><strong>Descrição.</strong> Para um Asura, magia nunca é verdadeiramente invisível. As menores oscilações arcanas pressionam sua mente como ruídos constantes ao fundo de seus pensamentos. Quando necessário, um Asura pode abrir ainda mais seus sentidos para esse fluxo, embora tamanha percepção cobre seu preço.</p>
      <p><strong>Efeito.</strong> Você recebe <strong>Detect Magic</strong> como uma magia inata arcana à vontade. Ademais, enquanto estiver consciente, você percebe continuamente a presença de magia como se estivesse utilizando <strong>Detect Magic</strong>, mas sua emanação é reduzida para <strong>15 pés</strong>. Por fim, quando conjura <strong>Detect Magic</strong> voluntariamente, você utiliza apenas <strong>1 ação</strong>, em vez de seu número normal de ações. Ao conjurá-la dessa forma, caso não esteja <strong>Stupefied</strong>, você pode escolher <strong>Forçar sua Sensibilidade</strong>. Se o fizer, fica <strong>Stupefied 1</strong> e aumenta a emanação de <strong>Detect Magic</strong> para <strong>60 pés</strong> durante essa utilização.</p>
      <p>Durante o <strong>Modo de Exploração</strong>, você pode realizar a atividade <strong>Detect Magic</strong> adicionalmente a outra atividade de exploração. Caso as atividades possuam diferentes restrições de deslocamento, utilize a mais restritiva.</p>
    </HabilidadeCard>

    <HabilidadeCard titulo="Processamento Acelerado" img="https://i.imgur.com/HllBAjn.jpeg" placeholder="🧠">
      <p><strong>Descrição.</strong> Quando a mente de um Asura começa a exceder seus próprios limites, seus pensamentos se tornam dolorosamente acelerados. Palavras, símbolos e informações passam diante de seus olhos em ritmo vertiginoso, permitindo que processe grandes quantidades de texto antes que a maioria sequer termine a primeira página.</p>
      <p><strong>Efeito.</strong> Enquanto estiver <strong>Stupefied 1</strong> ou superior, você lê e escreve <strong>duas vezes mais rápido</strong>, reduzindo pela metade o tempo necessário para essas tarefas. Este benefício se aplica em atividades como <strong>Decipher Writing</strong> e <strong>Research</strong>, desde que elas envolvam predominantemente leitura, escrita ou análise de textos e documentos.</p>
    </HabilidadeCard>

    <HabilidadeCard titulo="Estabilização Mental" img="https://i.imgur.com/sJHuiBb.jpeg" placeholder="🧠">
      <p><strong>Descrição.</strong> A mente de um Asura raramente conhece o silêncio. Pensamentos, cálculos e estímulos se acumulam em uma velocidade que poucas criaturas seriam capazes de suportar. Com alguns instantes de concentração, porém, um Asura consegue ordenar esse caos e recuperar parte de sua clareza.</p>
      <p><strong>Efeito.</strong> Você ganha a seguinte habilidade:</p>
      <p><strong>Restauração Cognitiva</strong> (1 a 3 Ações)<br /><code>[Concentrate]</code><br /><em>Frequência: Uma vez a cada <strong>10 minutos</strong>.</em></p>
      <p>Você pode gastar de <strong>1 a 3 ações</strong> para estabilizar sua mente. Reduza o valor da condição <strong>Stupefied</strong> recebida através de habilidades Asura em uma quantidade igual ao número de ações utilizadas.</p>
    </HabilidadeCard>

    <details className="talentos-ancestralidade">
      <summary>📀 Talentos de Ancestralidade Independentes</summary>
      <div className="talentos-corpo">
        <TalentosNiveis>
          {{
            ...talentosPendentes,
            1: <>
              <TalentoCard
                titulo="Scan"
                img="/images/asura/independentes/scan.jpg"
                tags="Asura · Arcano · Conhecimento · Sobrecarga"
                descricao="Sua mente é capaz de interpretar os padrões mágicos e estruturais de uma criatura em uma fração de segundo, identificando vulnerabilidades e calculando maneiras mais eficientes de direcionar sua magia contra ela."
                efeito={<>
                  <p>Ao escolher <strong>Forçar sua Sensibilidade</strong> durante a conjuração de <strong>Detect Magic</strong>, você pode selecionar uma criatura inimiga que possa ver dentro da emanação da magia e realizar um teste de <strong>Recall Knowledge</strong> sobre ela como parte da mesma ação. Além dos efeitos normais de Recall Knowledge, aplique os seguintes benefícios de acordo com o resultado do teste.</p>
                  <ul>
                    <li><strong>Sucesso Crítico.</strong> Você recebe os benefícios de um Sucesso, mas ambos os bônus aumentam em 1 para cada ponto de Stupefied que possuir.</li>
                    <li><strong>Sucesso.</strong> Você recebe um bônus de circunstância de +1 na próxima jogada de ataque de magia contra a criatura analisada e na sua DC de magia contra ela até o final do turno.</li>
                    <li><strong>Falha.</strong> Você recebe uma informação menor sobre a criatura, à escolha do GM.</li>
                    <li><strong>Falha Crítica.</strong> Aplique os efeitos normais de uma Falha Crítica em Recall Knowledge.</li>
                  </ul>
                  <p><strong>Sobrecarga Mental.</strong> Até o final deste turno, caso falhe no Flat Check de Stupefied ao conjurar uma magia que tenha a criatura analisada como alvo ou que a inclua em sua área de efeito, a magia é conjurada normalmente. Entretanto, você sofre <strong>1d4 de dano direto por Rank da magia</strong>, sem direito a um salvamento, e a magia causa <strong>2d4 de dano mental adicional por Rank da magia</strong>. Caso a magia afete mais de uma criatura, o dano mental adicional é reduzido para <strong>1d4 por Rank da magia</strong> para cada criatura afetada.</p>
                  <p>O dano mental de Scan se aplica mesmo a magias que normalmente não causam dano. Para fins de acúmulo, ele conta como um <strong>bônus de circunstância ao dano da magia</strong>. Aplique apenas o maior bônus desse tipo contra cada criatura.</p>
                  <p>O dano mental adicional utiliza o mesmo teste de resistência da magia, seguindo as regras de um salvamento básico, independentemente dos efeitos originais da magia. Caso a magia utilize uma jogada de ataque, o dano adicional é aplicado integralmente em um Sucesso e dobrado em um Sucesso Crítico. O dano sofrido por você permanece inalterado, independentemente da quantidade de criaturas afetadas ou dos resultados obtidos.</p>
                  <p>A Sobrecarga Mental não se aplica a truques.</p>
                  <p>Ao final do turno em que utilizar <strong>Scan</strong>, você fica <strong>Stunned 1</strong>, independentemente do resultado do teste de Recall Knowledge.</p>
                </>}
              />
              <TalentoCard
                titulo="Repositório"
                img="/images/asura/independentes/repositorio.jpg"
                tags="Asura · Magia Inata · Versatilidade · Sobrecarga"
                descricao="Para você, as diferentes tradições mágicas representam maneiras distintas de manipular os mesmos princípios fundamentais da magia. Através de cálculos e experimentações, você desenvolveu um método próprio para reproduzir fenômenos mágicos de diferentes origens."
                efeito={<>
                  <p>Ao adquirir este talento, escolha duas tradições mágicas diferentes entre Arcana, Divina, Ocultista e Primal. Escolha uma magia diferente de <strong>Rank 1</strong> de cada uma das tradições selecionadas. Essas escolhas são permanentes.</p>
                  <p>Você recebe ambas as magias como magias inatas de suas respectivas tradições, utilizando <strong>Inteligência</strong> como atributo de conjuração. Essas magias compartilham uma única utilização por <strong>Preparações Diárias</strong>, permitindo que você escolha qual delas conjurar a cada utilização. Ambas permanecem no Rank 1 quando conjuradas através deste talento.</p>
                  <p><strong>Sobrecarga Mental.</strong> Uma vez por Preparações Diárias, caso já tenha consumido a utilização compartilhada deste talento e falhe no Flat Check de Stupefied ao conjurar uma magia, você recupera essa utilização, independentemente de a magia ser interrompida ou conjurada normalmente. Caso a magia conjurada seja um truque, essa recuperação somente pode ocorrer durante um combate.</p>
                </>}
              />
              <TalentoCard
                titulo="Transdução"
                img="/images/asura/independentes/transducao.jpg"
                tags="Asura · Movimento · Vitalidade · Sobrecarga"
                descricao="Você aprendeu a intensificar deliberadamente sua atividade cerebral, permitindo que o excesso de estímulos mágicos percorra seu sistema nervoso. Durante breves instantes, seus reflexos se tornam mais rápidos e seu organismo adquire uma resistência incomum."
                efeito={<>
                  <p>Você recebe a seguinte ação livre.</p>
                  <p><strong>Induzir Sobrecarga</strong> (Ação Livre)<br />
                    <strong>Frequência.</strong> Uma vez a cada 10 minutos.<br />
                    <strong>Gatilho.</strong> Você está prestes a realizar um Flat Check decorrente da condição Stupefied ao conjurar uma magia.</p>
                  <p>Você força sua mente além dos seus limites habituais, aumentando em <strong>5 a DC do Flat Check de Stupefied</strong> para essa conjuração.</p>
                  <p><strong>Sobrecarga Mental.</strong> Caso falhe no Flat Check, independentemente de a magia ser interrompida ou conjurada normalmente, você recebe os seguintes benefícios até o final do seu próximo turno.</p>
                  <ul>
                    <li>Um bônus de circunstância de <strong>+5 pés de deslocamento</strong>.</li>
                    <li>Uma quantidade de <strong>Pontos de Vida temporários igual ao seu nível + seu modificador de Inteligência</strong> (mínimo 1).</li>
                  </ul>
                  <p><strong>Recuperação.</strong> Ao final de um turno seu posterior à utilização deste talento, caso não tenha tentado conjurar nenhuma magia durante aquele turno, exceto truques, você recupera imediatamente a utilização de <strong>Induzir Sobrecarga</strong>.</p>
                </>}
              />
              <TalentoCard
                titulo="Espectrometria"
                img="/images/asura/independentes/espectrometria.jpg"
                tags="Asura · Detecção · Investigação · Conhecimento"
                descricao="Sua sensibilidade às oscilações arcanas permite que você reconheça padrões mágicos de complexidade incomum. Ao intensificar sua percepção, você consegue distinguir diferentes manifestações simultaneamente e reconhecer vestígios de energia que permanecem impregnados no ambiente."
                efeito={<>
                  <p>Uma vez por hora, ao escolher <strong>Forçar sua Sensibilidade</strong> durante a conjuração de <strong>Detect Magic</strong>, você pode receber os benefícios do próximo patamar de Heightened disponível para essa magia, sem alterar seu Rank efetivo. A partir do <strong>7º nível</strong>, quando já possui acesso aos benefícios de Heightened (4th), você recebe a seguinte melhoria exclusiva ao utilizar este talento.</p>
                  <p><strong>Heightened (5th).</strong> Você recebe os benefícios de Heightened (4th), mas consegue determinar o Rank ou nível e a localização de até <strong>três fontes mágicas distintas</strong>, começando pelas mais poderosas. Em caso de empate, o GM determina quais fontes são identificadas.</p>
                  <p><strong>Resíduos Mágicos.</strong> Ao aplicar Heightened (5th), você também percebe a presença de resíduos deixados por magias conjuradas dentro da área abrangida pela emanação durante a última hora, cujos efeitos já tenham terminado. Esses resíduos não são contabilizados entre as três fontes mágicas detectadas. Você pode escolher ignorar resíduos provenientes de manifestações mágicas das quais esteja plenamente ciente.</p>
                  <p>Caso detecte resíduos mágicos, o GM realiza um único teste secreto de <strong>Arcana</strong> em seu nome, utilizando a DC padrão correspondente ao Rank da magia que originou os resíduos mais poderosos detectados.</p>
                  <ul>
                    <li><strong>Sucesso Crítico.</strong> Você identifica a tradição mágica, o Rank da magia e o tempo aproximado transcorrido desde sua conjuração.</li>
                    <li><strong>Sucesso.</strong> Você identifica a tradição mágica e o Rank da magia.</li>
                    <li><strong>Falha.</strong> Você reconhece apenas a presença de resíduos mágicos.</li>
                    <li><strong>Falha Crítica.</strong> Você recebe informações equivocadas sobre a tradição mágica ou o Rank da magia, a critério do GM.</li>
                  </ul>
                </>}
              />
              <TalentoCard
                titulo="Registro Cognitivo"
                img="/images/asura/independentes/registro-cognitivo.jpg"
                tags="Asura · Intelecto · Memória · Investigação"
                descricao="Sua mente é capaz de registrar informações visuais com precisão extraordinária, preservando detalhes que normalmente escapariam à percepção consciente. Ao revisitar essas lembranças, você consegue examinar acontecimentos passados como se estivesse novamente diante deles."
                efeito={<>
                  <p>Você recebe a ação <strong>Registrar Memória</strong>.</p>
                  <p><strong>Registrar Memória</strong> (1 Ação)<br />
                    <code>[Concentrate] [Mental]</code><br />
                    <strong>Frequência.</strong> Uma vez por hora.</p>
                  <p>Registre mentalmente uma cena, ambiente, objeto ou documento que possa observar. A memória permanece disponível até suas próximas Preparações Diárias e preserva todos os detalhes que estavam ao alcance de sua visão no momento do registro, mesmo aqueles que tenham passado despercebidos.</p>
                  <p>Você pode consultar essa memória à vontade, reproduzir fielmente textos, símbolos, desenhos e inscrições, assim como realizar <strong>Recall Knowledge</strong> sobre elementos registrados, seguindo suas regras habituais.</p>
                  <p>Ademais, uma vez por memória registrada, você pode realizar <strong>Seek</strong> retrospectivamente, substituindo seu modificador de Sabedoria pelo de Inteligência no teste de Perception.</p>
                  <p>Você pode manter apenas uma memória registrada por vez. Registrar uma nova memória encerra os benefícios da anterior, preservando suas lembranças naturais daquele acontecimento.</p>
                </>}
              />
              <TalentoCard
                titulo="Automação Arcana"
                img="/images/asura/independentes/automacao-arcana.jpg"
                tags="Asura · Arcano · Invenção · Utilidade"
                descricao="Através de pequenas inscrições arcanas, você consegue infundir objetos e superfícies com instruções mágicas rudimentares, permitindo que executem interações físicas simples mediante condições previamente estabelecidas."
                efeito={<>
                  <p>Você recebe a ação <strong>Programar Instrução</strong>.</p>
                  <p><strong>Programar Instrução</strong> (2 Ações)<br />
                    <code>[Arcane] [Concentrate] [Manipulate]</code></p>
                  <p><strong>Alcance.</strong> Toque.<br />
                    <strong>Duração.</strong> 1 hora.</p>
                  <p>Infunda um objeto, mecanismo ou superfície com uma única instrução equivalente a uma ação de <strong>Interact</strong> que possa ser realizada com uma mão, sem exigir testes. A instrução pode, por exemplo, abrir ou fechar uma porta destrancada, puxar uma alavanca, acionar uma armadilha mecânica previamente preparada, derrubar o conteúdo de um recipiente ou produzir batidas sobre uma superfície.</p>
                  <p>A automação não pode realizar Strikes, ativar itens mágicos, exercer força contínua ou afetar objetos vestidos, empunhados ou carregados por criaturas. Caso envolva erguer, deslocar ou derrubar um objeto solto, seu peso não pode exceder <strong>Bulk 1</strong>. Essa limitação não se aplica à operação convencional de mecanismos.</p>
                  <p>Durante a infusão, escolha uma das seguintes condições de ativação. Salvo quando especificado, a instrução é executada automaticamente, sem consumir ações ou reações.</p>
                  <div className="talento-tabela-rolagem" role="region" aria-label="Ativações de Automação Arcana" tabIndex={0}>
                    <table aria-label="Condições de ativação de Programar Instrução">
                      <thead>
                        <tr><th scope="col">Ativação</th><th scope="col">Condição</th></tr>
                      </thead>
                      <tbody>
                        <tr><td><strong>Remota</strong></td><td>Você transmite um comando mental utilizando 1 ação com o traço Concentrate.</td></tr>
                        <tr><td><strong>Temporal</strong></td><td>Transcorre um intervalo de tempo determinado durante a infusão.</td></tr>
                        <tr><td><strong>Tátil</strong></td><td>Uma criatura toca o objeto ou superfície infundida.</td></tr>
                        <tr><td><strong>Verbal</strong></td><td>Uma criatura pronuncia uma palavra predeterminada a até 10 pés da inscrição.</td></tr>
                        <tr><td><strong>Proximidade</strong></td><td>Uma criatura ingressa em um quadrado de 5 pés previamente escolhido, contendo o ponto infundido ou adjacente a ele, exceto quando o faz através de um Step.</td></tr>
                      </tbody>
                    </table>
                  </div>
                  <p><strong>Desativação.</strong> A infusão deixa uma inscrição arcana discreta, perceptível a quem presenciar sua criação. Uma criatura que identifique a inscrição pode gastar 1 ação com o traço Manipulate para desfazê-la, desde que esteja ao seu alcance. Essa ação não ativa a automação, mesmo que sua condição seja Tátil.</p>
                  <p><strong>Manutenção.</strong> Você pode manter apenas uma automação por vez, independentemente de sua linha de visão. A automação se encerra após executar sua instrução, ao término de sua duração, caso você estabeleça uma nova automação ou se afaste mais de 60 pés da inscrição.</p>
                </>}
              />
              <TalentoCard
                titulo="Hipótese Tática"
                img="/images/asura/independentes/hipotese-tatica.jpg"
                tags="Asura · Intelecto · Estratégia · Combate"
                descricao="Sua mente processa constantemente os padrões comportamentais de seus adversários, formulando hipóteses sobre suas próximas ações e antecipando oportunidades táticas."
                efeito={<>
                  <p>Você recebe a ação livre <strong>Formular Hipótese</strong>.</p>
                  <p><strong>Formular Hipótese</strong> (Ação Livre)<br />
                    <code>[Concentrate]</code><br />
                    <strong>Frequência.</strong> Uma vez a cada <strong>10 minutos</strong>.<br />
                    <strong>Gatilho.</strong> Seu turno termina.</p>
                  <p>Escolha uma criatura inimiga que você possa observar a até <strong>60 pés</strong> e formule uma das seguintes hipóteses sobre a primeira ação ou atividade que ela realizará em seu próximo turno.</p>
                  <ul>
                    <li><strong>Ofensiva.</strong> A criatura realizará um Strike com uma arma ou ataque desarmado.</li>
                    <li><strong>Deslocamento.</strong> A criatura realizará um Stride ou Step.</li>
                    <li><strong>Conjuração.</strong> A criatura conjurará uma magia.</li>
                    <li><strong>Manipulação.</strong> A criatura realizará uma ação com o traço Manipulate, exceto a conjuração de uma magia.</li>
                  </ul>
                  <p>Caso sua hipótese esteja correta, você pode utilizar sua <strong>Reação</strong> para obter um dos seguintes benefícios.</p>
                  <ul>
                    <li><strong>Mobilidade.</strong> Após a resolução da ação prevista, realize um Step ou Stride de até metade do seu deslocamento.</li>
                    <li><strong>Defesa.</strong> Você recebe um bônus de circunstância de <strong>+2</strong> na CA ou no salvamento contra a ação prevista.</li>
                    <li><strong>Vulnerabilidade.</strong> Até o final do seu próximo turno, a criatura fica <strong>Off-Guard</strong> contra sua próxima jogada de ataque contra ela ou sofre uma penalidade de circunstância de <strong>-1</strong> no primeiro salvamento contra a próxima magia que você conjurar contra ela, à sua escolha.</li>
                  </ul>
                  <p>Alternativamente, caso utilize outra reação em resposta à ação prevista, você pode recuperar essa reação imediatamente após sua resolução.</p>
                  <p><strong>Recuperação.</strong> Caso você remova completamente a condição <strong>Stupefied</strong> através de <strong>Restauração Cognitiva</strong>, você recupera o uso de <strong>Formular Hipótese</strong>.</p>
                </>}
              />
              <TalentoCard
                titulo="Autoridade Acadêmica"
                img="/images/asura/independentes/autoridade-academica.jpg"
                tags="Asura · Intelecto · Conhecimento · Social"
                descricao="Sua erudição e domínio sobre assuntos complexos permitem que você conduza interações sociais através de argumentos técnicos, demonstrações de conhecimento e elaborados raciocínios, utilizando sua superioridade intelectual para conquistar, intimidar ou ludibriar outras criaturas."
                efeito={<>
                  <p>Durante suas Preparações Diárias, escolha <strong>uma das abordagens acadêmicas</strong> abaixo e <strong>uma perícia</strong> na qual seja pelo menos Treinado dentre <strong>Arcana, Crafting, Occultism, Society</strong> ou uma <strong>Lore</strong> pertinente.</p>
                  <p>Até suas próximas Preparações Diárias, você pode utilizar a perícia escolhida no lugar da perícia originalmente exigida pelas ações correspondentes à sua abordagem.</p>
                  <ul>
                    <li><strong>Superioridade Intelectual.</strong> Você explora falhas de raciocínio, vulnerabilidades e a ignorância de seus interlocutores para impor sua autoridade. Substitua Intimidation ao realizar <strong>Coerce</strong> ou <strong>Demoralize</strong>.</li>
                    <li><strong>Prestígio Acadêmico.</strong> Você utiliza seus conhecimentos e descobertas para despertar admiração e conquistar a confiança de outras criaturas. Substitua Diplomacy ao realizar <strong>Make an Impression</strong> ou <strong>Request</strong>.</li>
                    <li><strong>Sofisma Acadêmico.</strong> Você emprega terminologias complexas, argumentos técnicos e informações parcialmente verdadeiras para conferir credibilidade às suas invenções. Substitua Deception ao realizar <strong>Lie</strong> ou <strong>Create a Diversion</strong>.</li>
                  </ul>
                  <p>A utilização da perícia escolhida exige uma argumentação ou demonstração pertinente à situação, a critério do GM. As demais regras e limitações das ações permanecem inalteradas.</p>
                </>}
              />
              <TalentoCard
                titulo="Processamento Paralelo"
                img="/images/asura/independentes/processamento-paralelo.jpg"
                tags="Asura · Intelecto · Percepção · Sobrecarga"
                descricao="Você aprendeu a organizar o excesso de estímulos provocado pela sobrecarga cognitiva em diferentes linhas de raciocínio. Mesmo comprometendo a precisão de suas análises, sua mente consegue processar simultaneamente informações de naturezas distintas."
                efeito={<>
                  <p>Você recebe a ação <strong>Bifurcar Pensamento</strong>.</p>
                  <p><strong>Bifurcar Pensamento</strong> (1 Ação)<br />
                    <code>[Concentrate] [Flourish] [Secret]</code><br />
                    <strong>Requisito.</strong> Você está <strong>Stupefied</strong>.</p>
                  <p>Realize duas ações dentre <strong>Recall Knowledge</strong>, <strong>Seek</strong> e <strong>Sense Motive</strong>, em qualquer combinação e na ordem que desejar. Caso realize a mesma ação duas vezes, escolha alvos, áreas ou assuntos distintos para cada utilização.</p>
                </>}
              />
              <TalentoCard
                titulo="Análise Comparativa"
                img="/images/asura/independentes/analise-comparativa.jpg"
                tags="Asura · Intelecto · Combate · Estratégia"
                descricao="Pequenas alterações na postura, na respiração e no comportamento de uma criatura fornecem informações valiosas sobre suas capacidades físicas e mentais. Ao observar como ela reage a determinada ameaça, você consegue deduzir sua suscetibilidade a outros estímulos."
                efeito={<>
                  <p>Você recebe a reação <strong>Comparar Defesas</strong>.</p>
                  <p><strong>Comparar Defesas</strong> (Reação)<br />
                    <code>[Concentrate]</code><br />
                    <strong>Gatilho.</strong> Uma criatura que você possa observar realiza um salvamento de Fortitude, Reflex ou Will.</p>
                  <p>Escolha um dos outros dois tipos de salvamento. O GM informa se o modificador do salvamento escolhido é <strong>superior, inferior ou igual</strong> ao modificador do salvamento que desencadeou sua reação, sem revelar seus valores numéricos.</p>
                </>}
              />
              <TalentoCard
                titulo="Uma Breve Explicação"
                img="/images/asura/independentes/uma-breve-explicacao.jpg"
                tags="Asura · Intelecto · Social · Mental"
                descricao="Existem assuntos cuja complexidade exige uma explicação adequada, independentemente do interesse demonstrado pelos seus interlocutores. Seu entusiasmo acadêmico, aliado à extraordinária velocidade com que processa e transmite informações, permite que você monopolize a atenção daqueles suficientemente desafortunados para lhe conceder a palavra."
                efeito={<>
                  <p>Ao adquirir este talento, escolha uma perícia na qual seja pelo menos Treinado dentre <strong>Arcana, Crafting, Medicine, Nature, Occultism, Religion, Society</strong> ou uma <strong>Lore</strong> à sua escolha. Você recebe a atividade <strong>Palestra Improvisada</strong>.</p>
                  <p><strong>Palestra Improvisada</strong> (2 Ações)<br />
                    <code>[Auditory] [Concentrate] [Linguistic] [Mental]</code><br />
                    <strong>Requisito.</strong> Você está fora de combate.<br />
                    <strong>Alcance.</strong> 30 pés.<br />
                    <strong>Duração.</strong> Sustentada por até 1 minuto.</p>
                  <p>Você inicia uma explicação excessivamente detalhada sobre um assunto relacionado à perícia escolhida. Selecione uma criatura dentro do alcance que possa ouvi-lo e compreender seu idioma. A quantidade máxima de criaturas que você pode selecionar aumenta conforme sua proficiência na perícia escolhida.</p>
                  <div className="talento-tabela-rolagem" role="region" aria-label="Ouvintes de Palestra Improvisada" tabIndex={0}>
                    <table aria-label="Limite de criaturas por proficiência">
                      <thead>
                        <tr><th scope="col">Proficiência</th><th scope="col">Criaturas</th></tr>
                      </thead>
                      <tbody>
                        <tr><td>Trained</td><td>1</td></tr>
                        <tr><td>Expert</td><td>3</td></tr>
                        <tr><td>Master</td><td>5</td></tr>
                        <tr><td>Legendary</td><td>10</td></tr>
                      </tbody>
                    </table>
                  </div>
                  <p>Realize um único teste da perícia escolhida, comparando o resultado individualmente com a <strong>Will DC</strong> de cada criatura.</p>
                  <ul>
                    <li><strong>Sucesso Crítico.</strong> A criatura fica <strong>Fascinated</strong> por você e <strong>Stupefied 1</strong> enquanto permanecer fascinada.</li>
                    <li><strong>Sucesso.</strong> A criatura fica <strong>Fascinated</strong> por você.</li>
                    <li><strong>Falha.</strong> A criatura não é afetada.</li>
                    <li><strong>Falha Crítica.</strong> A criatura não é afetada e fica temporariamente imune à sua <strong>Palestra Improvisada</strong> durante <strong>1 semana</strong>.</li>
                  </ul>
                  <p><strong>Só Mais um Minuto...</strong> Você pode utilizar <strong>Sustain</strong> para prolongar sua explicação sem realizar novos testes. Enquanto permanecer <strong>Fascinated</strong>, a criatura não se afasta voluntariamente além do alcance da habilidade, salvo diante de perigo evidente ou de uma situação que exija sua atenção imediata, a critério do GM.</p>
                  <p>Independentemente do resultado, cada criatura selecionada fica temporariamente imune a novas utilizações da sua <strong>Palestra Improvisada</strong> durante <strong>1 dia</strong>, exceto em caso de Falha Crítica.</p>
                </>}
              />
              <TalentoCard
                titulo="Iniciado dos Vértices"
                img="/images/asura/independentes/iniciado-dos-vertices.jpg"
                tags="Asura · Raro"
                raro
                prerequisito="Você deve ter iniciado seus estudos em um dos Vértices de Rata Sum e ser Treinado em uma Lore correspondente à sua área de estudo. Este talento só pode ser selecionado com permissão explícita do Mestre."
                descricao="Durante sua primeira instrução em um dos Vértices de Rata Sum, você reconheceu uma equação que já havia encontrado em inúmeros tratados acadêmicos. Entretanto, diante de seus olhos, seu mestre acrescentou um último símbolo. Somente então você compreendeu por que determinadas descobertas jamais deixavam aquelas paredes."
                efeito={<>
                  <p>Você aprende o primeiro poder do <strong>Vértice de Rata Sum</strong> ao qual pertence.</p>
                  <p>A natureza desse poder e as particularidades de sua utilização são reveladas pelo Mestre durante o jogo, conforme você aprofunda seus estudos e conquista a confiança dos demais integrantes do Vértice.</p>
                </>}
              />
            </>
          }}
        </TalentosNiveis>
      </div>
    </details>

    <h2>🧬 Heranças</h2>
    <div className="heranca-grid">
      <HerancaCard
        identificador="Herança"
        titulo="Taumacinético"
        placeholder="🧠"
        descricao="O Taumacinético possui uma aptidão natural para sincronizar a canalização de energia arcana com o movimento de suas armas. Essa capacidade permite que ele combine a conjuração de truques com ataques corpo a corpo. Ao explorar os efeitos de sua própria sobrecarga mental, consegue intensificar a energia mágica conduzida através de seus golpes."
        elemento="Canalização · Combate"
        sing1={<>
          <p><strong>Descrição.</strong> Seu treinamento combina preparo físico e precisão.</p>
          <p><strong>Efeito.</strong> Você se torna treinado em Atletismo ou Acrobacia, à sua escolha.</p>
        </>}
        sing2={<>
          <p><strong>Descrição.</strong> Para você, aço e magia são partes da mesma equação.</p>
          <p><strong>Efeito.</strong> Você aprende 1 truque arcano de 1 ou 2 ações que exija ataque mágico ou salvamento. Ele se torna uma magia inata arcana que utiliza Inteligência como atributo de conjuração. Você também ganha:</p>
          <p><strong>Convergência de Impacto</strong> (2 Ações)<br /><code>[Arcane] [Concentrate]</code><br /><strong>Frequência:</strong> Uma vez por Preparações Diárias.<br /><strong>Requisitos:</strong> Empunhar uma arma corpo a corpo.</p>
          <p>Conjure o truque concedido por esta singularidade através da arma e realize um Strike corpo a corpo. A atividade conta como dois ataques, mas a penalidade por ataques múltiplos aumenta somente após sua conclusão.</p>
          <ul>
            <li><strong>Truque com ataque mágico:</strong> O resultado do Strike determina o grau de sucesso da arma e da magia. Em Falha ou Falha Crítica, o uso da habilidade não é gasto.</li>
            <li><strong>Truque com salvamento:</strong> O alvo realiza o salvamento mesmo se o Strike falhar. Em Falha Crítica, a magia é interrompida e o uso não é gasto. Uma Falha normal gasta o uso.</li>
          </ul>
          <p>Quando o Strike acerta, combine o dano da arma e da magia para determinar resistências e fraquezas.</p>
          <p><strong>Interação com Magus:</strong> Uma vez por Preparações Diárias, após resolver um Spellstrike, se não estiver Stupefied, você pode ficar Stupefied 1 para recarregá-lo imediatamente.</p>
        </>}
        sing3={<>
          <p><strong>Descrição.</strong> Seu corpo se fortaleceu para suportar o esforço da canalização arcana.</p>
          <p><strong>Efeito.</strong> Seu máximo de Pontos de Vida aumenta em 2.</p>
        </>}
        sing4={<>
          <p><strong>Descrição.</strong> Você transforma a sobrecarga de sua mente em poder para sua lâmina.</p>
          <p><strong>Efeito.</strong> Enquanto estiver Stupefied, magias que causem dano usadas em Convergência de Impacto ou Spellstrike causam dano adicional igual a 2 × seu valor de Stupefied, até +6. Escolha um dos tipos de dano da magia para esse dano adicional. Você também ganha:</p>
          <p><strong>Ruptura Sináptica</strong> (Ação Livre)<br /><code>[Arcane]</code><br /><strong>Frequência:</strong> Uma vez por Preparações Diárias.<br /><strong>Gatilho:</strong> Você falha no flat check de Stupefied ao conjurar um truque através de Convergência de Impacto ou Spellstrike.</p>
          <p>O truque é resolvido normalmente, em vez de ser interrompido. Se causar dano, acrescente 1d6 por ponto de Stupefied, até 3d6, de um dos tipos de dano do truque, à sua escolha.</p>
          <p>Após resolver completamente Convergência de Impacto ou Spellstrike, reduza a 0 todo o Stupefied recebido através de habilidades Asura.</p>
        </>}
        talentos={{
          ...talentosPendentes,
          1: <>
            <TalentoCard
              titulo="Extrapolação Cinética"
              img="/images/asura/herancas/extrapolacao-cinetica.jpg"
              tags="Asura · Taumacinético · Combate · Sobrecarga"
              descricao="Você aprendeu a converter o excesso de atividade mental em energia cinética, conduzindo-a através de sua arma. Ao desferir um golpe, uma projeção arcana reproduz e prolonga seu movimento, propagando a força do impacto para além do alcance natural da arma."
              efeito={<>
                <p>Você recebe a ação <strong>Propagar Impacto</strong>.</p>
                <p><strong>Propagar Impacto</strong> (1 Ação)<br />
                  <code>[Arcane] [Concentrate]</code><br />
                  <strong>Requisitos.</strong> Você está empunhando uma arma corpo a corpo, iniciou seu turno Stupefied, ainda possui essa condição e não gastou nenhuma das ações disponíveis neste turno.</p>
                <p><strong>Área.</strong> Linha de 15 pés.<br />
                  <strong>Salvamento.</strong> Reflex básico contra sua DC de classe ou DC de magia, a que for maior.</p>
                <p>Você desfere um golpe com sua arma, projetando uma manifestação arcana de seu movimento através da área. As criaturas na linha sofrem dano igual aos dados de dano da arma empunhada, preservando seu tipo de dano original, sem adicionar seu modificador de atributo.</p>
                <p>Para determinar o dano, considere também as alterações nos dados de dano da arma, os bônus e os danos adicionais provenientes de suas propriedades, runas, magias e demais efeitos que aumentariam o dano de um Strike realizado com ela. Cada parcela de dano preserva seu respectivo tipo. Efeitos exclusivos de acertos críticos não se aplicam.</p>
                <p>Esta habilidade não constitui um Strike e não sofre nem aumenta sua Multiple Attack Penalty.</p>
                <p><strong>Sobrecarga Mental.</strong> Após resolver esta habilidade, reduza em 1 o valor de Stupefied recebido através de habilidades Asura.</p>
                <p><strong>Interação com Magus.</strong> Uma vez a cada 10 minutos, ao concluir <strong>Propagar Impacto</strong>, você pode recarregar seu Spellstrike.</p>
                <p><strong>Recuperação.</strong> Após utilizar <strong>Propagar Impacto</strong>, você precisa gastar <strong>1 ação</strong> com o traço <strong>Manipulate</strong> para recuperar seu uso.</p>
              </>}
            />
            <TalentoCard
              titulo="Ponto de Apoio"
              img="/images/asura/herancas/ponto-de-apoio.jpg"
              tags="Asura · Taumacinético · Mobilidade · Arcano"
              descricao="Você aprendeu a manipular as forças cinéticas que atuam sobre sua arma, permitindo que ela permaneça temporariamente suspensa no espaço. Ao utilizar sua própria arma como ponto de apoio, você consegue impulsionar seu corpo, deslizar pelo ar e amortecer quedas que normalmente seriam perigosas."
              efeito={<>
                <p>Você recebe as habilidades <strong>Deslize Cinético</strong> e <strong>Ancoragem Aérea</strong>.</p>
                <p><strong>Deslize Cinético</strong> (1 Ação)<br />
                  <code>[Arcane] [Move]</code><br />
                  <strong>Frequência.</strong> Uma vez a cada <strong>10 minutos</strong>.<br />
                  <strong>Requisito.</strong> Você está empunhando uma arma corpo a corpo e sobre uma superfície sólida.</p>
                <p>Você posiciona sua arma sob seus pés e desliza sobre ela através do ar. Desloque-se até <strong>15 pés horizontalmente</strong>, podendo alcançar uma superfície até <strong>5 pés acima</strong> daquela de onde partiu, sem realizar testes de Athletics.</p>
                <p>Durante esse movimento, você ignora terreno difícil terrestre e pode passar por cima de uma criatura <strong>Média ou menor</strong> sem realizar Tumble Through, desde que exista espaço suficiente para sua passagem. Assim como Step, esse deslocamento não desencadeia reações provocadas pelo movimento.</p>
                <p>Ao final do deslocamento, você pode permanecer sobre sua arma até o final do seu turno atual, utilizando-a como superfície sólida para realizar um novo Leap. Enquanto estiver sobre ela, você não pode utilizá-la para realizar ataques.</p>
                <p>Ao deixar sua arma ou ao final do turno, ela retorna automaticamente às suas mãos. Caso não esteja sobre uma superfície capaz de sustentá-lo ao final do turno, você cai normalmente.</p>
                <p><strong>Recuperação.</strong> Ao utilizar <strong>Convergência de Impacto</strong>, você recupera o uso de Deslize Cinético.</p>
                <p><strong>Ancoragem Aérea</strong> (Reação)<br />
                  <code>[Arcane] [Concentrate]</code><br />
                  <strong>Gatilho.</strong> Você está prestes a atingir uma superfície em decorrência de uma queda.<br />
                  <strong>Requisito.</strong> Você está empunhando uma arma corpo a corpo.</p>
                <p>Você fixa momentaneamente sua arma no espaço, utilizando-a para desacelerar sua queda. Para determinar o dano recebido, considere a distância da queda <strong>20 pés menor</strong>.</p>
                <p>Caso não sofra dano da queda, você pode aterrissar de pé em um espaço desocupado a até 5 pés do ponto em que normalmente aterrissaria.</p>
              </>}
            />
            <TalentoCard
              titulo="Guarda Residual"
              img="/images/asura/herancas/guarda-residual.jpg"
              tags="Asura · Taumacinético · Arcano · Defesa"
              descricao="A energia arcana conduzida através de sua arma permanece brevemente suspensa no espaço após cada golpe, preservando uma projeção translúcida de sua trajetória. Com um estímulo mental, você consegue redirecionar essa projeção para interceptar ataques inimigos."
              efeito={<>
                <p>Após realizar um Strike com uma arma corpo a corpo, uma projeção arcana dessa arma permanece até o início do seu próximo turno. Durante esse período, você pode utilizar a reação <strong>Interceptar Golpe</strong>.</p>
                <p><strong>Interceptar Golpe</strong> (Reação)<br />
                  <code>[Arcane] [Concentrate]</code><br />
                  <strong>Gatilho.</strong> Você ou um aliado adjacente a você sofreria dano proveniente de um ataque.</p>
                <p>Você redireciona a projeção arcana de sua arma para interceptar o ataque. Role os dados de dano da arma que originou a projeção, incluindo os dados adicionais provenientes de runas de <strong>Striking</strong>, e reduza o dano recebido pela criatura em uma quantidade igual ao resultado da rolagem, até um mínimo de 0.</p>
                <p>Não inclua modificadores de atributo, bônus de dano ou dados adicionais provenientes de runas de propriedade, magias ou outros efeitos.</p>
                <p><strong>Recuperação.</strong> Após utilizar <strong>Interceptar Golpe</strong>, você precisa gastar <strong>1 ação</strong> com o traço <strong>Manipulate</strong> para recuperar seu uso.</p>
              </>}
            />
          </>
        }}
      />

      <HerancaCard
        identificador="Herança"
        titulo="Elementalista"
        placeholder="🧠"
        descricao="O Elementalista possui uma compreensão intuitiva das propriedades que governam as manifestações elementais. Ao concentrar seus estudos em um elemento específico, consegue reconhecer sua presença e identificar suas interações com diferentes criaturas. O domínio desses princípios permite que ele converta manifestações elementais e atenue os efeitos da energia que o atinge."
        elemento="Arcano · Elemental"
        sing1={<>
          <p><strong>Descrição.</strong> Seu estudo dos elementos lhe deu uma sólida compreensão dos fenômenos naturais e das estruturas mágicas que os governam.</p>
          <p><strong>Efeito.</strong> Você se torna Treinado em Natureza. Caso já seja Treinado em Natureza por outra fonte, você pode se tornar Treinado em Arcana, Occultism ou em uma perícia de Lore relacionada à magia, elementos ou fenômenos naturais, a critério do GM.</p>
        </>}
        sing2={<>
          <p><strong>Descrição.</strong> Durante suas preparações, você escolhe um fenômeno elemental para transformar no centro de seus estudos, analisando suas manifestações até reconhecer padrões que passariam despercebidos por outras mentes.</p>
          <p><strong>Efeito.</strong> Durante suas Preparações Diárias, escolha Fogo, Frio ou Eletricidade como sua Hipótese Elemental. Essa escolha permanece até suas próximas Preparações Diárias. Ao utilizar Detect Magic, você também consegue discernir se uma fonte mágica detectada possui uma associação significativa com o elemento escolhido.</p>
          <p>Ademais, recebe +1 de bônus de circunstância em Recall Knowledge para identificar Fraquezas, Resistências ou Imunidades relacionadas ao elemento de sua Hipótese Elemental.</p>
          <p>Você também ganha a seguinte magia inata arcana:</p>
          <p><strong>Axioma Elemental</strong> (1 Ação)<br /><code>[Arcane] [Attack]</code><br /><strong>Alcance:</strong> 30 pés<br /><strong>Frequência:</strong> Uma vez a cada 10 minutos</p>
          <p>Faça um spell attack contra uma criatura no alcance. Em um sucesso, você causa 1d4 de dano correspondente ao elemento de sua Hipótese Elemental. O dano aumenta em 1d4 no 3º nível e a cada 2 níveis posteriormente.</p>
          <p>Sempre que você se tornar Stupefied, caso não estivesse Stupefied anteriormente, recupere imediatamente o uso de Axioma Elemental.</p>
        </>}
        sing3={<>
          <p><strong>Descrição.</strong> Para você, diferentes manifestações elementais são apenas formas distintas de expressar a mesma estrutura mágica. Com a fórmula correta, uma pode ser reinterpretada como outra.</p>
          <p><strong>Efeito.</strong> Você ganha a seguinte habilidade:</p>
          <p><strong>Metáfora Elemental</strong> (Ação Livre)<br /><code>[Arcane] [Concentrate]</code><br /><strong>Frequência:</strong> Uma vez por Preparações Diárias<br /><strong>Gatilho:</strong> Você conjura uma magia que causaria dano de Fogo, Frio ou Eletricidade a uma ou mais criaturas.</p>
          <p>Altere todo o dano de Fogo, Frio ou Eletricidade causado pela magia para o tipo correspondente à sua Hipótese Elemental. Após resolver a magia, você fica Stupefied 1. Caso já possua um valor maior de Stupefied, ele não é reduzido.</p>
        </>}
        sing4={<>
          <p><strong>Descrição.</strong> Ser exposto diretamente ao objeto de seus estudos fornece dados que nenhuma teoria poderia reproduzir. Mesmo sob ataque, sua mente analisa padrões, falhas e propriedades da energia que o atinge.</p>
          <p><strong>Efeito.</strong> Você ganha a seguinte habilidade:</p>
          <p><strong>Decodificação Elemental</strong> (Reação)<br /><code>[Arcane] [Concentrate]</code><br /><strong>Frequência:</strong> Uma vez por hora<br /><strong>Gatilho:</strong> Você sofreria dano correspondente ao elemento de sua Hipótese Elemental, causado por uma criatura hostil ou hazard.</p>
          <p>Reduza o dano recebido em uma quantidade igual a 2 × seu nível. Em seguida, recupere o uso de Metáfora Elemental e fique Stupefied 1. Caso já possua um valor maior de Stupefied, ele não é reduzido.</p>
        </>}
        talentos={{
          ...talentosPendentes,
          1: <>
            <TalentoCard
              titulo="Bifurcação Elemental"
              img="/images/asura/herancas/bifurcacao-elemental.jpg"
              tags="Asura · Elementalista · Combate · Sobrecarga"
              descricao="Você aprendeu a converter o excesso de atividade mental em uma concentração excepcional de energia elemental. Ao atingir seu limite de estabilidade, essa energia se propaga para além do ponto de impacto, manifestando-se em labaredas, fragmentos cristalinos ou arcos elétricos, conforme sua Hipótese Elemental."
              efeito={<>
                <p>Você recebe a ação <strong>Bifurcação</strong>.</p>
                <p><strong>Bifurcação</strong> (1 Ação)<br />
                  <code>[Arcane] [Concentrate]</code><br />
                  <strong>Requisitos.</strong> Você iniciou seu turno Stupefied, ainda possui essa condição e não gastou nenhuma das ações disponíveis neste turno.</p>
                <p>Até o final do seu turno atual, a próxima utilização de <strong>Axioma Elemental</strong> tem seu alcance aumentado para <strong>60 pés</strong> e seus dados de dano aumentados de d4 para <strong>d6</strong>.</p>
                <p>Ademais, você pode escolher uma segunda criatura inimiga adjacente ao alvo principal. Utilize a mesma jogada de ataque de magia e a mesma rolagem de dano para ambas as criaturas, comparando o resultado do ataque individualmente com suas respectivas CAs. O dano causado ao alvo secundário é reduzido à <strong>metade</strong>.</p>
                <p>A Multiple Attack Penalty não aumenta entre os alvos e essa conjuração conta como um único ataque para fins de determinação dessa penalidade.</p>
                <p><strong>Sobrecarga Mental.</strong> Após resolver <strong>Bifurcação</strong>, reduza em 1 o valor de Stupefied recebido através de habilidades Asura.</p>
                <p><strong>Recuperação.</strong> Após utilizar <strong>Bifurcação</strong>, você precisa gastar <strong>1 ação</strong> com o traço <strong>Manipulate</strong> para recuperar seu uso.</p>
              </>}
            />
            <TalentoCard
              titulo="Contraprova Elemental"
              img="/images/asura/herancas/contraprova-elemental.jpg"
              tags="Asura · Elementalista · Conhecimento · Elemental"
              descricao="Uma hipótese somente permanece válida enquanto as evidências a sustentam. Sua capacidade de analisar as propriedades elementais de outras criaturas permite que você reformule rapidamente suas teorias e identifique maneiras mais eficientes de explorar suas vulnerabilidades."
              efeito={<>
                <p>Você recebe a ação livre <strong>Reformular Hipótese</strong>.</p>
                <p><strong>Reformular Hipótese</strong> (Ação Livre)<br />
                  <code>[Concentrate]</code><br />
                  <strong>Frequência.</strong> Uma vez por hora.<br />
                  <strong>Gatilho.</strong> Você identifica uma Fraqueza, Resistência ou Imunidade a Fogo, Frio ou Eletricidade de uma criatura através de Recall Knowledge.</p>
                <p>Você pode alterar sua <strong>Hipótese Elemental</strong> para Fogo, Frio ou Eletricidade, à sua escolha. Essa alteração permanece até suas próximas Preparações Diárias ou até que você utilize esta habilidade novamente.</p>
                <p>Ademais, caso tenha identificado uma Fraqueza correspondente à sua Hipótese Elemental, independentemente de ter alterado sua escolha, aumente o valor dessa Fraqueza em uma quantidade igual à <strong>metade do seu nível (mínimo 1)</strong> até o final do seu próximo turno.</p>
              </>}
            />
            <TalentoCard
              titulo="Conservação de Energia"
              img="/images/asura/herancas/conservacao-de-energia.jpg"
              tags="Asura · Elementalista · Invenção · Elemental"
              descricao="Seus estudos sobre a conservação de energia permitiram desenvolver pequenos cristais capazes de absorver, armazenar e reproduzir manifestações elementais. Embora relativamente estáveis, a ruptura deliberada de sua estrutura cristalina provoca uma liberação descontrolada da energia acumulada."
              efeito={<>
                <p>Durante suas Preparações Diárias, você confecciona <strong>três Cristais Elementais</strong>, escolhendo individualmente o elemento de cada um, independentemente de sua Hipótese Elemental. Você pode confeccionar múltiplos cristais do mesmo elemento.</p>
                <p>Seus cristais possuem Bulk desprezível e perdem suas propriedades durante suas próximas Preparações Diárias. Você recebe as ações <strong>Manipular Energia</strong> e <strong>Fragmentar Cristal</strong>.</p>
                <p><strong>Manipular Energia</strong> (1 Ação)<br />
                  <code>[Arcane] [Manipulate]</code><br />
                  <strong>Frequência.</strong> Uma vez a cada 10 minutos por cristal.<br />
                  <strong>Requisito.</strong> Você está empunhando um Cristal Elemental.</p>
                <p>Você utiliza seu cristal para absorver ou liberar pequenas quantidades de energia elemental através do toque, conforme seu elemento.</p>
                <div className="talento-tabela-rolagem" role="region" aria-label="Cristais de Conservação de Energia" tabIndex={0}>
                  <table aria-label="Aplicações de Manipular Energia por cristal">
                    <thead>
                      <tr><th scope="col">Cristal</th><th scope="col">Aplicações</th></tr>
                    </thead>
                    <tbody>
                      <tr><td><strong>Fogo</strong></td><td>Extinguir pequenas chamas, aquecer objetos e ambientes ou incendiar materiais inflamáveis.</td></tr>
                      <tr><td><strong>Frio</strong></td><td>Congelar pequenas quantidades de líquido, resfriar objetos ou conservar materiais perecíveis.</td></tr>
                      <tr><td><strong>Eletricidade</strong></td><td>Absorver pequenas descargas elétricas, produzir faíscas ou fornecer energia a pequenos mecanismos por até 1 minuto.</td></tr>
                    </tbody>
                  </table>
                </div>
                <p>Essa ação não consome o cristal, não pode causar dano diretamente a criaturas nem neutralizar efeitos mágicos. Outras aplicações de natureza semelhante podem ser permitidas a critério do GM.</p>
                <p>Você pode utilizar <strong>Fragmentar Cristal</strong> mesmo durante a recarga do cristal.</p>
                <p><strong>Fragmentar Cristal</strong> (1 Ação)<br />
                  <code>[Arcane] [Manipulate]</code><br />
                  <strong>Requisito.</strong> Você possui uma mão livre ou está empunhando um Cristal Elemental.<br />
                  <strong>Alcance.</strong> 30 pés.<br />
                  <strong>Área.</strong> Explosão de 5 pés.<br />
                  <strong>Duração.</strong> 1 minuto.</p>
                <p>Você saca e arremessa um de seus Cristais Elementais contra uma superfície dentro do alcance. O cristal se estilhaça, espalhando fragmentos instáveis de energia elemental pela área, tornando-a <strong>terreno perigoso</strong>.</p>
                <p>Cada criatura que se deslocar pela área sofre <strong>1 ponto de dano</strong> correspondente ao elemento do cristal para cada quadrado percorrido dentro dela. Esse dano aumenta em 1 no 5º nível e a cada 4 níveis posteriormente.</p>
                <p>O cristal é destruído após a utilização. Áreas sobrepostas de Fragmentar Cristal não acumulam seus efeitos.</p>
              </>}
            />
          </>
        }}
      />

      <HerancaCard
        identificador="Herança"
        titulo="Tecnosináptico"
        placeholder="🧠"
        descricao="O Tecnosináptico possui uma facilidade natural para compreender o funcionamento de mecanismos e a interação entre seus componentes. Essa aptidão permite que ele identifique dispositivos tecnológicos e desenvolva engenhocas destinadas a diferentes finalidades. Ao acelerar seu processamento mental, consegue executar reparos emergenciais e reconstruir invenções anteriormente utilizadas."
        elemento="Mecânica · Invenção"
        sing1={<>
          <p><strong>Descrição.</strong> Sua mente possui uma facilidade incomum para compreender mecanismos, desmontar estruturas e imaginar como diferentes peças poderiam funcionar em conjunto.</p>
          <p><strong>Efeito.</strong> Você se torna Treinado em Crafting ou Thievery, à sua escolha. Caso já seja Treinado na perícia escolhida por outra fonte, você pode se tornar Treinado em Arcana, Nature, Occultism, Religion, Society ou em uma Lore relacionada à tecnologia, a critério do GM.</p>
        </>}
        sing2={<>
          <p><strong>Descrição.</strong> Máquinas não são silenciosas para você. Fluxos de energia, peças em movimento e pequenos desvios em mecanismos formam padrões que sua mente reconhece quase instintivamente.</p>
          <p><strong>Efeito.</strong> Ao utilizar Detect Magic, você também consegue distinguir a presença de fontes tecnológicas ativas, como Construtos, Inovações, engenhocas, dispositivos energizados e mecanismos complexos em funcionamento. Ademais, recebe +1 de bônus de circunstância em testes de Crafting para Recall Knowledge sobre Construtos, invenções, Inovações e mecanismos complexos, assim como em testes de Thievery para Disable a Device quando o alvo for um mecanismo ou dispositivo tecnológico.</p>
          <p><strong>Interação com Inventor:</strong> Se você possuir a classe Inventor, a DC do flat check realizado após utilizar uma ação com o traço Unstable é reduzida de 15 para 14.</p>
        </>}
        sing3={<>
          <p><strong>Descrição.</strong> Sua mente transforma problemas cotidianos em protótipos descartáveis. Algumas peças, uma boa hipótese e uma quantidade questionável de confiança costumam ser suficientes para produzir exatamente a ferramenta necessária.</p>
          <p><strong>Efeito.</strong> Durante suas Preparações Diárias, escolha 3 Engenhocas diferentes da tabela abaixo e construa uma unidade de cada uma. Cada Engenhoca possui Bulk L, é consumida após sua utilização e não pode ser escolhida mais de uma vez durante as mesmas Preparações Diárias.</p>
          <p>Você não pode ativar Engenhocas enquanto estiver Stupefied. Para ativar uma Engenhoca, ela deve estar a até 30 pés de você e em sua linha de visão, salvo quando especificado o contrário. Caso ative uma segunda Engenhoca durante a mesma rodada, após resolver seus efeitos você fica Stupefied 1.</p>
          <details className="heranca-secao">
            <summary>Consultar Engenhocas</summary>
            <div className="talento-tabela-rolagem" role="region" aria-label="Efeitos das Engenhocas" tabIndex={0}>
              <table aria-label="Engenhocas do Tecnosináptico">
                <thead>
                  <tr><th scope="col">Engenhoca</th><th scope="col">Efeito</th></tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Restaurador de Integridade Estrutural</strong></td>
                    <td>Acople a Engenhoca a um escudo. Quando o escudo sofrer dano através de Shield Block, você pode ativá-la como reação para restaurar 4 HP ao escudo após o dano ser aplicado. A restauração aumenta para 8 como Expert em Crafting, 12 como Master e 16 como Legendary. Caso você tenha utilizado sua reação para realizar o Shield Block, pode ativar a Engenhoca como parte dessa mesma reação.</td>
                  </tr>
                  <tr>
                    <td><strong>Corretor Vetorial de Trajetória</strong></td>
                    <td>Acoplar esta Engenhoca a uma munição exige 1 ação com o traço Manipulate. Quando a munição for utilizada em um Strike, você pode consumir a Engenhoca para ignorar o bônus de AC concedido por Lesser Cover, Standard Cover ou Greater Cover. Ela não permite atingir um alvo completamente protegido por cobertura.</td>
                  </tr>
                  <tr>
                    <td><strong>Proxy Taumatúrgico</strong></td>
                    <td>A Engenhoca pode ser carregada por uma criatura, presa a um objeto ou permanecer em qualquer outro local adequado. Quando você conjurar uma magia, pode consumi-la como ação livre para considerar a posição do Proxy como a origem da magia ao determinar alcance e linha de efeito. Não funciona com magias de alcance pessoal ou Emanations.</td>
                  </tr>
                  <tr>
                    <td><strong>Compensador de Momento Reverso</strong></td>
                    <td>Acople a Engenhoca a uma arma com Backswing. Quando o usuário dessa arma acertar um Strike após ter falhado em um Strike anterior com ela durante o mesmo turno, você pode consumir a Engenhoca como reação para adicionar 1d4 de dano ao ataque. O dano aumenta em 1d4 nos níveis 5, 9, 13 e 17. Você não precisa ser o usuário da arma para ativá-la.</td>
                  </tr>
                  <tr>
                    <td><strong>Redistribuidor de Momento Angular</strong></td>
                    <td>Acople a Engenhoca a uma arma com Sweep. Quando o usuário obtiver uma Falha, mas não uma Falha Crítica, em um Strike contra uma segunda ou terceira criatura diferente durante seu turno, você pode consumir a Engenhoca como reação. O alvo sofre 1d4 de dano do mesmo tipo físico da arma. O dano aumenta em 1d4 nos níveis 5, 9, 13 e 17. Você não precisa ser o usuário da arma para ativá-la.</td>
                  </tr>
                  <tr>
                    <td><strong>Estabilizador Somático de Contingência</strong></td>
                    <td>Acople a Engenhoca a uma criatura. Quando o portador sofrer dano físico de um acerto crítico e permanecer acima de 0 HP, você pode consumi-la como reação para restaurar 1d6 HP. A cura aumenta em 1d6 nos níveis 5, 9, 13 e 17. Esta Engenhoca não pode curar criaturas com o traço Void Healing.</td>
                  </tr>
                  <tr>
                    <td><strong>Sonda Parallax</strong></td>
                    <td>Com 1 ação, lance a Sonda em um espaço desocupado a até 30 pés. Até o início do seu próximo turno, você pode enxergar e ouvir a partir do espaço ocupado por ela. A Sonda não exige linha de visão após ser lançada. Ao final do efeito, ela é consumida.</td>
                  </tr>
                  <tr>
                    <td><strong>Fixador Vetorial Autônomo</strong></td>
                    <td>Com 1 ação, dispare o Fixador contra uma superfície adequada. Ele cria um ponto de ancoragem capaz de prender uma corda e auxiliar em escaladas, descidas, travessias ou sustentação de objetos. O Fixador permanece funcional por 10 minutos ou até você desativá-lo, sendo então consumido.</td>
                  </tr>
                  <tr>
                    <td><strong>Matriz Instrumental Polimórfica</strong></td>
                    <td>Com 1 ação, transforme a Engenhoca em um healer's toolkit, thieves' toolkit, picareta, pá, ferramentas simples de construção ou pé de cabra. Ela fornece os instrumentos necessários para uma única atividade ou tarefa apropriada, sem conceder bônus de item, sendo consumida ao final dessa utilização.</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="heranca-secao-corpo">A progressão de dano e cura das Engenhocas correspondentes é de 1 dado nos níveis 1 a 4, 2 dados no 5º nível, 3 dados no 9º, 4 dados no 13º e 5 dados no 17º.</p>
          </details>
        </>}
        sing4={<>
          <p><strong>Descrição.</strong> Para você, uma engenhoca utilizada não é necessariamente uma engenhoca perdida. Sob pressão, sua mente consegue reconstruir componentes descartados ou executar reparos que normalmente exigiriam muito mais cuidado, embora esse processamento acelerado cobre seu preço.</p>
          <p><strong>Efeito.</strong> Você ganha a seguinte habilidade:</p>
          <p><strong>Recalibração de Campo</strong> (2 Ações)<br /><code>[Concentrate]</code><br /><strong>Requisito:</strong> Você não está Stupefied.</p>
          <p>Escolha um dos efeitos abaixo. Cada efeito pode ser utilizado uma vez por Preparações Diárias.</p>
          <p><strong>Reparo de Emergência:</strong> Faça um teste de Crafting para Repair um escudo, Construto ou dispositivo tecnológico adjacente. A atividade leva apenas 2 ações e restaura metade dos HP que seriam restaurados por uma utilização normal de Repair.</p>
          <p><strong>Reciclagem de Engenhocas:</strong> Faça um teste de Crafting contra a DC padrão do seu nível. Em um Sucesso, recupere uma Engenhoca consumida desde suas últimas Preparações Diárias. Em um Sucesso Crítico, recupere duas Engenhocas consumidas.</p>
          <p>Após resolver qualquer um dos efeitos, você fica Stupefied 1.</p>
        </>}
        talentos={{
          ...talentosPendentes,
          1: <>
            <TalentoCard
              titulo="Engenharia Reversa"
              img="/images/asura/herancas/engenharia-reversa.jpg"
              tags="Asura · Tecnosináptico · Combate · Sobrecarga"
              descricao="Mesmo após cumprirem sua finalidade, suas invenções ainda possuem componentes de valor inestimável. Com alguns ajustes improvisados e uma rápida análise de suas propriedades, você consegue transformar sucatas aparentemente inúteis em projéteis surpreendentemente eficientes."
              efeito={<>
                <p>Você recebe a ação <strong>Descarte Balístico</strong>.</p>
                <p><strong>Descarte Balístico</strong> (1 Ação)<br />
                  <code>[Attack] [Concentrate]</code><br />
                  <strong>Requisitos.</strong> Você iniciou seu turno Stupefied, ainda possui essa condição e não gastou nenhuma das ações disponíveis neste turno. Você possui pelo menos uma Engenhoca consumida e ainda não recuperada desde suas últimas Preparações Diárias.</p>
                <p><strong>Alcance.</strong> 30 pés.</p>
                <p>Faça um ataque à distância contra uma criatura, utilizando Destreza e sua proficiência com armas simples. A sucata é considerada uma arma improvisada, mas você ignora a penalidade de −2 normalmente aplicada a esses ataques.</p>
                <p>Em um acerto, você causa <strong>1d6 + seu modificador de Inteligência</strong> de dano Cortante, Perfurante ou Contundente, à sua escolha. O dano aumenta em 1d6 nos níveis 5, 9, 13 e 17.</p>
                <p><strong>Propriedades Residuais.</strong> Ao consumir uma Engenhoca, você pode guardar um resíduo de <strong>Bulk L</strong> até suas próximas Preparações Diárias. Você pode descartá-lo a qualquer momento. Antes da rolagem de <strong>Descarte Balístico</strong>, você pode consumir um dos resíduos que carrega, à sua escolha, para aplicar a propriedade correspondente ao disparo, independentemente do resultado.</p>
                <p>Disparos convencionais não exigem resíduos. Ao recuperar uma Engenhoca através de <strong>Reciclagem de Engenhocas</strong>, você perde o resíduo correspondente, caso ainda o possua.</p>
                <details className="heranca-secao">
                  <summary>Consultar propriedades residuais</summary>
                  <div className="talento-tabela-rolagem" role="region" aria-label="Propriedades residuais das Engenhocas" tabIndex={0}>
                    <table aria-label="Propriedades residuais de Descarte Balístico">
                      <thead>
                        <tr><th scope="col">Engenhoca</th><th scope="col">Propriedade Residual</th></tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td><strong>Restaurador de Integridade Estrutural</strong></td>
                          <td>Ao acertar uma criatura Large ou menor, empurre-a 5 pés para longe de você, ou 10 pés em um Sucesso Crítico.</td>
                        </tr>
                        <tr>
                          <td><strong>Corretor Vetorial de Trajetória</strong></td>
                          <td>O ataque ignora os benefícios de Lesser Cover e Standard Cover.</td>
                        </tr>
                        <tr>
                          <td><strong>Proxy Taumatúrgico</strong></td>
                          <td>O alcance do disparo aumenta para 60 pés.</td>
                        </tr>
                        <tr>
                          <td><strong>Compensador de Momento Reverso</strong></td>
                          <td>Você pode substituir a jogada de ataque por um salvamento básico de Reflex contra uma DC igual a 10 + seu modificador de Inteligência + seu bônus de proficiência com armas simples. Nesse caso, a habilidade perde o traço Attack e não aumenta sua MAP.</td>
                        </tr>
                        <tr>
                          <td><strong>Redistribuidor de Momento Angular</strong></td>
                          <td>Escolha um segundo inimigo adjacente ao alvo. Utilize as mesmas rolagens de ataque e dano, comparando individualmente suas CAs. O alvo secundário sofre metade do dano. O disparo conta como um único ataque para fins de MAP.</td>
                        </tr>
                        <tr>
                          <td><strong>Estabilizador Somático de Contingência</strong></td>
                          <td>Ao acertar, um aliado adjacente ao alvo recupera PV iguais à metade do dano causado. Para determinar a cura, trate um Sucesso Crítico como um Sucesso. Não beneficia criaturas com Void Healing.</td>
                        </tr>
                        <tr>
                          <td><strong>Sonda Parallax</strong></td>
                          <td>Ao acertar, o alvo fica Off-Guard contra o próximo Strike realizado contra ele até o início do seu próximo turno.</td>
                        </tr>
                        <tr>
                          <td><strong>Fixador Vetorial Autônomo</strong></td>
                          <td>Ao acertar, o alvo sofre uma penalidade de circunstância de 10 pés em seus deslocamentos durante 1 minuto. Ele pode gastar 1 ação com o traço Manipulate para encerrar o efeito antecipadamente.</td>
                        </tr>
                        <tr>
                          <td><strong>Matriz Instrumental Polimórfica</strong></td>
                          <td>Os dados de dano do disparo aumentam de d6 para d8.</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </details>
                <p><strong>Sobrecarga Mental.</strong> Após resolver <strong>Descarte Balístico</strong>, reduza em 1 o valor de Stupefied recebido através de habilidades Asura.</p>
                <p><strong>Interação com Inventor.</strong> Se você possuir a classe Inventor, pode superaquecer os componentes utilizados em <strong>Descarte Balístico</strong>, causando <strong>1 ponto de dano de Fogo adicional por dado de dano base do disparo</strong>.</p>
                <p><strong>Recuperação.</strong> Após utilizar <strong>Descarte Balístico</strong>, você precisa gastar <strong>1 ação</strong> com o traço <strong>Manipulate</strong> para recuperar seu uso.</p>
              </>}
            />
            <TalentoCard
              titulo="Projeto em Aberto"
              img="/images/asura/herancas/projeto-em-aberto.jpg"
              tags="Asura · Tecnosináptico · Invenção · Versatilidade"
              descricao="Você desenvolveu uma metodologia de construção modular que permite compartilhar componentes entre diferentes invenções. Ao adiar a instalação de determinadas peças ou reorganizar mecanismos existentes, você consegue adaptar suas Engenhocas às necessidades do momento."
              efeito={<>
                <p>Durante suas Preparações Diárias, você pode deixar uma de suas três Engenhocas parcialmente construída, adiando a escolha de sua finalidade. Essa Engenhoca é considerada um <strong>Projeto em Aberto</strong>, possui <strong>Bulk L</strong> e não pode ser ativada enquanto estiver incompleta.</p>
                <p>Você pode manter apenas um Projeto em Aberto simultaneamente e recebe as habilidades <strong>Finalizar Projeto</strong> e <strong>Revisar Projeto</strong>.</p>
                <p><strong>Finalizar Projeto</strong> (1 Ação)<br />
                  <code>[Manipulate]</code><br />
                  <strong>Requisito.</strong> Você possui um Projeto em Aberto.</p>
                <p>Conclua a construção de seu Projeto em Aberto, transformando-o em uma Engenhoca à sua escolha que ainda não tenha sido preparada desde suas últimas Preparações Diárias.</p>
                <p><strong>Revisar Projeto</strong> (10 minutos)<br />
                  <code>[Exploration] [Manipulate]</code><br />
                  <strong>Frequência.</strong> Uma vez por Preparações Diárias.<br />
                  <strong>Requisito.</strong> Você não possui um Projeto em Aberto.</p>
                <p>Desmonte parcialmente uma de suas Engenhocas ainda não utilizadas, transformando-a em um <strong>Projeto em Aberto</strong>. Você pode realizar essa atividade mesmo que tenha concluído todas as suas Engenhocas durante suas Preparações Diárias.</p>
              </>}
            />
            <TalentoCard
              titulo="Autômato de Bolso"
              img="/images/asura/herancas/automato-de-bolso.jpg"
              tags="Asura · Tecnosináptico · Invenção · Tecnologia"
              descricao="Seus estudos sobre miniaturização e transmissão de impulsos sinápticos permitiram desenvolver um pequeno autômato aracnídeo. Equipado com membros articulados e compartimentos adaptáveis, esse dispositivo funciona como uma extensão de sua conexão tecnosináptica, permitindo operar suas invenções mesmo em locais de difícil acesso."
              efeito={<>
                <p>Você constrói um autômato aracnídeo que funciona como um <strong>Familiar</strong>, seguindo suas regras habituais.</p>
                <p>Seu autômato possui as habilidades de familiar <strong>Climber</strong> e <strong>Construct</strong>, recebendo esta última independentemente do requisito de Tough. Essas duas habilidades são permanentes e não podem ser substituídas durante suas Preparações Diárias.</p>
                <p><strong>Integração Tecnológica.</strong> Você pode acoplar uma de suas Engenhocas por vez ao seu autômato. Enquanto estiver acoplada, a distância máxima para sua ativação aumenta para <strong>60 pés</strong>.</p>
                <p>Ao comandar seu autômato, ele pode utilizar <strong>1 de suas 2 ações</strong> para ativar uma Engenhoca acoplada cuja ativação normalmente exija 1 ação, considerando seu próprio espaço como origem do efeito. Para todos os demais requisitos e efeitos, considera-se que você ativou a Engenhoca.</p>
              </>}
            />
          </>
        }}
      />

      <HerancaCard
        identificador="Herança"
        titulo="Nexial"
        placeholder="🧠"
        descricao="O Nexial possui uma compreensão intuitiva das relações entre diferentes pontos do espaço. Através de pequenos portais temporários, consegue transportar objetos leves e realizar deslocamentos instantâneos de curta distância. À medida que aperfeiçoa seus cálculos dimensionais, torna-se capaz de estabelecer passagens suficientemente estáveis para transportar outras criaturas."
        elemento="Dimensional · Mobilidade"
        sing1={<>
          <p><strong>Descrição.</strong> Mesmo antes de conseguir produzir portais estáveis, você desenvolveu uma compreensão intuitiva das estruturas mágicas responsáveis por conectar diferentes pontos do espaço.</p>
          <p><strong>Efeito.</strong> Você se torna Treinado em Arcana. Se já for Treinado em Arcana por outra fonte, torne-se Treinado em Society ou em uma Lore relacionada a portais, teletransporte, fenômenos dimensionais ou estruturas espaciais, a critério do GM.</p>
        </>}
        sing2={<>
          <p><strong>Descrição.</strong> Você consegue abrir pares de pequenos portais temporários, permitindo que objetos leves atravessem instantaneamente a curta distância entre eles.</p>
          <p><strong>Efeito.</strong> Você recebe a ação Transposição da Matéria.</p>
          <p><strong>Transposição da Matéria</strong> (1 Ação)<br /><code>[Arcane] [Concentrate] [Teleportation]</code><br /><strong>Frequência:</strong> Uma vez a cada 10 minutos</p>
          <p>Escolha um objeto não mágico, Pequeno ou menor, de Bulk L ou inferior, a até 30 pés de você. O objeto deve estar completamente visível para você e não pode possuir qualquer grau de Cover em relação a você. Ele também não pode estar sendo carregado, vestido, empunhado, preso, fixado ou conectado a outra criatura, objeto ou superfície.</p>
          <p>Você abre dois pequenos portais interligados, um ao redor do objeto e outro próximo de você. O objeto atravessa os portais e reaparece instantaneamente em uma de suas mãos livres ou em um espaço desocupado adjacente a você.</p>
        </>}
        sing3={<>
          <p><strong>Descrição.</strong> Seus pequenos portais já são estáveis o suficiente para permitir sua própria passagem. Normalmente, a conexão dura apenas uma fração de segundo, mas sua mente pode ser forçada além de seus limites para calcular imediatamente uma segunda abertura.</p>
          <p><strong>Efeito.</strong> Você recebe a ação Salto Interespacial.</p>
          <p><strong>Salto Interespacial</strong> (1 Ação)<br /><code>[Arcane] [Concentrate] [Teleportation]</code><br /><strong>Frequência:</strong> Uma vez a cada 10 minutos</p>
          <p>Você abre um pequeno portal e se teleporta para um espaço desocupado que possa ver a até 10 pés.</p>
          <p>Após realizar esse teletransporte, caso não esteja Stupefied, você pode escolher ficar Stupefied 1. Se fizer isso, até o final do seu turno atual, você pode utilizar Salto Interespacial uma segunda vez como uma Free Action. Essa segunda utilização não conta contra a Frequência da habilidade.</p>
        </>}
        sing4={<>
          <p><strong>Descrição.</strong> Sua compreensão dos pequenos portais já permite envolver outra criatura em uma conexão espacial estável. Ao adaptar uma magia de deslocamento conhecida, você pode substituir o percurso entre dois pontos por uma passagem instantânea.</p>
          <p><strong>Efeito.</strong> Você recebe Friendfetch como uma magia arcana inata de Rank 1. Você pode conjurá-la uma vez por Preparações Diárias.</p>
          <p>Quando conjurar Friendfetch e escolher apenas uma criatura voluntária como alvo, você pode modificar a manifestação da magia. Em vez de realizar o movimento normalmente causado por Friendfetch, pequenos portais se abrem ao redor do alvo e no ponto de destino. A criatura se teleporta para qualquer espaço desocupado que você possa ver dentro do alcance da magia.</p>
          <p>Se escolher dois alvos, Friendfetch funciona normalmente.</p>
        </>}
        talentos={{
          ...talentosPendentes,
          1: <>
            <TalentoCard
              titulo="Inversão de Coordenadas"
              img="/images/asura/herancas/inversao-de-coordenadas.jpg"
              tags="Asura · Nexial · Mobilidade · Sobrecarga"
              descricao="Sua mente consegue processar simultaneamente as coordenadas espaciais de duas criaturas. Ao sincronizar a abertura de pequenos portais interdimensionais, você consegue inverter suas posições no espaço em uma fração de segundo."
              efeito={<>
                <p>Você recebe a ação <strong>Permutação</strong>.</p>
                <p><strong>Permutação</strong> (1 Ação)<br />
                  <code>[Arcane] [Concentrate] [Teleportation]</code><br />
                  <strong>Requisitos.</strong> Você iniciou seu turno Stupefied, ainda possui essa condição e não gastou nenhuma das ações disponíveis neste turno.</p>
                <p><strong>Alcance.</strong> 15 pés.</p>
                <p>Escolha uma criatura voluntária que você possa ver dentro do alcance. Você abre dois portais interligados, fazendo com que você e a criatura escolhida troquem instantaneamente de posição através de teletransporte. Após a troca, a criatura escolhida fica <strong>temporariamente imune à sua Permutação durante 1 hora</strong>.</p>
                <p><strong>Sobrecarga Mental.</strong> Após resolver <strong>Permutação</strong>, reduza em 1 o valor de Stupefied recebido através de habilidades Asura.</p>
                <p><strong>Recuperação.</strong> Após utilizar <strong>Permutação</strong>, você precisa gastar <strong>1 ação</strong> com o traço <strong>Manipulate</strong> para recuperar seu uso.</p>
              </>}
            />
            <TalentoCard
              titulo="Bolsas Comunicantes"
              img="/images/asura/herancas/bolsas-comunicantes.jpg"
              tags="Asura · Nexial · Teletransporte · Utilidade"
              descricao="Você aprendeu a estabilizar pequenos portais dimensionais no interior de recipientes, permitindo que objetos sejam transportados entre eles independentemente da distância física que os separa. Através de uma conexão espacial contínua, dois indivíduos podem compartilhar o acesso aos seus equipamentos."
              efeito={<>
                <p>Você recebe a atividade <strong>Vincular Recipientes</strong>.</p>
                <p><strong>Vincular Recipientes</strong> (10 minutos)<br />
                  <code>[Arcane] [Concentrate] [Exploration] [Manipulate]</code><br />
                  <strong>Alcance.</strong> Toque.<br />
                  <strong>Duração.</strong> Até suas próximas Preparações Diárias ou até estabelecer uma nova conexão.</p>
                <p>Estabeleça uma conexão dimensional entre dois recipientes não mágicos, como bolsas, mochilas, pochetes ou sacolas, com capacidade individual máxima de <strong>4 Bulk</strong>.</p>
                <p>Enquanto a conexão permanecer ativa, os portadores podem utilizar <strong>Interact</strong> para inserir ou retirar objetos de qualquer um dos recipientes através da abertura de qualquer um deles. Ao inserir um objeto, o usuário determina em qual recipiente ele será armazenado. O Bulk de cada objeto é contabilizado normalmente para o portador do recipiente em que estiver armazenado.</p>
                <p>A capacidade compartilhada é limitada à capacidade do menor recipiente. Os objetos transportados devem ser capazes de atravessar fisicamente a abertura de ambos os recipientes. Criaturas e recipientes extradimensionais não podem ser transportados dessa maneira.</p>
                <p><strong>Manutenção.</strong> Você deve permanecer carregando ou vestindo um dos recipientes conectados. Caso deixe de fazê-lo ou os recipientes sejam separados por uma distância superior a <strong>500 pés</strong>, a conexão se encerra imediatamente. Você também pode encerrá-la voluntariamente a qualquer momento.</p>
                <p>Quando a conexão é encerrada, os objetos permanecem nos respectivos recipientes em que foram armazenados.</p>
              </>}
            />
            <TalentoCard
              titulo="Queda Oblíqua"
              img="/images/asura/herancas/queda-obliqua.jpg"
              tags="Asura · Nexial · Teletransporte · Mobilidade"
              descricao="Seus estudos sobre a conservação do momento durante transposições dimensionais permitiram compreender como a orientação de um portal influencia a trajetória daquilo que o atravessa. Ao manipular o ângulo de saída de seus portais, você consegue converter o impulso de uma queda em deslocamento horizontal."
              efeito={<>
                <p>Você recebe a reação <strong>Redirecionar Impulso</strong>.</p>
                <p><strong>Redirecionar Impulso</strong> (Reação)<br />
                  <code>[Arcane] [Concentrate] [Teleportation]</code><br />
                  <strong>Frequência.</strong> Uma vez a cada 10 minutos.<br />
                  <strong>Gatilho.</strong> Você ou um aliado voluntário que você possa ver a até 30 pés está prestes a atingir uma superfície após uma queda de pelo menos 10 pés.</p>
                <p>Você abre um portal sobre a superfície que a criatura atingiria e outro orientado horizontalmente. Teleporte a criatura para um espaço desocupado à sua escolha que você possa ver, na mesma elevação, a uma distância horizontal de até a distância percorrida durante a queda, limitada a <strong>20 pés</strong>. Deve existir uma superfície sólida e contínua entre os dois portais.</p>
                <p>Para determinar o dano de queda recebido pela criatura, reduza a distância da queda em uma quantidade igual à distância percorrida através desse teletransporte.</p>
                <p>Caso não sofra dano de queda, a criatura aterrissa de pé.</p>
              </>}
            />
          </>
        }}
      />

      <HerancaCard
        identificador="Herança"
        titulo="Confluente"
        placeholder="🧠"
        descricao="O Confluente possui uma sensibilidade natural à atividade mental de outras criaturas. Ao estabelecer uma conexão psíquica, consegue compartilhar pensamentos, acessar fragmentos de conhecimento e antecipar ameaças dirigidas à criatura conectada. Uma ligação suficientemente profunda permite que ele transfira temporariamente parte de sua própria capacidade de processamento mental."
        elemento="Cognição · Sincronização"
        sing1={<>
          <p><strong>Descrição.</strong> Sua mente é naturalmente sensível à presença e aos padrões de outras consciências. Pensamentos, emoções e fenômenos psíquicos possuem nuances que você reconhece com uma facilidade incomum.</p>
          <p><strong>Efeito.</strong> Você se torna Treinado em Occultism. Se já for Treinado em Occultism por outra fonte, torne-se Treinado em Society ou em uma Lore relacionada à mente, sonhos, fenômenos psíquicos ou comportamento, a critério do GM.</p>
        </>}
        sing2={<>
          <p><strong>Descrição.</strong> Sua atividade mental consegue se estender além dos limites do próprio pensamento, estabelecendo uma conexão silenciosa e temporária com outra mente. Enquanto essa ligação permanece estável, fragmentos de conhecimento e raciocínio podem atravessar a fronteira entre as duas consciências.</p>
          <p><strong>Efeito.</strong> Você recebe a ação Conexão Sináptica.</p>
          <p><strong>Conexão Sináptica</strong> (1 Ação)<br /><code>[Concentrate] [Mental]</code><br /><strong>Requisito:</strong> Você não está Stupefied.</p>
          <p>Escolha uma criatura voluntária que você possa ver a até 30 pés. Durante 10 minutos, enquanto vocês permanecerem a até 60 pés um do outro, você e o alvo podem se comunicar mentalmente. Essa comunicação permite transmitir palavras e conceitos simples, mas não memórias completas, imagens detalhadas ou emoções. Para compreender palavras transmitidas dessa forma, vocês devem compartilhar pelo menos um idioma.</p>
          <p>Enquanto a Conexão Sináptica estiver ativa, você recebe +1 circumstance bonus em Recall Knowledge realizado utilizando uma perícia na qual a criatura conectada seja Trained ou superior. A criatura deve estar consciente para conceder esse benefício. Você só pode manter uma Conexão Sináptica por vez. Estabelecer uma nova conexão encerra a anterior. Caso você fique Stupefied, a conexão se desfaz imediatamente.</p>
        </>}
        sing3={<>
          <p><strong>Descrição.</strong> Através da conexão, você percebe ameaças dirigidas à outra criatura quase no mesmo instante que ela. Pequenos ajustes transmitidos diretamente à mente do aliado podem melhorar seus reflexos e sua capacidade de reação. Em situações críticas, você pode sobrecarregar o vínculo para transformar essa percepção compartilhada em uma resposta muito mais intensa.</p>
          <p><strong>Efeito.</strong> Você recebe a reação Reflexo Sincronizado.</p>
          <p><strong>Reflexo Sincronizado</strong> (Reação)<br /><code>[Concentrate] [Mental]</code><br /><strong>Requisito:</strong> Você possui uma Conexão Sináptica ativa com a criatura.<br /><strong>Gatilho:</strong> A criatura conectada está prestes a realizar um saving throw ou é alvo de um Strike.</p>
          <p>Se o gatilho for um saving throw, a criatura recebe +1 circumstance bonus nesse saving throw. Se o gatilho for um Strike, ela recebe +1 circumstance bonus na CA contra esse Strike.</p>
          <p>Uma vez a cada 10 minutos, ao utilizar Reflexo Sincronizado, você pode sobrecarregar a conexão. Nesse caso, o bônus concedido aumenta para +2. Se o Strike ou efeito que provocou a reação causar dano à criatura conectada, reduza esse dano em uma quantidade igual ao seu nível, mínimo 1. Após resolver um Reflexo Sincronizado sobrecarregado, a Conexão Sináptica se desfaz e você fica Stupefied 1.</p>
        </>}
        sing4={<>
          <p><strong>Descrição.</strong> Uma conexão suficientemente profunda permite mais do que compartilhar pensamentos. Por alguns instantes, você pode transferir parte de sua própria capacidade de processamento para a criatura conectada, acelerando sua percepção, seus reflexos e sua tomada de decisões. Quando esse impulso termina, porém, sua própria mente precisa compensar o esforço realizado.</p>
          <p><strong>Efeito.</strong> Você recebe a reação Aceleração Delegada.</p>
          <p><strong>Aceleração Delegada</strong> (Reação)<br /><code>[Concentrate] [Mental]</code><br /><strong>Frequência:</strong> Uma vez a cada 10 minutos.<br /><strong>Requisito:</strong> Você possui uma Conexão Sináptica ativa com a criatura.<br /><strong>Gatilho:</strong> O turno da criatura conectada começa.</p>
          <p>A criatura fica Quickened 1 até o final daquele turno. Ela pode utilizar a ação adicional concedida por Quickened apenas para Stride ou Strike. No início do seu próximo turno, você fica Slowed 1 até o final desse turno. Utilizar Aceleração Delegada não encerra sua Conexão Sináptica.</p>
        </>}
        talentos={{
          ...talentosPendentes,
          1: <>
            <TalentoCard
              titulo="Condutor de Marionetes"
              img="/images/asura/herancas/condutor-de-marionetes.jpg"
              tags="Asura · Confluente · Suporte · Sobrecarga"
              descricao="Sua mente é capaz de projetar filamentos psíquicos que se conectam ao sistema nervoso de outras criaturas. Como um titereiro conduzindo suas marionetes, você transmite impulsos capazes de coordenar movimentos, reflexos e até mesmo processos de conjuração. Cada filamento, entretanto, suporta uma única transmissão antes de se desfazer."
              efeito={<>
                <p>Você recebe a ação <strong>Transmitir Comando</strong>.</p>
                <p><strong>Transmitir Comando</strong> (1 a 3 Ações)<br />
                  <code>[Concentrate] [Mental]</code><br />
                  <strong>Requisitos.</strong> Você iniciou seu turno Stupefied, ainda possui essa condição e não gastou nenhuma das ações disponíveis neste turno.</p>
                <p><strong>Alcance.</strong> 30 pés.<br />
                  <strong>Frequência.</strong> Cada comando pode ser utilizado uma vez por Preparações Diárias.</p>
                <p>Escolha uma criatura aliada voluntária que você possa ver dentro do alcance e transmita um dos comandos abaixo. O aliado pode utilizar sua <strong>reação</strong> para executar imediatamente o comando recebido, utilizando suas próprias estatísticas e recursos. Você determina os alvos, a direção, o deslocamento e as demais escolhas relacionadas à execução do comando, respeitando as limitações da criatura. Você não precisa possuir uma Conexão Sináptica ativa com o aliado.</p>
                <div className="talento-tabela-rolagem" role="region" aria-label="Comandos do Confluente" tabIndex={0}>
                  <table aria-label="Opções de Transmitir Comando">
                    <thead>
                      <tr><th scope="col">Comando</th><th scope="col">Custo</th><th scope="col">Efeito</th></tr>
                    </thead>
                    <tbody>
                      <tr><td><strong>Golpeie!</strong></td><td>1 ação</td><td>O aliado realiza um Strike corpo a corpo.</td></tr>
                      <tr><td><strong>Dispare!</strong></td><td>1 ação</td><td>O aliado realiza um Strike à distância.</td></tr>
                      <tr><td><strong>Proteja-se!</strong></td><td>1 ação</td><td>O aliado realiza Raise a Shield.</td></tr>
                      <tr><td><strong>Avance!</strong></td><td>1 ação</td><td>O aliado realiza um Stride.</td></tr>
                      <tr><td><strong>Interaja!</strong></td><td>1 ação</td><td>O aliado realiza um Interact.</td></tr>
                      <tr><td><strong>Conjure!</strong></td><td>1 a 3 ações</td><td>O aliado conjura um truque que tenha disponível. Você deve gastar uma quantidade de ações igual à exigida pela conjuração.</td></tr>
                    </tbody>
                  </table>
                </div>
                <p>O aliado deve atender aos requisitos da ação ou atividade realizada. Cada comando possui uma utilização individual, independentemente da criatura escolhida.</p>
                <p><strong>Sobrecarga Mental.</strong> Após resolver <strong>Transmitir Comando</strong>, reduza em 1 o valor de Stupefied recebido através de habilidades Asura. Caso essa redução remova completamente a condição Stupefied, você estabelece automaticamente uma <strong>Conexão Sináptica</strong> com o aliado que executou o comando, sem gastar ações adicionais.</p>
                <p><strong>Recuperação.</strong> Após utilizar <strong>Transmitir Comando</strong>, você precisa gastar <strong>1 ação</strong> com o traço <strong>Manipulate</strong> para recuperar seu uso.</p>
              </>}
            />
            <TalentoCard
              titulo="Memória Emprestada"
              img="/images/asura/herancas/memoria-emprestada.jpg"
              tags="Asura · Confluente · Mental · Investigação"
              descricao="Sua capacidade de estabelecer conexões psíquicas permite que experiências inteiras atravessem a fronteira entre duas consciências. Através dessa ligação, você consegue compartilhar fragmentos de memória, permitindo que outra mente experimente acontecimentos através dos sentidos de quem os vivenciou."
              efeito={<>
                <p>Você recebe a atividade <strong>Compartilhar Memória</strong>.</p>
                <p><strong>Compartilhar Memória</strong> (1 minuto)<br />
                  <code>[Concentrate] [Exploration] [Mental]</code><br />
                  <strong>Frequência.</strong> Uma vez a cada <strong>10 minutos</strong>.<br />
                  <strong>Requisito.</strong> Você possui uma Conexão Sináptica ativa com uma criatura voluntária.</p>
                <p>Você ou a criatura conectada escolhem voluntariamente uma memória correspondente a até <strong>1 minuto de uma experiência contínua</strong>. A outra criatura vivencia essa memória através dos sentidos de quem a compartilhou, incluindo imagens, sons, odores, sensações físicas e emoções.</p>
                <p>A memória compartilhada preserva apenas as informações que a criatura consegue recordar, incluindo eventuais imprecisões, omissões ou distorções de suas lembranças. Compartilhar uma memória não concede a compreensão de idiomas desconhecidos.</p>
                <p>A criatura que recebe a memória pode realizar <strong>Recall Knowledge</strong> sobre elementos presentes nela como se os tivesse presenciado pessoalmente.</p>
                <p><strong>Interação com Registro Cognitivo.</strong> Caso possua o talento Registro Cognitivo, você pode compartilhar uma memória registrada através dele, preservando integralmente seus detalhes. A criatura que recebe essa memória também pode realizar <strong>Seek</strong> retrospectivamente sobre ela, utilizando seu próprio modificador de Perception, uma vez por memória registrada.</p>
              </>}
            />
            <TalentoCard
              titulo="Partilha Emocional"
              img="/images/asura/herancas/partilha-emocional.jpg"
              tags="Asura · Confluente · Mental · Suporte"
              descricao="Sua percepção das emoções e perturbações que afligem outras consciências permite identificar padrões de sofrimento mental e fisiológico. Através de sua conexão psíquica, você consegue redistribuir essas perturbações entre as duas mentes, assumindo voluntariamente parte do sofrimento alheio."
              efeito={<>
                <p>Você recebe a reação <strong>Assimilar Aflição</strong>.</p>
                <p><strong>Assimilar Aflição</strong> (Reação)<br />
                  <code>[Concentrate] [Mental]</code><br />
                  <strong>Requisito.</strong> Você possui uma Conexão Sináptica ativa com a criatura.<br />
                  <strong>Gatilho.</strong> A criatura conectada recebe a condição Frightened, Sickened ou Stupefied.</p>
                <p>Reduza em 1 o valor da condição recebida pela criatura, removendo-a caso seu valor seja reduzido a 0. Você recebe a mesma condição com valor 1, preservando sua duração original, quando aplicável.</p>
                <p><strong>Sobrecarga Mental.</strong> Caso receba Stupefied através desta reação, sua Conexão Sináptica se desfaz imediatamente. Para todos os efeitos, esse Stupefied é considerado proveniente de uma habilidade Asura.</p>
              </>}
            />
          </>
        }}
      />

      <HerancaCard
        identificador="Herança"
        titulo="Telúrico"
        placeholder="🧠"
        descricao="O Telúrico possui uma percepção particularmente desenvolvida das propriedades geométricas e estruturais do ambiente. Sua mente reconstrói continuamente o espaço ao seu redor, permitindo que ele reconheça irregularidades e identifique estruturas ocultas. Através da aplicação de seus cálculos espaciais, consegue materializar construções temporárias de energia arcana solidificada."
        elemento="Geometria · Arquitetura"
        sing1={<>
          <p><strong>Descrição.</strong> Sua percepção espacial proporciona uma compreensão intuitiva da formação de ambientes naturais, da disposição de estruturas e dos princípios responsáveis por sua sustentação.</p>
          <p><strong>Efeito.</strong> Você se torna Treinado em Survival ou em uma Lore relacionada à arquitetura, geologia ou exploração subterrânea, à sua escolha e a critério do GM.</p>
        </>}
        sing2={<>
          <p><strong>Descrição.</strong> Sua mente organiza constantemente as informações do ambiente em uma representação tridimensional do espaço. Distâncias, inclinações e irregularidades são processadas com tamanha naturalidade que se orientar exige uma parcela insignificante de sua atenção.</p>
          <p><strong>Efeito.</strong> Você recebe Low-Light Vision e +1 de bônus de circunstância em testes de Perception para Seek ao procurar passagens secretas, compartimentos ocultos ou irregularidades estruturais. Você também consegue determinar com precisão as dimensões, distâncias e inclinações de estruturas visíveis, assim como reproduzir mapas detalhados de ambientes que tenha percorrido nas últimas 24 horas.</p>
          <p>Durante uma viagem, você pode exercer a Função de Guia simultaneamente a outra Função de Viagem à sua escolha. Você realiza os testes de cada função separadamente e permanece sujeito aos requisitos, restrições e penalidades de ambas.</p>
        </>}
        sing3={<>
          <p><strong>Descrição.</strong> Sua percepção arcana consegue interpretar a maneira como a energia mágica se propaga através da matéria. Ao analisar pequenas alterações nesse fluxo, sua mente reconstrói estruturas que normalmente permaneceriam ocultas aos seus sentidos.</p>
          <p><strong>Efeito.</strong> Você recebe a habilidade Tomografia Arcana.</p>
          <p><strong>Tomografia Arcana</strong> (Ação Livre)<br /><code>[Arcane] [Concentrate] [Detection]</code><br /><strong>Frequência:</strong> Uma vez a cada 10 minutos.<br /><strong>Gatilho:</strong> Você conjura voluntariamente Detect Magic.</p>
          <p>Além dos efeitos normais da magia, você emite um pulso de reconhecimento espacial através de sua emanação. O GM realiza um único teste secreto de Perception para Seek em seu nome, comparando o resultado às DCs de detecção de passagens secretas, compartimentos ocultos, cavidades, pisos falsos, armadilhas físicas e outras irregularidades estruturais presentes na área. Você pode utilizar Survival no lugar de Perception para esse teste e recebe +1 de bônus de circunstância, independentemente da perícia utilizada.</p>
          <p>Esse reconhecimento pode atravessar até 5 pés de terra, pedra, madeira ou materiais semelhantes, respeitando os limites da emanação. Caso você tenha escolhido Forçar sua Sensibilidade ao conjurar Detect Magic, a profundidade aumenta para 10 pés e o bônus de circunstância aumenta para +2.</p>
          <p>Você identifica a localização e a natureza estrutural das irregularidades detectadas, mas não recebe informações sobre criaturas ou objetos armazenados nesses espaços, tampouco sobre como desativar mecanismos. Você ainda deve atender aos requisitos mínimos de proficiência em Perception para detectar Hazards.</p>
        </>}
        sing4={<>
          <p><strong>Descrição.</strong> Sua compreensão da geometria espacial permite transformar cálculos abstratos em estruturas temporárias de energia arcana solidificada. Os mesmos princípios que sustentavam as antigas cidadelas subterrâneas dos Asura podem ser reproduzidos em escala reduzida, mesmo sob a pressão de um combate.</p>
          <p><strong>Efeito.</strong> Você recebe a habilidade Arquitetura Projetada.</p>
          <p><strong>Arquitetura Projetada</strong> (2 Ações)<br /><code>[Arcane] [Concentrate] [Force] [Manipulate]</code><br /><strong>Frequência:</strong> Uma vez a cada 10 minutos.<br /><strong>Alcance:</strong> 30 pés.<br /><strong>Duração:</strong> 1 minuto.</p>
          <p>Escolha uma das configurações abaixo e manifeste uma estrutura de energia arcana em um espaço desocupado que você possa ver dentro do alcance.</p>
          <p><strong>Passarela.</strong> Você cria uma superfície sólida de até 15 pés de comprimento e 5 pés de largura, horizontal ou inclinada, ancorada em pelo menos uma superfície sólida. A estrutura pode assumir a forma de uma ponte, rampa ou escadaria e suporta simultaneamente até duas criaturas Médias ou menores e seus equipamentos.</p>
          <p><strong>Baluarte.</strong> Você cria uma barreira vertical de até 10 pés de comprimento e 3 pés de altura, apoiada sobre uma superfície sólida. A barreira concede Standard Cover às criaturas protegidas por ela, permitindo que utilizem Take Cover normalmente. Criaturas de ambos os lados podem se beneficiar dessa cobertura.</p>
          <p>A resistência da estrutura aumenta conforme seu nível, de acordo com a tabela abaixo.</p>
          <div style={{ overflowX: 'auto' }}>
            <table aria-label="Resistência da Arquitetura Projetada por nível">
              <thead>
                <tr><th scope="col">Nível</th><th scope="col">Dureza</th><th scope="col">PV</th><th scope="col">Broken Threshold</th></tr>
              </thead>
              <tbody>
                <tr><td>1 a 4</td><td>5</td><td>20</td><td>10</td></tr>
                <tr><td>5 a 8</td><td>7</td><td>28</td><td>14</td></tr>
                <tr><td>9 a 12</td><td>10</td><td>40</td><td>20</td></tr>
                <tr><td>13 a 16</td><td>14</td><td>56</td><td>28</td></tr>
                <tr><td>17 ou superior</td><td>18</td><td>72</td><td>36</td></tr>
              </tbody>
            </table>
          </div>
          <p>Independentemente de suas dimensões, a estrutura possui uma única reserva de PV. Caso fique Broken, ela se desfaz imediatamente. Você pode dissipá-la como uma Ação Livre durante seu turno.</p>
          <p><strong>Sobrecarga Estrutural</strong></p>
          <p>Caso não esteja Stupefied, você pode sobrecarregar sua mente para aplicar uma das modificações abaixo, ficando Stupefied 1 após resolver seus efeitos. Cada utilização de Arquitetura Projetada pode receber apenas uma modificação.</p>
          <p><strong>Expansão Estrutural.</strong> Ao manifestar a estrutura, dobre seu comprimento máximo. Sua largura, altura e capacidade de sustentação permanecem inalteradas.</p>
          <p><strong>Construção Emergencial.</strong> Você utiliza Arquitetura Projetada com apenas 1 ação.</p>
          <p><strong>Reconfiguração Espacial.</strong> Enquanto a estrutura estiver ativa, você pode gastar 1 ação com o traço Concentrate para reposicioná-la dentro do alcance, alterar sua orientação ou substituir sua configuração pela outra, podendo combinar essas alterações. A estrutura deve respeitar os requisitos de sua nova configuração e conserva seus PV atuais e sua duração restante.</p>
        </>}
        talentos={{
          ...talentosPendentes,
          1: <>
            <TalentoCard
              titulo="Geometria Instável"
              img="/images/asura/herancas/geometria-instavel.jpg"
              tags="Asura · Telúrico · Controle · Sobrecarga"
              descricao="Sua compreensão das relações geométricas entre superfícies permite que você manipule temporariamente suas propriedades estruturais. Com uma breve projeção de energia arcana, você altera ângulos e inclinações do terreno, comprometendo o equilíbrio daqueles que o atravessam."
              efeito={<>
                <p>Você recebe a ação <strong>Desnivelar</strong>.</p>
                <p><strong>Desnivelar</strong> (1 Ação)<br />
                  <code>[Arcane] [Concentrate]</code><br />
                  <strong>Requisitos.</strong> Você iniciou seu turno Stupefied, ainda possui essa condição e não gastou nenhuma das ações disponíveis neste turno.</p>
                <p><strong>Alcance.</strong> 30 pés.<br />
                  <strong>Área.</strong> Dois quadrados de 5 pés adjacentes entre si.<br />
                  <strong>Salvamento.</strong> Reflex contra sua DC de classe ou DC de magia, a que for maior.</p>
                <p>Escolha dois quadrados adjacentes sobre uma superfície sólida dentro do alcance. Você provoca uma deformação temporária em sua geometria, transformando ambos os espaços em <strong>terreno difícil até o início do seu próximo turno</strong>.</p>
                <p>Cada criatura Large ou menor em contato com a superfície afetada no momento da manifestação deve realizar um único salvamento de Reflex. Em uma Falha, a criatura cai <strong>Prone</strong>. Em uma Falha Crítica, ela também sofre <strong>1d6 de dano contundente</strong>.</p>
                <p><strong>Sobrecarga Mental.</strong> Após resolver <strong>Desnivelar</strong>, reduza em 1 o valor de Stupefied recebido através de habilidades Asura.</p>
                <p><strong>Recuperação.</strong> Após utilizar <strong>Desnivelar</strong>, você precisa gastar <strong>1 ação</strong> com o traço <strong>Manipulate</strong> para recuperar seu uso.</p>
              </>}
            />
            <TalentoCard
              titulo="Sismografia"
              img="/images/asura/herancas/sismografia.jpg"
              tags="Asura · Telúrico · Percepção · Exploração"
              descricao="Sua sensibilidade às vibrações que se propagam através da matéria permite que você interprete pequenas perturbações no ambiente ao seu redor. Ao refinar progressivamente essa percepção, sua mente consegue reconstruir tridimensionalmente espaços além do seu campo de visão e reconhecer manifestações mágicas através de barreiras físicas."
              efeito={<>
                <p>Você recebe a habilidade <strong>Leitura Sísmica</strong>.</p>
                <p><strong>Leitura Sísmica</strong> (2 Ações)<br />
                  <code>[Arcane] [Concentrate] [Detection]</code><br />
                  <strong>Frequência.</strong> Uma vez a cada <strong>10 minutos</strong>.<br />
                  <strong>Requisito.</strong> Você está em contato com uma superfície sólida.<br />
                  <strong>Área.</strong> Emanação de 30 pés.<br />
                  <strong>Duração.</strong> Sustentada por até 1 minuto.</p>
                <p>Você concentra sua percepção nas vibrações que se propagam através da superfície em que se encontra, recebendo <strong>Tremorsense impreciso</strong> dentro da emanação. Essa percepção pode atravessar paredes e outras barreiras físicas, desde que exista continuidade entre as superfícies sólidas pelas quais as vibrações se propagam.</p>
                <p>Na primeira vez em cada turno posterior à ativação que utilizar <strong>Sustain</strong>, aumente o raio da emanação em 10 pés, até o máximo de <strong>60 pés</strong>. Caso você se desloque ou perca contato com a superfície, a habilidade se encerra imediatamente.</p>
                <p><strong>Reconstrução Espacial.</strong> Uma vez por utilização de Leitura Sísmica, a partir da terceira sustentação, você pode emitir um pulso de reconhecimento espacial como parte de Sustain. O GM realiza um único teste secreto de Perception para Seek em seu nome, abrangendo toda a emanação. Você pode utilizar Survival no lugar de Perception para esse teste.</p>
                <p>Através desse reconhecimento, você consegue identificar a disposição, localização e dimensões aproximadas de estruturas, objetos e criaturas em contato com as superfícies analisadas, inclusive criaturas imóveis. Essa percepção não revela cores, inscrições, identidades ou o conteúdo de recipientes fechados. Criaturas percebidas exclusivamente dessa maneira permanecem Hidden para você.</p>
                <p><strong>Ressonância Arcana.</strong> Ao utilizar Reconstrução Espacial, você pode gastar <strong>1 ação adicional</strong> para conjurar Detect Magic através da emanação de Leitura Sísmica. Para essa conjuração, a magia pode atravessar até <strong>5 pés</strong> de terra, pedra, madeira ou materiais semelhantes. Caso escolha Forçar sua Sensibilidade, essa profundidade aumenta para <strong>10 pés</strong>, mantendo os demais efeitos da habilidade.</p>
              </>}
            />
            <TalentoCard
              titulo="Engenharia de Sustentação"
              img="/images/asura/herancas/engenharia-de-sustentacao.jpg"
              tags="Asura · Telúrico · Arquitetura · Invenção"
              descricao="Seus estudos sobre distribuição de cargas, resistência de materiais e geometria espacial permitiram aprimorar as fórmulas utilizadas na manifestação de suas estruturas arcanas. Incorporando princípios da antiga engenharia subterrânea dos Asura, você desenvolveu novas configurações capazes de solucionar problemas estruturais mais complexos."
              efeito={<>
                <p>Você aprende três novas configurações para sua <strong>Arquitetura Projetada</strong>, seguindo suas regras habituais de manifestação, resistência e duração.</p>
                <p><strong>Escora</strong></p>
                <p>Você cria uma coluna de sustentação de até <strong>10 pés de comprimento</strong> entre duas superfícies sólidas, podendo manifestá-la horizontal, vertical ou diagonalmente.</p>
                <p>A Escora pode impedir o fechamento de portas e portões, sustentar estruturas comprometidas ou bloquear a movimentação de mecanismos. Sua capacidade máxima de sustentação é determinada pelo GM e aumenta conforme a progressão das estatísticas de resistência da estrutura.</p>
                <p><strong>Elevador</strong></p>
                <p>Você cria uma plataforma horizontal de <strong>5 pés por 5 pés</strong>, capaz de transportar criaturas e objetos cujo Bulk combinado, incluindo equipamentos, não exceda <strong>10 Bulk</strong>. Até duas criaturas Médias ou menores podem compartilhar o mesmo espaço enquanto estiverem sobre a plataforma.</p>
                <p>Você pode utilizar <strong>1 ação</strong> com o traço Concentrate para deslocar a plataforma verticalmente em até 15 pés, respeitando uma distância vertical máxima de <strong>15 pés</strong> em relação ao ponto de manifestação. O movimento é interrompido caso encontre um obstáculo sólido e não pode ser utilizado para esmagar criaturas.</p>
                <p><strong>Cúpula</strong></p>
                <p>Você cria uma cobertura arcana de <strong>5 pés de raio e 10 pés de altura</strong>, aberta lateralmente, que protege as criaturas em seu interior contra precipitações e objetos em queda.</p>
                <p>A Cúpula concede <strong>Standard Cover</strong> contra ataques e efeitos em área provenientes de cima. Objetos que cairiam sobre as criaturas protegidas atingem primeiramente a estrutura, causando-lhe o dano correspondente.</p>
                <p><strong>Sobrecarga Estrutural</strong></p>
                <p>As novas configurações também podem receber as modificações de Sobrecarga Estrutural.</p>
                <ul>
                  <li><strong>Expansão Estrutural.</strong> Dobra o comprimento máximo da Escora, a distância vertical máxima do Elevador ou o raio da Cúpula.</li>
                  <li><strong>Construção Emergencial.</strong> Funciona normalmente para todas as configurações.</li>
                  <li><strong>Reconfiguração Espacial.</strong> Permite alternar entre quaisquer configurações de Arquitetura Projetada que você conheça, preservando os PV atuais e a duração restante da estrutura.</li>
                </ul>
              </>}
            />
          </>
        }}
      />
    </div>
  </>;
}

function Charr() {
  return <>
    <Stats tamanho="1,50–2,50m (Médio)" idade="30–60 anos" pv="10" habilidades="Força, Constituição + 1 livre. Penalidade em Carisma" idiomas="1 + modificador de Inteligência (mín. 1)" deslocamento="7,5m (25 pés)" />

    <h2>🎲 Habilidades</h2>
    <h3>Predador Natural [Charr]</h3>
    <p>Escolha uma arma natural:</p>
    <ul>
      <li><strong>Presas:</strong> 1d8 dano perfurante</li>
      <li><strong>Garras:</strong> 1d4 cortante, traços Agile e Finesse</li>
      <li><strong>Cauda:</strong> 1d4 concussão, traço Reach</li>
    </ul>
    <h3>Fera de Batalha [Charr]</h3>
    <p>Com ambas as mãos livres, ganha +1,5m (+5 pés) em Deslocamento.</p>
    <h3>Visão na Penumbra</h3>
    <p>Enxerga na luz fraca como luz plena. Ignora a condição Camuflado por luz fraca.</p>

    <h2>🧬 Heranças</h2>
    <ul>
      <li><strong>Primordial:</strong> Treinado em Intimidação (ou outra perícia). <em>Terrifying Laughter</em> (Ação Livre): ao ter Sucesso em Demoralize, solta risada causando 1d4 dano mental (escala com proficiência em Intimidação: 2d4 Expert, 3d4 Master, 5d4 Legendary). <em>Sadismo:</em> +1 circunstancial em dano contra criaturas com Frightened.</li>
      <li><strong>Legião de Ferro:</strong> Resistência a Fogo = metade do nível. Reduz à metade o tempo de Repair e Craft de itens metálicos/mecânicos. <em>Pele de Fornalha</em> (Reação): ao ser atingido por ataque físico, ganha Resistência a Dano Físico = 2 + metade do nível contra aquele ataque.</li>
      <li><strong>Legião de Sangue:</strong> Tamanho torna-se Grande (Large) com +2 PV de Ancestralidade. <em>Ímpeto de Sangue</em> (1 ação, 1x/10min): Stride + Strike corpo a corpo como parte da mesma ação; acerto gera PV Temporários = nível por 1 combate.</li>
      <li><strong>Legião das Cinzas:</strong> Darkvision. +1 circunstancial em Furtividade em luz fraca/escuridão. <em>Golpe Traiçoeiro:</em> ao acertar criatura Off-Guard com ataque Agile/Finesse/Desarmado corpo a corpo, causa +1d4 dano de precisão (2d4 no nível 10).</li>
      <li><strong>Legião das Chamas:</strong> Resistência a Fogo = metade do nível. +1 dano por dado em magias/itens de fogo. <em>Presença Infernal</em> (Ação Livre): ao conjurar magia de fogo ou arremessar bomba ígnea, tenta Demoralize em inimigo a 9m sem penalidade por idioma.</li>
      <li><strong>Sem Legião (Gladium):</strong> Ganha um General Feat de 1° nível. <em>Lobo Solitário:</em> sem aliados em 15 pés: +1 circunstancial na CA e em salvamentos de Vontade.</li>
    </ul>

    <h2>📀 Talentos de Ancestralidade</h2>
    <p><em>Em desenvolvimento — consulte o Mestre para talentos disponíveis.</em></p>
  </>;
}

function Animus() {
  return <>
    <Stats tamanho="1,00–2,00m (Médio)" idade="Indeterminada" pv="8" habilidades="Constituição, Inteligência + 1 livre. Penalidade em Carisma" idiomas="Tyrian + Metade do Modificador de Inteligência (arredondado para cima)" deslocamento="7,5m (25 pés)" />

    <h2>🎲 Habilidades</h2>

    <HabilidadeCard titulo="Casco Vivo" img="https://i.imgur.com/NC7PfGM.png" placeholder="🤖">
      <p><strong>Descrição.</strong> Embora sua alma queime com a intensidade de qualquer ser vivo, ela habita uma carcaça que obedece às leis da engenharia, não da biologia. Seu corpo é uma máquina complexa que exige manutenção constante para sustentar o milagre da sua existência.</p>
      <p><strong>Efeito.</strong> Você recebe as seguintes características:</p>
      <ul>
        <li><strong>Combustível Variável:</strong> Você não consome comida orgânica para nutrição. Você precisa consumir materiais brutos diariamente para manter seu núcleo ativo (equivalente a rações). Se não o fizer, sofre as regras de Fome e Sede. O tipo de material depende da sua Essência.</li>
        <li><strong>Ciclo de Descanso:</strong> Você não dorme. Você precisa de 4 horas de "Modo de Espera" (inatividade consciente, −4 em Percepção) seguidas de 4 horas de atividades leves (manutenção) para completar um descanso diário.</li>
        <li><strong>Corrosão e Infiltração:</strong> Você não possui biologia para adoecer, mas sua lataria mofa e seus circuitos oxidam. Você não é imune a Doenças, Venenos ou à condição Sickened. Em vez disso, você recebe um bônus de circunstância de +1 em testes de salvamento contra esses efeitos e resistência a Dano de Veneno igual à metade do seu nível (mínimo 1).</li>
      </ul>
    </HabilidadeCard>

    <HabilidadeCard titulo="Fisiologia Robótica" img="https://i.imgur.com/3w2Olb9.png" placeholder="🤖">
      <p><strong>Descrição.</strong> A medicina tradicional é inútil contra metal rasgado e pedra trincada. Para um Animus, a cura não vem de ervas ou curativos, mas de solda mágica, rebites e engenharia de precisão.</p>
      <p><strong>Efeito.</strong> Você recebe as seguintes características:</p>
      <ul>
        <li><strong>Engenharia Médica:</strong> Você recebe um bônus de circunstância de +1 em testes de Crafting para realizar reparos de qualquer tipo, seja a atividade Repair, a sua Manutenção ou o conserto de constructos.</li>
        <li><strong>Manutenção:</strong> Você (ou qualquer criatura adjacente também treinada em Crafting) pode gastar 10 minutos para reparar seu corpo. Isso funciona exatamente como a atividade Treat Wounds, mas usa Crafting em vez de Medicina para o teste e as CDs.</li>
        <li><strong>Integração de Combate:</strong> Devido à sua construção modular, você pode ser reparado rapidamente sob pressão. Qualquer criatura (incluindo você mesmo) que possua o talento Quick Repair pode realizar a atividade de Manutenção em você como 1 ação. Isso conta como se fosse o uso de Battle Medicine (o alvo fica imune a essa cura temporária por 1 dia).</li>
      </ul>
    </HabilidadeCard>

    <HabilidadeCard titulo="Matéria-Prima" img="https://i.imgur.com/A1Mr4eY.png" placeholder="🤖">
      <p><strong>Descrição.</strong> Seu corpo é construído a partir de matérias-primas específicas, e a composição molda o que você é.</p>
      <p><strong>Efeito.</strong> Escolha um material como sua composição <strong>primária</strong> e um material como sua composição <strong>secundária</strong> (podem ser o mesmo). Você recebe o benefício primário da sua composição primária e o benefício secundário da sua composição secundária. Essas escolhas são permanentes.</p>
      <div className="materia-prima-lista">
        <div className="materia-prima-item">
          <div className="talento-thumb-wrapper">
            <div className="materia-prima-thumb"><img src="https://i.pinimg.com/1200x/3f/fb/7c/3ffb7cd671e54fc48ec7e9c712828021.jpg" alt="Madeira" /></div>
            <div className="talento-img-popout"><img src="https://i.pinimg.com/1200x/3f/fb/7c/3ffb7cd671e54fc48ec7e9c712828021.jpg" alt="Madeira" /></div>
          </div>
          <div className="materia-prima-texto">
            <p><strong>Madeira — Primário (Ativa):</strong> Você ganha a habilidade <strong>Salto de Mola</strong>.<br />(1 ação) <code>[Movimento]</code><br /><em>Frequência: uma vez a cada 1 hora.</em></p>
            <p><strong>Efeito.</strong> Você salta em qualquer direção, sem tocar o chão, por uma distância de até sua <strong>velocidade de caminhada</strong>. Você deve aterrissar em solo firme dentro desse alcance, ou cairá após usar sua próxima ação.</p>
            <p><strong>Secundário (Passiva):</strong> Sua estrutura leve alivia o passo. Seu Deslocamento aumenta em 1,5 metro (5 pés).</p>
          </div>
        </div>
        <div className="materia-prima-item">
          <div className="talento-thumb-wrapper">
            <div className="materia-prima-thumb"><img src="https://i.pinimg.com/736x/e7/e1/52/e7e152e0659460781aba3c5702984f3e.jpg" alt="Metal" /></div>
            <div className="talento-img-popout"><img src="https://i.pinimg.com/736x/e7/e1/52/e7e152e0659460781aba3c5702984f3e.jpg" alt="Metal" /></div>
          </div>
          <div className="materia-prima-texto">
            <p><strong>Metal — Primário (Ativa):</strong> Você ganha a habilidade <strong>Impacto Ressonante</strong>.<br />(Reação)<br /><em>Gatilho:</em> uma criatura causa dano a você com um ataque corpo a corpo.</p>
            <p><strong>Efeito.</strong> O agressor sofre <strong>1d6</strong> de dano contundente, com um salvamento básico de <strong>Fortitude</strong> contra a sua CD de classe. O dano aumenta em 1d6 a cada 3 níveis acima do 1°. Se o dano do gatilho incluir dano contundente, o agressor sofre +1 de dano adicional para cada dado de dano que esta reação causar. Em uma falha crítica, se o agressor não for de uma categoria de tamanho maior que a sua, ele também é empurrado 3 metros (10 pés) para longe de você. Após usar esta reação, você deve gastar 1 ação com o traço Manipulate para retensionar suas placas antes de poder usá-la novamente.</p>
            <p><strong>Secundário (Passiva):</strong> Placas densas revestem seu chassi. Você recebe um bônus de circunstância de +1 na CA.</p>
          </div>
        </div>
        <div className="materia-prima-item">
          <div className="talento-thumb-wrapper">
            <div className="materia-prima-thumb"><img src="https://i.pinimg.com/736x/aa/15/77/aa1577d7d1b11cf475f0c0a371b478d9.jpg" alt="Pedra" /></div>
            <div className="talento-img-popout"><img src="https://i.pinimg.com/736x/aa/15/77/aa1577d7d1b11cf475f0c0a371b478d9.jpg" alt="Pedra" /></div>
          </div>
          <div className="materia-prima-texto">
            <p><strong>Pedra — Primário (Passiva):</strong> Rocha viva compõe cada parte de você, densa e imóvel como um monólito.</p>
            <p><strong>Efeito.</strong> Seu tamanho torna-se <strong>Grande</strong> e você recebe <strong>+2</strong> Pontos de Vida de ancestralidade. Você recebe um bônus de circunstância de +1 em testes para Empurrar, Agarrar, Derrubar e Reposicionar criaturas, e uma penalidade de circunstância de −1 é aplicada a quem tentar fazer o mesmo contra você. Consulte as <a href="https://2e.aonprd.com/Rules.aspx?ID=3270" target="_blank" rel="noopener noreferrer">regras para personagens grandes</a>.</p>
            <p><strong>Secundário (Passiva):</strong> Seu núcleo denso resiste ao colapso. Você aumenta seus Pontos de Vida máximos em um valor igual ao seu nível.</p>
          </div>
        </div>
        <div className="materia-prima-item">
          <div className="talento-thumb-wrapper">
            <div className="materia-prima-thumb"><img src="https://i.pinimg.com/736x/21/5a/20/215a20f653fe830056bb4ac742635d23.jpg" alt="Porcelana" /></div>
            <div className="talento-img-popout"><img src="https://i.pinimg.com/736x/21/5a/20/215a20f653fe830056bb4ac742635d23.jpg" alt="Porcelana" /></div>
          </div>
          <div className="materia-prima-texto">
            <p><strong>Porcelana — Primário (Ativa):</strong> Há em você uma beleza artificial que desarma, do tipo que só existe em coisas que não deveriam se mover e, ainda assim, se movem. Ao causar dano a uma criatura que esteja <strong>Fascinated</strong> por você, você também causa <strong>2d4</strong> de dano mental adicional (aumentando em 1d4 a cada 2 níveis acima do 1°). Usar uma ação hostil contra a criatura encerra o estado de Fascinated, mas apenas após a ação ser concluída. Você também ganha a habilidade <strong>Cativar</strong>.<br />(1 ação) <code>[Emotion] [Move] [Visual] [Subtle]</code><br />Alcance 9m (30 pés)</p>
            <p><strong>Efeito.</strong> Um gesto lento, um brilho calculado no olhar de porcelana, e por um instante ninguém mais consegue olhar para outro lugar. Faça um teste de Performance contra a CD de Vontade do alvo; em um sucesso, ele fica Fascinated por você por até 1 minuto. A criatura, então, fica imune ao seu Cativar por 1 hora.</p>
            <p><strong>Secundário (Passiva):</strong> Você pode usar Performance no lugar de Diplomacia para Causar Boa Impressão (Make an Impression). Você também recebe um bônus de circunstância de +2 em testes de perícia para interagir socialmente com criaturas Fascinated por você.</p>
          </div>
        </div>
        <div className="materia-prima-item">
          <div className="talento-thumb-wrapper">
            <div className="materia-prima-thumb"><img src="https://i.pinimg.com/1200x/23/6b/76/236b767f83fe75e81cfd205aad5092e8.jpg" alt="Pano" /></div>
            <div className="talento-img-popout"><img src="https://i.pinimg.com/1200x/23/6b/76/236b767f83fe75e81cfd205aad5092e8.jpg" alt="Pano" /></div>
          </div>
          <div className="materia-prima-texto">
            <p><strong>Pano — Primário (Ativa):</strong> Você ganha a habilidade <strong>Dicotomia Dolorosa</strong>.<br />(1 ação)</p>
            <p><strong>Efeito.</strong> Você imbui uma arma que empunha ou um objeto de conjuração com energia consagrada ou corrompida, escolhendo um tipo de dano entre <strong>vitalidade, espiritual ou vazio</strong>. Até o fim deste turno, o próximo Strike ou a próxima magia causadora de dano de alvo único que você conjurar causa <strong>+1</strong> de dano adicional do tipo escolhido. Caso este dano seja causado, o alvo ganha Fraqueza 2 a esse tipo até o início do seu próximo turno. O dano adicional e a Fraqueza aumentam, respectivamente, em +1 e +2 a cada 4 níveis acima do 1°. Uma criatura que já possua qualquer resistência ao tipo de dano causado por esta habilidade não é afetada por ela.</p>
            <p><strong>Secundário (Passiva):</strong> Seu tecido carrega uma corrente sobrenatural. Escolha dano de vazio ou espiritual ao adquirir esta melhoria: você ganha resistência a esse tipo igual à metade do seu nível (mínimo 1) e um bônus de +1 em salvamentos contra efeitos com o traço vazio, vitalidade ou espiritual.</p>
          </div>
        </div>
      </div>
    </HabilidadeCard>

    <details className="talentos-ancestralidade">
      <summary>📀 Talentos de Ancestralidade Independentes</summary>
      <div className="talentos-corpo">
        <TalentosNiveis>
          {{
            1: <>
              <TalentoCard
                titulo="Compartimento de Estoque"
                img="https://i.imgur.com/wSLfxgS.png"
                tags="Animus"
                descricao="Seu chassi possui uma cavidade interna projetada para guardar itens de forma segura e discreta."
                efeito={<>
                  <p>Você possui um compartimento interno com capacidade de 1 Bulk. Este espaço só pode acomodar itens de uma categoria de tamanho abaixo do seu. Itens armazenados nele não contam para o seu peso carregado. Inserir ou retirar um item do compartimento custa 1 ação com o traço Manipulate. Itens guardados internamente não podem ser detectados por buscas físicas comuns, apenas por magias de detecção.</p>
                  <div className="talento-otimizacao">
                    <span className="talento-otimizacao-label">Otimização</span>
                    <p>Inserir ou retirar um item do compartimento perde o traço Manipulate. Além disso, você ganha a ação a seguir.</p>
                    <p><strong>Consumação</strong> (Ações variáveis) — <em>Frequência: uma vez por hora.</em></p>
                    <p>O item nunca chega às suas mãos. O compartimento o aciona por dentro, e você sente o efeito subir pelo casco. Você ativa um item consumível guardado no seu compartimento interno sem precisar sacá-lo, pagando apenas o número de ações que o próprio item exige para ser usado.</p>
                  </div>
                </>}
              />
              <TalentoCard
                titulo="Protocolo Investigativo"
                img="https://i.imgur.com/LX4tmRE.png"
                tags="Animus"
                descricao="Sua mente processa padrões de comportamento, fisiologia e movimentação em tempo real, catalogando cada detalhe como dados utilizáveis."
                efeito={<>
                  <p>Você pode gastar 10 minutos observando uma criatura. Ao final desse período, você descobre automaticamente o tipo dela (Construto, Humanoide, Morto-vivo, etc.), sem necessidade de teste. Além disso, a CD de todos os testes de Lembrar Conhecimento relacionados a essa criatura específica é reduzida em 2. Este benefício persiste até suas próximas preparações diárias ou até você iniciar a análise de outra criatura.</p>
                  <p><strong>Missão de Energia.</strong> Na primeira vez em cada período de Downtime que você identificar por este talento uma criatura Uncommon, Rare ou Unique, você recupera 1 ponto de Energia.</p>
                  <div className="talento-otimizacao">
                    <span className="talento-otimizacao-label">Otimização</span>
                    <p>Quando você obtém um sucesso crítico em um teste de Lembrar Conhecimento sobre uma criatura afetada por este talento, escolha um dos benefícios a seguir, que dura 10 minutos:</p>
                    <ul>
                      <li>O seu primeiro acerto com arma contra essa criatura causa 1d4 de dano de precisão adicional, aumentando em 1d4 a cada 5 níveis acima do 1°.</li>
                      <li>Essa criatura sofre uma penalidade de status de −1 em salvamentos contra magias que você conjurar, até que ela falhe em um desses salvamentos, quando a penalidade se esgota.</li>
                    </ul>
                  </div>
                </>}
              />
              <TalentoCard
                titulo="Frequência Oculta"
                img="https://i.imgur.com/WmBAQNH.png"
                tags="Animus"
                descricao="Seus receptores internos captam e emitem frequências invisíveis aos outros, convertendo pensamento em sinal."
                efeito={<>
                  <p>(1 ação) <code>[Concentrate, Linguistic, Mental, Subtle]</code> Você transmite uma mensagem telepática a uma criatura a até 18 metros (60 pés). Se vocês compartilham um idioma, transmite palavras, e a criatura pode responder a você como uma ação livre no turno dela, desde que esteja dentro do alcance. Se você tocar uma criatura voluntária, pode transmitir também imagens e memórias, não apenas palavras.</p>
                  <div className="talento-otimizacao">
                    <span className="talento-otimizacao-label">Otimização</span>
                    <p><strong>Reação</strong> — <em>Gatilho: um aliado a até 18 metros (60 pés) vai fazer um salvamento causado por uma criatura sobre a qual você obteve sucesso em Lembrar Conhecimento na última hora.</em></p>
                    <p>Você transmite a vulnerabilidade que identificou. O aliado recebe um bônus de circunstância de +1 nesse salvamento, ou +2 se o seu Lembrar Conhecimento foi um sucesso crítico. Você só pode usar esta reação uma vez para cada criatura; se houver várias criaturas do mesmo tipo (mesmo bloco de estatísticas) no combate, todas contam como uma só para este limite.</p>
                  </div>
                </>}
              />
              <TalentoCard
                titulo="Protocolo de Estabilização"
                img="https://i.imgur.com/Cb6viic.png"
                tags="Animus"
                descricao="Seus protocolos de emergência religam o núcleo antes que ele se apague de vez, priorizando manter você em pé e funcional."
                efeito={<>
                  <p>Ao estabilizar enquanto estiver com a condição Dying, em vez de permanecer inconsciente, você recupera 1 Ponto de Vida e recobra a consciência imediatamente. Você permanece Prone.</p>
                  <p><strong>Reinicialização de Emergência</strong> (Ação Livre)<br /><em>Frequência: uma vez por hora. Gatilho: seu turno começa e você está consciente.</em></p>
                  <p>Você reduz sua condição Wounded em 1.</p>
                  <div className="talento-otimizacao">
                    <span className="talento-otimizacao-label">Otimização</span>
                    <p>Quando você fica Unconscious por ter sido reduzido a 0 Pontos de Vida, você não solta o que estiver segurando. Além disso, quando você deixa de estar Unconscious após ter sido reduzido a 0 Pontos de Vida, você pode usar sua reação para ficar de pé (Stand) imediatamente.</p>
                  </div>
                </>}
              />
              <TalentoCard
                titulo="Nódulo de Reparo Rápido"
                img="https://i.imgur.com/ucf0mrZ.png"
                tags="Animus"
                descricao="Um nódulo dedicado no seu núcleo concentra energia capaz de recompor matéria danificada, fechando rachaduras, religando circuitos e reconstruindo partes essenciais em poucos segundos."
                efeito={<>
                  <p>Você ganha 1 Focus Point. Você aprende a focus spell arcana <strong>Reconstituição Nodal</strong>. Para qualquer efeito que exija uma DC de Reconstituição Nodal, use a maior entre sua class DC e sua spell DC.</p>
                  <div className="caixa-info talento-magia-foco">
                    <p><strong>Reconstituição Nodal</strong> (1 ou 2 ações) <code>[Uncommon] [Animus] [Arcane] [Concentrate] [Focus] [Manipulate]</code></p>
                    <p><em>Alcance: toque. Alvo: 1 criatura voluntária com o traço Construct ou 1 objeto mágico ou não mágico de até 5 Bulk.</em></p>
                    <p>Você direciona a energia do nódulo para reconstruir matéria danificada. O efeito depende do número de ações utilizado para conjurá-la.</p>
                    <ul>
                      <li><strong>1 ação, Construct.</strong> O alvo recupera 4 Hit Points e recebe 4 Temporary Hit Points. Esses Temporary Hit Points duram até o início do seu próximo turno.</li>
                      <li><strong>2 ações, objeto.</strong> O alvo recupera 8 Hit Points. Se isso elevar seus Hit Points acima do Broken Threshold, ele deixa de estar Broken. A magia não substitui partes ausentes e não pode restaurar um objeto reduzido a 0 Hit Points.</li>
                    </ul>
                    <p><strong>Heightened (+1).</strong> A recuperação e os Temporary Hit Points concedidos a uma criatura com o traço Construct aumentam em 4 cada. A recuperação concedida a um objeto aumenta em 8.</p>
                  </div>
                  <div className="talento-otimizacao">
                    <span className="talento-otimizacao-label">Otimização</span>
                    <p>Os Temporary Hit Points concedidos por Reconstituição Nodal passam a durar 1 minuto. Enquanto uma criatura possuir esses Temporary Hit Points, ela recebe um bônus de status de +1 na AC.</p>
                  </div>
                </>}
              />
              <TalentoCard
                titulo="Diplomacia Apática"
                img="https://i.imgur.com/DOJY7DH.png"
                tags="Animus · Mental"
                descricao="Você enxerga as interações sociais como uma série de padrões e algoritmos. Ao analisar as microexpressões e o tom de voz de um interlocutor, você consegue formular argumentos logicamente irrefutáveis."
                efeito={<>
                  <p>Você pode usar seu modificador de Inteligência em vez de Carisma para testes de Diplomacia para Causar Boa Impressão (Make an Impression) ou Fazer um Pedido (Request), ou de Intimidação para Coagir (Coerce) ou Desmoralizar (Demoralize), desde que o alvo seja capaz de entender seu idioma e possua um valor de Inteligência de pelo menos −3. Você baseia seus argumentos em fatos, consequências e lógica pura, ignorando o "ruído" das emoções.</p>
                  <p><strong>Missão de Energia.</strong> Na primeira vez em cada período de Downtime que você usar este talento para Causar Boa Impressão, Fazer um Pedido, Coagir ou Desmoralizar um NPC de importância narrativa (E3 ou superior) de forma que gere uma consequência concreta para o grupo (um acordo, uma concessão, um recuo ou um acesso), você recupera 1 ponto de Energia.</p>
                  <div className="talento-otimizacao">
                    <span className="talento-otimizacao-label">Otimização</span>
                    <p><strong>Argumento Persistente</strong> (1 ação) — <em>Frequência: uma vez por hora.</em></p>
                    <p>Você reformula a abordagem até a lógica não ter mais como ser ignorada. Você limpa a imunidade temporária a Desmoralizar que as criaturas do encontro atual tenham contra você, podendo usar Desmoralizar contra elas novamente.</p>
                  </div>
                </>}
              />
              <TalentoCard
                titulo="Eco da Centelha"
                img="https://i.imgur.com/bwafhNP.png"
                tags="Animus"
                descricao="Você ainda se lembra, ou acredita se lembrar, do instante em que acordou. A Centelha não foi apenas o começo da sua consciência, mas uma marca permanente na forma como você percebe o mundo."
                efeito={<>
                  <p><em>Frequência: uma vez por dia.</em></p>
                  <p>Ao entrar em um local marcado por forte carga emocional ou mágica (campos de batalha, ruínas antigas, locais de tragédia, grandes rituais), você pode pedir ao Mestre uma impressão sensorial ou emocional do que ocorreu ali. Essa percepção nunca vem como fatos claros, mas como sensações: calor, peso, ruído, silêncio, fragmentos de imagens ou impulsos contraditórios.</p>
                  <p>Você recebe um bônus de status de +1 no próximo teste de Lembrar Conhecimento sobre o local em que usou esta habilidade, e ignora qualquer requisito necessário para realizar esse teste. Ao utilizar esta habilidade, você ganha 1 Ponto Heroico, que se esvai automaticamente nas suas próximas preparações diárias caso não seja utilizado.</p>
                  <div className="talento-otimizacao">
                    <span className="talento-otimizacao-label">Otimização</span>
                    <p>O bônus aumenta para +2 e passa a se aplicar a todos os testes de Lembrar Conhecimento sobre aquele local, e não apenas ao próximo, até suas próximas preparações diárias.</p>
                  </div>
                </>}
              />
              <TalentoCard
                titulo="Enxerto de Matéria"
                img="https://i.imgur.com/LY9Lns4.png"
                tags="Animus · Composição"
                descricao="Pré-requisito: sua composição primária e sua composição secundária são de materiais diferentes. Um corpo já mestiço não estranha mais um remendo. Onde a junta entre duas matérias-primas se abriu, cabe uma terceira, e o casco a aceita como se sempre tivesse esperado por ela."
                efeito={<>
                  <p>Escolha um material da Matéria-Prima que não esteja na sua composição. Você ganha o benefício primário desse material por inteiro, incluindo todas as habilidades que ele conceda. Você só pode selecionar este talento uma vez.</p>
                  <div className="talento-otimizacao">
                    <span className="talento-otimizacao-label">Otimização</span>
                    <p>Escolha um material da Matéria-Prima que não esteja na sua composição. Você ganha o benefício secundário desse material. Pode ser o mesmo material escolhido pelo efeito acima.</p>
                  </div>
                  <p><em>Nota de mesa: se o material escolhido for Pedra, você passa a ser Grande. Adquirir este talento depois do 1° nível significa que todo o seu equipamento está no tamanho errado e precisa ser reforjado, o que rende uma boa atividade de Downtime.</em></p>
                </>}
              />
              <TalentoCard
                titulo="Revolução Mecha (Madeira)"
                img="https://i.imgur.com/vHO17qb.png"
                tags="Animus · Composição · Move"
                descricao="Pré-requisito: sua composição primária e sua composição secundária são ambas Madeira. A tensão que dorme nas suas fibras não serve só para um salto. Liberada em série, ela te lança pelo campo em impulsos encadeados, cada um puxando o seguinte antes que o anterior termine."
                efeito={<>
                  <p>(2 ações) <code>[Move]</code> <em>Requisito: você não usou uma ação com o traço move no seu turno anterior.</em></p>
                  <p>Você usa Stride três vezes. Durante essas ações, você recebe um bônus de status de 1,5 metro (5 pés) no seu Deslocamento. Sua terceira ação neste turno não pode ser Stride.</p>
                  <div className="talento-otimizacao">
                    <span className="talento-otimizacao-label">Otimização</span>
                    <p>Na primeira vez em cada turno seu em que você usar uma ação com o traço move, você recebe um bônus de circunstância de +1 em testes de Acrobacia e em salvamentos de Reflexos. O bônus dura até o início do seu próximo turno.</p>
                  </div>
                </>}
              />
              <TalentoCard
                titulo="Revolução Mecha (Metal)"
                img="https://i.imgur.com/NfpTMvh.png"
                tags="Animus · Composição"
                descricao="Pré-requisito: sua composição primária e sua composição secundária são ambas Metal. O escudo deixa de ser algo que você segura e passa a ser algo que você é. As dobradiças mordem o antebraço e a placa responde ao chassi como se sempre tivesse pertencido a ele."
                efeito={<>
                  <p>Você pode acoplar um escudo ao seu antebraço, desde que ele seja metálico. Acoplar ou remover um escudo leva 1 minuto. Um escudo acoplado conta como se estivesse sendo empunhado, mas não ocupa uma de suas mãos. Além disso, ele recebe um bônus nos seus Pontos de Vida e no seu Limiar de Quebra igual ao seu nível.</p>
                  <div className="talento-otimizacao">
                    <span className="talento-otimizacao-label">Otimização</span>
                    <p>Enquanto você estiver sob o efeito de Raise a Shield, o bônus de circunstância de +1 na CA concedido pela sua composição secundária de metal deixa de se aplicar à CA e passa a se aplicar aos seus salvamentos de Reflexos e de Fortitude.</p>
                  </div>
                </>}
              />
              <TalentoCard
                titulo="Revolução Mecha (Pedra)"
                img="https://i.imgur.com/6tHR1iI.png"
                tags="Animus · Composição"
                descricao="Pré-requisito: sua composição primária e sua composição secundária são ambas Pedra. Não há junta no seu corpo que não seja rocha contra rocha. O golpe encontra massa, e massa não cede, apenas registra."
                efeito={<>
                  <p>Escolha um tipo de dano entre perfurante, contundente e cortante ao qual você ainda não possua resistência de outra fonte. Você ganha resistência a esse tipo igual à metade do seu nível (mínimo 1).</p>
                  <div className="talento-otimizacao">
                    <span className="talento-otimizacao-label">Otimização</span>
                    <p><strong>Enrijecer</strong> (Reação) — <em>Gatilho: você sofreria dano de um tipo ao qual possui resistência igual à metade do seu nível.</em></p>
                    <p>Cada placa se assenta contra a vizinha e o corpo inteiro vira um bloco só. Até o início do seu próximo turno, essa resistência aumenta para um valor igual ao seu nível. Depois de usar esta reação, você deve gastar 1 ação com o traço Manipulate para reassentar suas placas antes de poder usá-la novamente.</p>
                  </div>
                </>}
              />
              <TalentoCard
                titulo="Revolução Mecha (Porcelana)"
                img="https://i.imgur.com/AuF2GP0.png"
                tags="Animus · Composição"
                descricao="Pré-requisito: sua composição primária e sua composição secundária são ambas Porcelana. O verniz devolve o rosto de quem olha, e por um instante a criatura confunde o próprio reflexo com algo digno de veneração. Basta uma palavra para dizer a ela o que fazer com essa confusão."
                efeito={<>
                  <p>Você aprende a magia <strong>Command</strong> e pode conjurá-la como uma magia inata uma vez a cada 1 hora, usando a maior entre sua CD de classe e sua CD de magia. Ao conjurá-la desta forma, você acrescenta uma ordem à lista de opções da magia:</p>
                  <ul>
                    <li><strong>Reverenciar.</strong> A criatura se curva ou se ajoelha na sua direção sem deixar o espaço que ocupa. Essa é uma ação com o traço move. Em uma falha crítica, ela termina Prone ao fim do turno.</li>
                  </ul>
                  <p>Se você usar a ordem Reverenciar e o alvo estiver Fascinated por você, ele sofre uma penalidade de status de −2 no salvamento de Vontade contra esta magia. Conjurar Command é uma ação hostil e encerra a condição Fascinated, mas apenas depois que a magia é resolvida.</p>
                  <div className="talento-otimizacao">
                    <span className="talento-otimizacao-label">Otimização</span>
                    <p>Uma vez por rodada, a primeira criatura que sofrer dano mental causado por você sofre dano mental adicional igual ao seu nível.</p>
                  </div>
                </>}
              />
              <TalentoCard
                titulo="Revolução Mecha (Pano)"
                img="https://i.imgur.com/QBwO1dh.png"
                tags="Animus · Composição"
                descricao="Pré-requisito: sua composição primária e sua composição secundária são ambas Pano. O fio que te tece não conduz apenas bênção e maldição. Puxado do jeito certo, ele carrega qualquer corrente que exista no mundo."
                efeito={<>
                  <p>Ao usar Dicotomia Dolorosa, você também pode escolher dano de fogo, frio ou elétrico, além dos tipos originais.</p>
                  <p>Além disso, uma vez a cada 10 minutos, você pode usar Dicotomia Dolorosa como uma ação livre.</p>
                  <div className="talento-otimizacao">
                    <span className="talento-otimizacao-label">Otimização · Trama Persistente</span>
                    <p>O imbuir de Dicotomia Dolorosa passa a durar até o fim do seu próximo turno, em vez de até o fim do turno atual.</p>
                  </div>
                </>}
              />
            </>,
            5: <>
              <TalentoCard
                titulo="Protocolo de Desmonte"
                img="https://i.imgur.com/61hoVVg.png"
                tags="Animus"
                descricao="Partes do seu chassi foram montadas para ceder. Diante de um golpe que passaria direto, as junções soltam de propósito e você desaba, deixando o impacto se perder no colapso em vez de atravessar o núcleo."
                efeito={<>
                  <p>(Reação) <em>Gatilho: um ataque contra você é um acerto crítico, ou você obtém uma falha crítica em um salvamento de Reflexos.</em></p>
                  <p>Você só pode usar esta reação se estiver ciente do ataque ou do efeito que a dispara. Ataques de criaturas Undetected e efeitos de perigos que você ainda não tenha notado não permitem seu uso.</p>
                  <p>Você desmonta parcialmente. Um acerto crítico passa a causar apenas o dano que causaria em um acerto normal, e uma falha crítica passa a contar como uma falha. Quaisquer outros efeitos do acerto crítico ou da falha crítica ainda ocorrem normalmente. Você fica Prone.</p>
                  <p>Depois de usar esta reação, você deve gastar 1 ação com o traço Manipulate para reassentar suas placas antes de poder usá-la novamente. Você só pode reassentar suas placas enquanto não estiver Prone.</p>
                  <div className="talento-otimizacao">
                    <span className="talento-otimizacao-label">Otimização</span>
                    <p>O gatilho passa a incluir falha crítica em salvamentos de Fortitude contra efeitos que causem dano contundente, perfurante ou cortante.</p>
                  </div>
                </>}
              />
              <TalentoCard
                titulo="Nódulo Emergencial"
                img="https://i.imgur.com/J9XfIXn.png"
                tags="Animus"
                descricao="Seu núcleo possui um protocolo de emergência que força seus sistemas além dos limites seguros de operação, canalizando energia bruta para onde ela for mais necessária, mas a um custo."
                efeito={<>
                  <p>(Ação Livre) <em>Frequência: uma vez a cada 10 minutos.</em> Escolha um dos seguintes benefícios, que dura até o final do seu turno atual:</p>
                  <ul>
                    <li><strong>Modo Ofensivo.</strong> Você recebe +2 de bônus de status em todas as suas jogadas de ataque neste turno.</li>
                    <li><strong>Modo Arcano.</strong> Você recebe +2 de bônus de status em todas as suas CDs de magia neste turno.</li>
                    <li><strong>Modo Defensivo.</strong> Você recebe +2 de bônus de status na CA e em salvamentos até o início do seu próximo turno.</li>
                  </ul>
                  <p>Forçar o núcleo cobra seu preço: ao usar esta habilidade, você sofre dano mental igual ao seu nível, que não pode ser reduzido nem prevenido.</p>
                  <p><strong>Risco de Sobrecarga.</strong> Sempre que usar esta habilidade, incluindo a primeira vez no dia, ao final do turno faça um salvamento de Fortitude contra a CD do seu nível. Cada salvamento realizado depois do primeiro aumenta essa CD em 5, de forma cumulativa. A contagem zera nas suas próximas preparações diárias.</p>
                  <ul>
                    <li><strong>Sucesso.</strong> Os circuitos aguentam. Nada acontece.</li>
                    <li><strong>Falha.</strong> Você não pode usar esta habilidade novamente até suas próximas preparações diárias e fica Stunned 1.</li>
                    <li><strong>Falha Crítica.</strong> Como Falha, mas você fica Stunned 2.</li>
                  </ul>
                  <div className="talento-otimizacao">
                    <span className="talento-otimizacao-label">Otimização</span>
                    <p>Ao usar esta habilidade, você também recebe um bônus de status de 3 metros (10 pés) no seu Deslocamento até o final do turno atual.</p>
                  </div>
                </>}
              />
              <TalentoCard
                titulo="Empatia Ecoante"
                img="https://i.imgur.com/XR5iLUd.png"
                tags="Animus"
                prerequisito="Eco da Centelha"
                descricao="O Eco da Centelha te deu fragmentos. Isso te dá a inundação. Você descobriu que não apenas percebe o que aconteceu em um lugar, você sente. Não como simulação, não como dados processados. Como algo que entra pelo casco e esquenta o núcleo, ou aperta os pistões, ou faz o óleo circular mais rápido do que deveria. Você não escolhe sentir. O lugar fala, e seu corpo responde antes que você possa perguntar por quê."
                efeito={<>
                  <p>Sempre que você utilizar o Eco da Centelha, o Mestre determina qual sentimento predomina naquele lugar. Com base nisso, você recebe o efeito correspondente. Todo efeito desta lista, incluindo os usos das habilidades que ele conceda e quaisquer recursos que ele entregue, dura ou permanece disponível até suas próximas preparações diárias, e se esvai automaticamente caso não seja utilizado.</p>
                  <p><strong>Positivo · Alegria.</strong> <em>"Algo aqui foi genuinamente feliz. Seu núcleo não sabe o que fazer com isso, então floresce."</em> Até 3 vezes, quando você recuperar Pontos de Vida de qualquer efeito, você pode gastar uma ação livre após ver o resultado para aumentar essa cura em um valor igual ao seu nível. Esta habilidade não funciona com cura persistente, como Fast Healing ou Regeneration.</p>
                  <p><strong>Positivo · Admiração.</strong> <em>"Algo grandioso aconteceu aqui. Você sente o eco disso como uma convicção que não sabia que tinha."</em> Você ganha 1 Ponto Heroico adicional, além do concedido pelo Eco da Centelha.</p>
                  <p><strong>Positivo · Ternura.</strong> <em>"Alguém amou alguém aqui. Não de maneira épica, mas de maneira verdadeira. Seu núcleo aquece de um jeito que você não consegue nomear, e algo que estava quebrado se conserta sozinho."</em> Você recupera imediatamente o uso de uma habilidade à sua escolha que esteja em período de carregamento, desde que o intervalo de uso dela seja de até suas próximas preparações diárias ou menor. Esta habilidade não pode ser o próprio Eco da Centelha.</p>
                  <p><strong>Negativo · Desespero.</strong> <em>"Alguém perdeu tudo aqui e ainda assim continuou se movendo. Seu corpo aprende com isso antes que sua mente possa processar."</em> Enquanto você não tiver usado O Tremor, você possui Weakness a dano mental em um valor igual ao seu nível.</p>
                  <p><strong>O Tremor</strong> (1 ação) <code>[Emotion, Fear, Mental]</code> — <em>Alcance: 9 metros (30 pés). Alvo: 1 criatura.</em></p>
                  <p>Você deixa escapar o que absorveu, e o que sai não é som, é a certeza de perder tudo. O alvo sofre 2d6 de dano mental, com um salvamento básico de Vontade. O dano aumenta em 1d6 para cada 2 níveis que você tiver acima do 5°. Além do dano, em uma falha o alvo fica Frightened 1, e em uma falha crítica fica Frightened 2. Excepcionalmente, este valor de Frightened soma ao valor de Frightened que a criatura já possua, em vez de prevalecer o maior. Se o total chegar a 3 ou mais, a criatura também fica Fleeing por 1 rodada.</p>
                  <p><strong>Negativo · Solidão.</strong> <em>"Alguém esteve aqui sozinho por tempo demais. Seu núcleo reconhece a sensação sem precisar de tradução."</em> Enquanto você não tiver usado O Vazio, você fica Off-Guard sempre que não houver nenhum aliado a até 6 metros (20 pés) de você. Usar O Vazio encerra essa penalidade imediatamente, independentemente do resultado.</p>
                  <p><strong>O Vazio</strong> (1 ação) <code>[Concentrate, Emotion, Incapacitation, Mental]</code> — <em>Sustentada até 1 minuto. Alcance: 9 metros (30 pés). Alvo: 1 criatura inimiga que não tenha nenhum aliado adjacente a ela.</em></p>
                  <p>Você não ataca. Você apenas mostra à criatura o lugar onde ninguém nunca vem. O alvo faz um salvamento de Vontade.</p>
                  <ul>
                    <li><strong>Sucesso Crítico.</strong> A criatura não é afetada.</li>
                    <li><strong>Sucesso.</strong> A criatura fica Off-Guard até o início do seu próximo turno.</li>
                    <li><strong>Falha.</strong> A criatura é banida para uma dimensão solitária enquanto você Sustentar o efeito, até 1 minuto.</li>
                    <li><strong>Falha Crítica.</strong> Como Falha, mas a criatura permanece banida por 1 minuto sem que você precise Sustentar o efeito.</li>
                  </ul>
                  <p>Enquanto estiver banida, a criatura é removida do encontro: ela não tem turnos, não pode agir e não pode ser alvejada nem afetada por nada. Dano persistente que ela esteja sofrendo não causa dano e não permite testes planos para terminar, e a duração de qualquer condição ou efeito que a afete não avança. Tudo retoma exatamente de onde parou quando ela retorna. Ao fim do efeito, a criatura reaparece no espaço que ocupava. Se esse espaço estiver ocupado, ela reaparece no espaço desocupado mais próximo.</p>
                  <p><strong>Negativo · Desesperança.</strong> <em>"Aqui, alguém parou de acreditar. O peso disso gruda em você como ferrugem e se espalha silenciosamente para quem está perto. Mas há algo no fundo do seu núcleo que se recusa. Que ferve. Que espera."</em> Você e todas as criaturas adjacentes a você sofrem uma penalidade de status de −1 em testes de salvamento de Vontade. Enquanto este efeito estiver ativo, você pode usar O Grito. Você também pode encerrar Desesperança gastando 1 ação para gritar sem soltar o peso, sem causar dano algum.</p>
                  <p><strong>O Grito</strong> (Reação) — <em>Gatilho: você sofre dano de uma criatura não aliada.</em></p>
                  <p>O peso acumulado explode. Você solta um grito, não de dor, mas de recusa absoluta em desaparecer. A criatura que causou o dano sofre 6d6 de dano mental, com um salvamento básico de Vontade. O dano aumenta em 2d6 para cada 2 níveis que você tiver acima do 5°. Ao utilizar esta reação, o efeito de Desesperança se encerra imediatamente.</p>
                  <div className="talento-otimizacao">
                    <span className="talento-otimizacao-label">Otimização</span>
                    <p>O Mestre determina apenas a polaridade do local, positiva ou negativa, e você escolhe qual dos três sentimentos daquela polaridade se manifesta em você.</p>
                  </div>
                </>}
              />
              <TalentoCard
                titulo="Os Três Pilares"
                img="https://i.imgur.com/3DiE3nd.png"
                tags="Animus"
                descricao="Para uma máquina que aprendeu a sentir, o mundo é vasto e frio demais para ser enfrentado sozinho. Com o tempo, seu núcleo aprendeu a reconhecer certas presenças não como dados, mas como necessidades. Você escolhe três indivíduos que se tornaram parte da arquitetura invisível da sua existência. Eles não sabem o peso que carregam. Talvez nunca saibam."
                efeito={<>
                  <p>Ao adquirir este talento, escolha três indivíduos, protagonistas ou NPCs, e atribua a cada um dos títulos abaixo. Esta escolha só pode ser alterada com permissão do Mestre.</p>
                  <p><strong>Porto Seguro.</strong> <em>"Perto de você, o ruído para."</em> Enquanto você estiver a até 6 metros (20 pés) do seu Porto Seguro, você recebe um bônus de circunstância de +1 em testes de salvamento de Vontade e resistência a dano mental igual à metade do seu nível.</p>
                  <p><strong>Horizonte Inspirador.</strong> <em>"Ver você vencer me lembra que vencer é possível."</em> Uma vez por dia, ao testemunhar seu Horizonte Inspirador obter um sucesso crítico em um teste de perícia, salvamento ou jogada de ataque, você ganha 1 Ponto Heroico. Este ponto se esvai automaticamente nas suas próximas preparações diárias caso não seja utilizado.</p>
                  <p><strong>Tesouro Precioso.</strong> <em>"Não sei explicar o que acontece. Sei apenas que, depois, fico inteiro."</em> Uma vez por semana, ao passar pelo menos 10 minutos em contato físico com seu Tesouro Precioso, seja um abraço, uma mão estendida ou simplesmente o peso de um ombro contra o seu, você progride consideravelmente em sua escala de Sanidade.</p>
                  <p><em>O testemunho ou a notícia negativa sobre qualquer um dos pilares causa dano à Sanidade, com severidade concordante com a ocorrência.</em></p>
                  <div className="talento-otimizacao">
                    <span className="talento-otimizacao-label">Otimização · Reciprocidade</span>
                    <p>O vínculo passa a valer nos dois sentidos. Cada pilar recebe de volta o mesmo benefício que gera em você.</p>
                    <ul>
                      <li><strong>Porto Seguro.</strong> Enquanto estiver a até 6 metros (20 pés) de você, ele também recebe o bônus de circunstância de +1 em testes de salvamento de Vontade e a resistência a dano mental igual à metade do seu nível.</li>
                      <li><strong>Horizonte Inspirador.</strong> Quando você ganha 1 Ponto Heroico por este talento, ele também ganha 1 Ponto Heroico, sujeito à mesma expiração.</li>
                      <li><strong>Tesouro Precioso.</strong> Quando você progride na sua escala de Sanidade por este talento, ele progride na dele na mesma medida.</li>
                    </ul>
                  </div>
                </>}
              />
              <TalentoCard
                titulo="Atualização"
                img="https://i.imgur.com/qFn75mc.png"
                tags="Animus"
                descricao="Manutenção não é só remendar o que quebrou. De vez em quando você abre o próprio casco com calma, estuda o que construiu até aqui e instala aquilo que sempre esteve previsto na planta e nunca teve peça para existir."
                efeito={<>
                  <p>Escolha 2 talentos de ancestralidade Animus de nível 1 que você possua. Você recebe permanentemente a Otimização de cada um deles.</p>
                  <p>Você pode deixar uma das escolhas em aberto e defini-la mais tarde, durante quaisquer preparações diárias. Uma Otimização já instalada não pode ser trocada depois. Você pode selecionar este talento mais de uma vez, escolhendo talentos diferentes a cada vez.</p>
                </>}
              />
              <TalentoCard
                titulo="Membro Auxiliar"
                img="https://i.imgur.com/V2lw9iV.png"
                tags="Animus"
                descricao="Dobrado sob uma placa do seu tronco existe um braço fino e articulado, montado com as peças que sobraram da sua própria construção. Ele não tem força para lutar, mas é rápido, silencioso e não exige a sua atenção."
                efeito={<>
                  <p>O membro auxiliar mantém um item de Bulk leve ou menor segurado sem ocupar nenhuma das suas mãos, embora ele não conte como empunhado para efeitos que exijam isso.</p>
                  <p>Além disso, uma vez por turno, como uma ação livre, o membro realiza uma ação Interact para uma das seguintes finalidades:</p>
                  <ul>
                    <li>Sacar ou guardar um item de Bulk leve ou menor.</li>
                    <li>Abrir ou fechar uma porta, tampa, recipiente ou fecho ao seu alcance.</li>
                    <li>Acionar um dispositivo simples, como uma alavanca, um botão ou uma corda.</li>
                  </ul>
                  <p>O membro depende do seu núcleo para operar. Você não pode usar esta ação livre enquanto estiver Restrained, Stunned 3 ou sob qualquer outra condição ou efeito que impeça você de agir por completo.</p>
                  <p>O membro não tem força para empunhar armas ou escudos, não pode fazer Strikes, não realiza componentes de conjuração e <strong>não pode ser usado para recarregar, reassentar ou reiniciar nenhuma outra habilidade</strong>.</p>
                  <div className="talento-otimizacao">
                    <span className="talento-otimizacao-label">Otimização</span>
                    <p>Uma ponta emissora foi instalada na articulação do membro. A ação livre do talento passa a ter uma quarta finalidade possível, e continua limitada a uma vez por turno: o membro realiza o Strike a seguir.</p>
                    <p><strong>Descarga Auxiliar</strong> — <em>Strike à distância. Alcance: 9 metros (30 pés). Dano: 1d8 de fogo.</em></p>
                    <p>Faça uma jogada de ataque usando seu modificador de Destreza e sua maior proficiência em armas. Este Strike não recebe nenhum modificador de dano, nem de habilidade, nem de runas, nem de efeitos que aumentem dano de Strikes. O dano aumenta em 1d8 para cada 4 níveis que você tiver acima do 5°. Este Strike não é afetado pela penalidade de ataque múltiplo (MAP) e não conta para ela.</p>
                  </div>
                </>}
              />
              <TalentoCard
                titulo="Varredura Ampliada"
                img="https://i.imgur.com/dhsucqj.png"
                tags="Animus"
                prerequisito="Protocolo Investigativo"
                descricao="Você aprendeu a virar seus sensores para fora. Em vez de dissecar uma criatura, você lê o ambiente inteiro: a vibração de um mecanismo dormindo atrás da parede, o desalinho de uma pedra que não pertence ali, o zumbido baixo de algo construído fingindo ser paisagem."
                efeito={<>
                  <p>O tempo necessário para observar uma criatura usando Protocolo Investigativo é reduzido para 1 minuto.</p>
                  <p>Além disso, você pode gastar 10 minutos varrendo uma área. Escolha uma direção ao iniciar a varredura. Ao final, você descobre automaticamente, sem necessidade de teste, a localização de todos os construtos, mecanismos, armadilhas mecânicas e passagens ou compartimentos ocultos de construção física dentro de um cone de 18 metros (60 pés) partindo de você, mesmo através de paredes e portas.</p>
                  <p>Toda criatura revelada pela varredura recebe automaticamente a identificação do Protocolo Investigativo, como se você a tivesse observado por 1 minuto, sem limite de quantas criaturas podem ser identificadas de uma vez.</p>
                  <p>A varredura revela apenas onde essas coisas estão, não como funcionam nem como desarmá-las. Ela também não detecta nada de natureza mágica: perigos mágicos, ilusões e passagens seladas por magia permanecem invisíveis a ela.</p>
                  <div className="talento-otimizacao">
                    <span className="talento-otimizacao-label">Otimização</span>
                    <p>A varredura também capta criaturas Hidden ou Undetected dentro da área. Para cada uma, faça um teste de Percepção contra a CD de Furtividade dela.</p>
                    <ul>
                      <li><strong>Sucesso.</strong> A criatura fica Hidden para você e para seus aliados.</li>
                      <li><strong>Sucesso Crítico.</strong> A criatura fica Observed para você e para todos os seus aliados que tenham linha de visão até ela, e Hidden para os demais.</li>
                    </ul>
                    <p>Isso é um retrato do momento. Se a criatura se mover ou usar Furtividade novamente, ela pode voltar a ficar Hidden ou Undetected pelas regras normais.</p>
                  </div>
                </>}
              />
              <TalentoCard
                titulo="Protocolo de Anteparo"
                img="https://i.imgur.com/shmoqjn.png"
                tags="Animus · Healing"
                prerequisito="Nódulo de Reparo Rápido"
                descricao="Você descobriu que carne é só mais um material, com tolerâncias diferentes e prazos mais curtos. E descobriu também que um anteparo não existe para não ser atingido. Ele existe para ser atingido no lugar do que está atrás dele."
                efeito={<>
                  <p>Você pode conjurar a versão de 1 ação de Reconstituição Nodal em qualquer criatura voluntária adjacente, não apenas em criaturas com o traço Construct. Quando o alvo não possuir o traço Construct, a magia recebe o traço Healing durante essa conjuração.</p>
                  <p>Os valores da magia são modificados conforme o alvo:</p>
                  <ul>
                    <li><strong>Criatura sem o traço Construct.</strong> Ela recupera 4 Hit Points e recebe 4 Temporary Hit Points. Ambos os valores aumentam em 4 para cada Rank acima do 1º.</li>
                    <li><strong>Criatura com o traço Construct, incluindo você.</strong> Ela recupera 6 Hit Points e recebe 6 Temporary Hit Points. Ambos os valores aumentam em 6 para cada Rank acima do 1º.</li>
                    <li><strong>Objeto.</strong> A versão de 2 ações restaura 12 Hit Points. Esse valor aumenta em 12 para cada Rank acima do 1º.</li>
                  </ul>
                  <div className="talento-otimizacao">
                    <span className="talento-otimizacao-label">Otimização</span>
                    <p><strong>Interposição</strong> (Reação)<br /><em>Frequência: uma vez por dia. Gatilho: você ou um aliado a até 9 metros (30 pés) sofreria dano suficiente para reduzir seus Hit Points a 0.</em></p>
                    <p><em>Você não chega a tempo de impedir o golpe. Chega a tempo de decidir onde ele termina.</em></p>
                    <p>Você conjura Reconstituição Nodal sobre o alvo do gatilho, gastando 1 Focus Point normalmente. Para esta conjuração, use a versão de 1 ação sem gastar as ações exigidas por ela e ignore o alcance normal da magia. A recuperação e os Temporary Hit Points são aplicados antes de o dano ser resolvido.</p>
                  </div>
                </>}
              />
            </>,
            9: <>
              <TalentoCard
                titulo="Blindagem Adaptativa"
                img="https://i.imgur.com/gEgOhsd.jpeg"
                tags="Animus"
                descricao="As placas do seu chassi se reorganizam ao receber uma descarga de energia conhecida. O revestimento amortece o primeiro impacto e mantém a nova configuração por tempo suficiente para proteger você dos próximos."
                efeito={<>
                  <p>Durante suas preparações diárias, escolha três tipos de dano entre ácido, elétrico, fogo, frio, sônico e força.</p>
                  <p><strong>(Reação)</strong> <em>Uma vez por hora, quando você estiver prestes a sofrer dano de um ou mais dos tipos escolhidos.</em></p>
                  <p>Escolha um dos tipos selecionados presentes no dano desencadeador. Reduza o dano desse tipo em um valor igual ao seu nível.</p>
                  <p>Após resolver o dano desencadeador, você ganha resistência ao tipo escolhido igual à metade do seu nível, arredondada para baixo, por 1 minuto.</p>
                  <div className="talento-otimizacao">
                    <span className="talento-otimizacao-label">Otimização · Conversão de Energia</span>
                    <p>Enquanto estiver sob o efeito da resistência concedida por Blindagem Adaptativa, uma vez em cada um dos seus turnos, quando causar dano direto a uma criatura com uma ação ou atividade que tenha apenas essa criatura como alvo, você pode causar dano adicional a ela. O dano adicional é do tipo escolhido na reação e tem valor igual à resistência concedida pelo talento.</p>
                  </div>
                </>}
              />
              <TalentoCard
                titulo="Fuga Autônoma"
                img="https://i.imgur.com/48WnqaS.jpeg"
                tags="Animus"
                prerequisito="Protocolo de Estabilização."
                descricao="Quando seu núcleo se apaga, as articulações ainda respondem. Um circuito de reserva move seu chassi pelo chão, um impulso de cada vez."
                efeito={<>
                  <p>Enquanto estiver Unconscious por ter sido reduzido a 0 Pontos de Vida e ainda estiver com 0 Pontos de Vida, você ignora a penalidade de status de Unconscious à sua CA e aos seus salvamentos de Reflexos.</p>
                  <p>Nesse estado, você pode usar Stride uma vez no seu turno, após resolver seu teste de recuperação, se houver. Você pode usar esse Stride mesmo estando Prone e permanece Prone durante e após o movimento. A ação mantém o traço Move e não desencadeia reações de criaturas pelo uso de uma ação de movimento nem pela entrada ou saída de um quadrado.</p>
                  <div className="talento-otimizacao">
                    <span className="talento-otimizacao-label">Otimização</span>
                    <p>Após o primeiro Stride concedido por este talento no seu turno, você pode realizar uma ação adicional. Escolha entre usar um segundo Stride nas mesmas condições ou usar Take Cover mesmo estando Unconscious.</p>
                  </div>
                </>}
              />
              <TalentoCard
                titulo="Compartimento Ressonante"
                img="https://i.imgur.com/Q0D1EsT.jpeg"
                tags="Animus"
                prerequisito="Compartimento de Estoque."
                descricao="Seus circuitos conduzem a energia de itens mágicos pelo chassi. Você pode acelerar uma ativação ou alimentar de novo uma fórmula que já se esgotou."
                efeito={<>
                  <p>Você ganha as duas habilidades abaixo. Cada uma pode ser usada <strong>uma vez por dia</strong>, e você só pode aplicar <strong>uma delas por ativação</strong>.</p>
                  <p>Para usar qualquer uma dessas habilidades, o item mágico deve ser de nível igual ou inferior ao seu e estar guardado no Compartimento de Estoque ou em suas mãos. Se usar uma dessas habilidades em um item guardado, você pode ativá-lo diretamente do compartimento, sem precisar sacá-lo ou segurá-lo. Você deve cumprir os demais requisitos da ativação.</p>
                  <p><strong>Ativação Rápida.</strong> Durante seu turno, ative o item usando uma ativação que normalmente custe de 1 a 3 ações. Reduza o custo em 1 ação, até o mínimo de 1 ação, e remova o traço Manipulate se a ativação o possuir.</p>
                  <p><strong>Reativação.</strong> Use uma vez adicional uma ativação do item com frequência de uma vez por dia cujo uso já tenha sido gasto naquele dia. Pague os custos normais e aplique os traços habituais da ativação. Se o item for uma varinha, sua sobrecarga diária deve estar disponível. A Reativação consome essa sobrecarga e dispensa o teste de sobrecarga.</p>
                  <div className="talento-otimizacao">
                    <span className="talento-otimizacao-label">Otimização</span>
                    <p>Uma vez por dia, você pode aplicar Ativação Rápida e Reativação à mesma ativação. Você deve cumprir os requisitos de ambas as habilidades. A combinação tem seu próprio uso diário, sem gastar os usos individuais, e pode ser usada mesmo que eles já estejam gastos.</p>
                  </div>
                </>}
              />
              <TalentoCard
                titulo="Protocolo de Continuidade"
                img="https://i.imgur.com/lKoxoTV.jpeg"
                tags="Animus"
                descricao="Quando um circuito falha, seu núcleo transfere suas funções para componentes de reserva. O ajuste mantém o corpo e a mente em operação sob pressão."
                efeito={<>
                  <p><strong>(Reação)</strong> <em>Quando um efeito estiver prestes a aplicar Clumsy, Enfeebled ou Stupefied a você.</em></p>
                  <p>Escolha uma dessas condições que o efeito aplicaria e reduza o valor dela em 1 para essa aplicação. Se o valor chegar a 0, você evita essa aplicação da condição.</p>
                  <p>Depois de usar esta reação, você deve gastar 1 ação com o traço Manipulate para recalibrar seu chassi antes de poder usá-la novamente.</p>
                  <div className="talento-otimizacao">
                    <span className="talento-otimizacao-label">Otimização</span>
                    <p>Quando você usar Protocolo de Continuidade para reduzir uma condição imposta por uma criatura inimiga ou por um perigo, recupere Pontos de Vida iguais à metade do seu nível. Você também recebe essa cura se a redução impedir a aplicação da condição.</p>
                  </div>
                </>}
              />
              <TalentoCard
                titulo="Metamorfose Adaptativa"
                img="https://i.imgur.com/T0Hm9mH.jpeg"
                tags="Animus"
                descricao="Pelas marcas de desgaste no metal, você reconhece a forma da peça que falta. As juntas do seu chassi se soltam e se rearranjam. Um dedo se torna a chave de um ferrolho. Parte de um braço se torna o eixo de uma comporta. Quando a máquina volta a funcionar, você sente no próprio corpo o vazio da peça que deixou para trás."
                efeito={<>
                  <p>Você pode desprender uma parte do seu chassi e moldá-la para reproduzir a forma e a função mecânica de um componente físico. A peça moldada deve ser <strong>pelo menos uma categoria de tamanho menor que você</strong>. A metamorfose é inviável se a função pretendida depender de uma propriedade mágica da peça, como o poder de uma runa arcana ou o encantamento de uma chave. Você pode ter apenas uma peça desprendida por este talento de cada vez.</p>
                  <p><strong>Análise Prévia.</strong> Passe 1 minuto examinando o encaixe que a peça ocupará, a peça original ou um molde fiel. Para reproduzir uma chave, você precisa examinar a original ou um molde fiel dela. Você pode <strong>manter apenas um objeto analisado por vez</strong>. A análise pode ser reutilizada para reproduzir a mesma forma, e concluir uma nova análise substitui a anterior. Antes de você desprender a peça, o Mestre informa se há matéria suficiente no chassi, se a transformação é viável e qual valor de Drained, de 1 a 3, ela exige, conforme a complexidade da peça e o esforço que ela precisa suportar.</p>
                  <p><strong>Moldagem</strong> (2 ações) <code>[Manipulate]</code>. Desprenda uma parte do seu chassi, molde-a na forma analisada e receba o Drained determinado pelo Mestre. Você ou outra criatura pode encaixar e usar a peça. Ela mantém a forma moldada por até 10 minutos ou até ser reencaixada no seu chassi. Ao fim da transformação, a peça volta à forma original onde estiver.</p>
                  <p><strong>Recomposição.</strong> Com a peça recuperada em mãos, você pode gastar 1 ação com o traço Manipulate para reencaixá-la e encerrar o Drained causado por este talento. Se a peça continuar faltando nas suas próximas preparações diárias, seu chassi a reconstrói e a condição termina. O Drained deste talento só termina por reencaixe ou reconstrução, e seu valor não pode ser reduzido por outros meios.</p>
                  <div className="talento-otimizacao">
                    <span className="talento-otimizacao-label">Otimização</span>
                    <p>A Moldagem passa a custar <strong>1 ação</strong>, e a peça pode manter a forma moldada por <strong>até 1 hora</strong>.</p>
                    <p>Se a peça que falta no seu chassi estiver na sua linha de visão e a até <strong>18 metros (60 pés)</strong>, você pode gastar 1 ação com o traço Manipulate para atraí-la de volta. Para isso, a peça deve ter um trajeto livre até você após reassumir a forma original. Ela volta à forma original, percorre o trajeto e se reencaixa no seu chassi, encerrando o Drained causado por este talento.</p>
                  </div>
                </>}
              />
              <TalentoCard
                titulo="Centelha Errante"
                img="https://i.imgur.com/Q7pmNQZ.jpeg"
                tags="Animus"
                descricao="Você recolhe a Centelha do seu chassi e a faz despertar num corpo vazio. Os dedos de uma armadura esquecida voltam a se mover, e por um instante você vê o mundo do lugar onde ela passou anos imóvel."
                efeito={<>
                  <p><strong>Transferência</strong> (2 ações) <code>[Concentrate]</code>. Uma vez por dia, transfira sua Centelha para um corpo construído, inanimado e desocupado que você possa ver a até <strong>9 metros (30 pés)</strong>. O corpo pode ser até <strong>uma categoria de tamanho maior que você</strong> e deve ter articulações funcionais que permitam sua locomoção. Uma armadura articulada vazia, um manequim articulado ou a carcaça de um construto cuja animação tenha cessado podem servir como receptáculo.</p>
                  <p><strong>Corpo Emprestado.</strong> Por até <strong>10 minutos</strong>, seu chassi original fica imóvel, e você percebe o ambiente a partir do corpo emprestado. Enquanto o ocupa, você pode usar apenas Stride, Seek, Interact e Recall Knowledge. As ações físicas dependem da anatomia do receptáculo.</p>
                  <p>Use os Pontos de Vida, a Dureza, a CA, os salvamentos de Fortitude e Reflexos, a Percepção e o Deslocamento terrestre do receptáculo. Na falta de valores definidos, o Mestre usa as estatísticas do material para os Pontos de Vida e a Dureza, e um corpo animado semelhante como referência para os demais valores.</p>
                  <p>Para Recall Knowledge, use seus próprios modificadores de perícia. Efeitos dirigidos à sua mente podem afetar você através do receptáculo. Quando exigirem um salvamento de Vontade, use o seu próprio modificador.</p>
                  <p><strong>Vínculo e Retorno.</strong> Após a transferência, o vínculo se mantém enquanto o corpo emprestado estiver a até <strong>36 metros (120 pés)</strong> do seu chassi original, mesmo fora da linha de visão. Você pode retornar ao seu chassi como ação livre no seu turno. Sua Centelha retorna imediatamente se o chassi original sofrer dano, se o corpo emprestado for destruído ou ultrapassar o alcance do vínculo, ou se a duração terminar.</p>
                  <p><strong>Dano ao Receptáculo.</strong> O próprio receptáculo sofre o dano restante após a aplicação da sua Dureza. Você pode continuar a ocupá-lo após ele sofrer dano. Ao retornar ao seu chassi original por qualquer motivo, você sofre, em <strong>uma única instância de dano mental</strong>, o total de dano que o corpo emprestado sofreu durante a ocupação.</p>
                  <div className="talento-otimizacao">
                    <span className="talento-otimizacao-label">Otimização</span>
                    <p>Você pode ocupar o corpo emprestado por <strong>até 1 hora</strong>. Também pode usar os Deslocamentos de escavação, escalada, voo ou natação que a anatomia ou os mecanismos do corpo ainda permitam executar. Isso acrescenta as ações correspondentes Burrow, Climb, Fly ou Swim às suas opções. Use o Deslocamento do corpo para cada modo. Se ele tiver a capacidade física e o valor estiver indefinido, o Mestre determina o Deslocamento conforme a estrutura.</p>
                  </div>
                </>}
              />
              <TalentoCard
                titulo="Atualização Avançada"
                img="https://i.imgur.com/FoSL9i4.jpeg"
                tags="Animus"
                descricao="Você desmonta os módulos mais complexos do seu chassi e refaz suas conexões. Quando volta a montá-los, funções que antes estavam fora do seu alcance passam a fazer parte de você."
                efeito={<>
                  <p>Escolha 2 talentos de ancestralidade Animus de <strong>5º nível</strong> que você possua. Você recebe permanentemente a Otimização de cada um deles.</p>
                  <p>Você pode deixar uma das escolhas em aberto e defini-la mais tarde, durante quaisquer preparações diárias. Uma Otimização já instalada não pode ser trocada depois. Você pode selecionar este talento mais de uma vez, escolhendo talentos diferentes a cada vez.</p>
                </>}
              />
            </>
          }}
        </TalentosNiveis>
      </div>
    </details>

    <h2>🧬 Heranças</h2>
    <div className="heranca-grid">
      <HerancaCard
        identificador="Essência"
        titulo="Atormentada"
        placeholder="🤖"
        img="https://i.pinimg.com/736x/dc/11/18/dc1118a9d2659908ce94a71b6f2b0a5c.jpg"
        imgPopout="https://i.pinimg.com/736x/91/07/e3/9107e3bc7f33a28e92deb92039885211.jpg"
        descricao="A Essência Atormentada desperta onde o sofrimento foi grande demais para se dissipar junto com os corpos. Uma vila inteira passada ao fio da espada por bandidos, um cadafalso que enforcou inocentes junto com os culpados: é nesses lugares, ainda ecoando de dor, que uma alma se acende dentro do primeiro objeto que reste, uma boneca encharcada de sangue, um sino rachado, um espantalho esfarrapado. Ela se alimenta do que guarda magia gasta, pergaminhos vencidos, incensos queimados, varinhas partidas, como quem rói as sobras de um rito interrompido. E carrega o peso do berço por onde anda: é reservada, grave, atenta a maldições e a mortos inquietos, uma presença que parece sempre escutar algo que os outros não ouvem."
        elemento="Rituais · Maldições"
        sing1={<>Treinado em <strong>Occultism</strong>.</>}
        sing2={<><strong>Casco de Nulação</strong> — A violência que te deu origem queimou marcas no seu casco, e elas agem como um para-raios diante da magia hostil, escoando para o chão o que deveria te ferir. Você ganha resistência a Dano de Magias, de qualquer tradição ou escola, igual à metade do seu nível (mínimo 1).</>}
        sing3={<>
          <p><strong>Conduíte Ritualístico</strong> — Você despertou onde o sangue encharcou a terra e um rito interrompido ainda pairava no ar, e desde então a geometria da magia cerimonial se desenha sozinha diante dos seus olhos.</p>
          <ul>
            <li>Você pode aprender e realizar Rituais, e conta como 1 nível superior para ter acesso a eles e para conjurá-los.</li>
            <li>Você começa o jogo conhecendo 1 Ritual de Nível 1.</li>
          </ul>
        </>}
      />

      <HerancaCard
        identificador="Essência"
        titulo="Metódica"
        placeholder="🤖"
        img="https://i.pinimg.com/1200x/cc/64/b4/cc64b4c8a4b2b23beef065f19727fc7e.jpg"
        imgPopout="https://i.pinimg.com/736x/9b/24/c1/9b24c1d8b1417bc9c650ad448819566f.jpg"
        descricao="A Essência Metódica nasce onde o conhecimento se acumulou por tempo demais e a curiosidade impregnou as paredes. Uma biblioteca abandonada de portas fechadas há décadas, um observatório onde um velho astrônomo morreu sem terminar seus cálculos: é ali que uma alma desperta, preenchendo o corpo mais próximo, a gárgula de pedra da decoração, uma estátua, um autômato empoeirado de exposição. Ela se alimenta de informação em forma física, livros, papel, plástico, tudo que um dia serviu de suporte a algum saber. E se comporta como uma eterna estudante do mundo: observadora, analítica, incapaz de deixar uma pergunta sem resposta, catalogando tudo que vê com uma frieza que os outros às vezes confundem com desinteresse, quando é justamente o oposto."
        elemento="Intelecto · Mímica"
        sing1={<>Treinado em <strong>Arcana</strong>.</>}
        sing2={<>Você ganha o talento <strong>Recognize Spell</strong>.</>}
        sing3={<>
          <p><strong>Algoritmo de Mimetismo</strong> (Reação) — <em>Gatilho: uma criatura a até 18 metros (60 pés) que você possa ver conjura uma magia cujo nível seja igual ou inferior ao seu Nível máximo de mimetismo.</em></p>
          <p>Você processa a fórmula mágica no ato. Faça um teste de Lembrar Conhecimento (Arcana, Nature, Occultism ou Religion) para identificar a magia, contra a CD padrão do nível dela reduzida em 2. Em um sucesso, você armazena a magia na memória e pode conjurá-la a qualquer momento dentro de 1 minuto, gastando as ações que ela exigir.</p>
          <ul>
            <li>Você conjura a magia copiada usando a maior entre sua CD de classe e sua CD de conjuração, e ignora seus requisitos de componente material e de foco, tratando-a como uma cópia puramente mimética.</li>
            <li>Você é Treinado na CD de Magia e na Jogada de Ataque de Magia desta habilidade, subindo para Especialista no 12° nível e Mestre no 16°.</li>
            <li>Depois de conjurar a magia, ou se o minuto terminar sem que você a use, seus circuitos de mimetismo entram em resfriamento por 1 hora.</li>
            <li>Seu <strong>Nível máximo de mimetismo</strong> é 1, aumentando em 1 para cada 3 níveis que você tiver acima do 1°.</li>
          </ul>
        </>}
        talentos={{
          1: <>
            <TalentoCard
              titulo="Algoritmo de Extrapolação"
              img="https://i.imgur.com/fKLqkH3.png"
              tags="Animus · Metódica"
              descricao="Reproduzir uma fórmula é o começo. Você aprendeu a ler onde ela poderia ter ido se quem a escreveu tivesse fôlego para tanto, e a levá-la até lá."
              efeito={<>
                <p>Quando você conjura uma magia armazenada pelo Algoritmo de Mimetismo, ela é automaticamente conjurada no seu Nível máximo de mimetismo (heightened). Magias sem entrada de aprimoramento por nível são conjuradas nesse Nível do mesmo jeito, mas não ganham nenhum benefício adicional além do Nível usado para tentar neutralizá-las (counteract).</p>
                <p>Além disso, truques podem ser armazenados pelo Algoritmo de Mimetismo independentemente do Nível deles, e nem armazenar nem conjurar um truque aciona o resfriamento. Um truque copiado segue a regra normal de truques e é conjurado em um Nível igual à metade do seu nível, arredondada para cima.</p>
                <div className="talento-otimizacao">
                  <span className="talento-otimizacao-label">Otimização</span>
                  <p>Se o minuto terminar sem que você conjure a magia armazenada, o resfriamento passa a ser de 1 minuto em vez de 1 hora.</p>
                </div>
              </>}
            />
            <TalentoCard
              titulo="Acervo Interno"
              img="https://i.imgur.com/fg5sdJk.png"
              tags="Animus · Metódica"
              descricao="Em algum ponto você parou de ler livros e começou a guardá-los. Não na memória, e não no casco. Numa prateleira dobrada em algum lugar que não fica em lugar nenhum, e que abre quando você precisa."
              efeito={<>
                <p>Você aprende <strong>Pocket Library</strong> como uma magia inata arcana e pode conjurá-la uma vez por dia. Ela é conjurada em um Nível igual à metade do seu nível, arredondada para cima.</p>
                <p>Além disso, o tomo não exige uma mão livre para ser invocado. Ele emerge de um compartimento do seu próprio chassi e se sustenta sozinho enquanto você o consulta.</p>
                <div className="talento-otimizacao">
                  <span className="talento-otimizacao-label">Otimização</span>
                  <p>Você não escolhe a perícia ao conjurar a magia. Em vez disso, escolhe qual perícia o tomo cobre a cada vez que o invoca.</p>
                </div>
                </>}
            />
            <TalentoCard
              titulo="Contramedida Algorítmica"
              img="https://i.imgur.com/cgyoQ51.png"
              tags="Animus · Metódica"
              descricao="Reconhecer uma fórmula é apenas o primeiro passo. Seus circuitos aprenderam a capturar o padrão destrutivo de uma magia, dobrá-lo sobre si mesmo e devolver parte da energia ao ponto de origem."
              efeito={<>
                <p><strong>Contramedida Algorítmica</strong> (Reação) <code>[Concentrate]</code><br /><em>Gatilho: uma criatura a até 18 metros (60 pés) que você possa ver conjura uma magia que cause dano e você pode usar Recognize Spell para identificá-la.</em></p>
                <p>Você usa Recognize Spell contra a magia como parte desta reação. Além dos efeitos normais de Recognize Spell, aplique o efeito correspondente ao resultado do seu teste.</p>
                <ul>
                  <li><strong>Sucesso Crítico.</strong> Como o Sucesso, e o conjurador sofre dano igual ao seu nível, de um dos tipos de dano que a magia causaria, à sua escolha.</li>
                  <li><strong>Sucesso.</strong> Você recebe resistência a todo o dano causado pela magia igual à metade do seu nível (mínimo 1).</li>
                </ul>
                <p>Depois de usar esta reação, você deve gastar 1 ação com o traço Manipulate para recalibrar seu mecanismo antes de poder usá-la novamente.</p>
                <div className="talento-otimizacao">
                  <span className="talento-otimizacao-label">Otimização</span>
                  <p>A resistência concedida por Contramedida Algorítmica passa a ser igual ao seu nível, em vez de igual à metade do seu nível. Além disso, em um Sucesso Crítico, o dano causado ao conjurador passa a ser igual ao dobro do seu nível.</p>
                </div>
              </>}
            />
          </>,
          5: <>
            <TalentoCard
              titulo="Decompilação Arcana"
              img="https://i.imgur.com/Tdqc2uW.png"
              tags="Animus · Metódica"
              prerequisito="Capacidade de conjurar magias usando espaços de magia"
              descricao="Nem toda fórmula precisa ser executada. Às vezes ela vale mais desmontada: você abre a magia armazenada camada por camada, separa o que nela era só estrutura, e devolve o resto para os seus próprios sistemas."
              efeito={<>
                <p>Uma vez por dia, enquanto você tiver uma magia armazenada pelo Algoritmo de Mimetismo, você pode gastar uma ação livre para consumi-la em vez de conjurá-la. Ao fazer isso, recupere uma magia ou um espaço de magia de acordo com seu tipo de conjuração:</p>
                <ul>
                  <li><strong>Conjuração espontânea.</strong> Você recupera um espaço de magia gasto de Nível igual ou inferior ao da magia consumida.</li>
                  <li><strong>Conjuração preparada.</strong> Escolha uma magia de Nível igual ou inferior ao da magia consumida que você tenha conjurado de um espaço de magia preparado. Você recupera essa magia no espaço em que ela estava preparada.</li>
                </ul>
                <p>Consumir a magia desta forma não coloca seus circuitos de mimetismo em resfriamento.</p>
                <ul>
                  <li>O Nível considerado é o Nível original da magia conjurada pela criatura que disparou o Algoritmo, e não o Nível elevado pelo Algoritmo de Extrapolação.</li>
                  <li>Truques não podem ser consumidos desta forma, pois não correspondem a nenhum espaço de magia.</li>
                </ul>
                <div className="talento-otimizacao">
                  <span className="talento-otimizacao-label">Otimização</span>
                  <p>Ao consumir a magia, você também recupera 1 Ponto de Foco.</p>
                </div>
              </>}
            />
            <TalentoCard
              titulo="Interceptação Arcana"
              img="https://i.imgur.com/ZxYIidH.png"
              tags="Animus · Metódica"
              descricao="Compreender a fórmula rápido o bastante deixa de ser cópia. Você lê a estrutura enquanto ela ainda está se formando e a desmonta no ar, antes que ela chegue a existir."
              efeito={<>
                <p>Quando você obtém um sucesso crítico no teste de Lembrar Conhecimento do Algoritmo de Mimetismo, além de armazenar a magia, a conjuração que disparou a reação é interrompida antes de produzir qualquer efeito. A magia não acontece, mas todos os custos dela são gastos normalmente, incluindo o espaço de magia, o Ponto de Foco ou o uso diário que a criatura tenha empregado.</p>
                <p>Além disso, se você conjurar a magia armazenada até o fim do seu próximo turno, o custo em ações dela é reduzido em 1, até um mínimo de 1 ação.</p>
                <div className="talento-otimizacao">
                  <span className="talento-otimizacao-label">Otimização</span>
                  <p>A redução de ações passa a valer durante todo o minuto de retenção, e não apenas até o fim do seu próximo turno.</p>
                </div>
              </>}
            />
          </>,
          9: <>
            <TalentoCard
              titulo="Geometria Arcana"
              img="https://i.imgur.com/Crs2QRh.jpeg"
              tags="Animus · Metódica"
              prerequisito="Essência Metódica e capacidade de conjurar magias por meio de espaços de magia."
              descricao="Você enxerga a geometria de uma magia antes que ela tome forma. Seu núcleo recalcula a trajetória da energia no instante da conjuração: um raio se abre em leque, uma explosão se estreita num feixe e uma onda de energia se fecha ao seu redor."
              efeito={<>
                <p><strong>Geometria Arcana</strong> (1 ação) <code>[Spellshape]</code></p>
                <p>Se sua próxima ação for conjurar uma magia instantânea cuja área seja uma linha, um cone, uma explosão ou uma emanação, você pode remodelar essa área em uma <strong>linha, cone ou emanação</strong>, desde que a nova forma seja diferente da original. Uma explosão pode ser remodelada, mas nunca pode ser a forma resultante.</p>
                <div className="talento-tabela-rolagem" role="region" aria-label="Conversões de área da Geometria Arcana" tabIndex={0}>
                  <table>
                    <thead>
                      <tr><th scope="col">Área original</th><th scope="col">Nova linha</th><th scope="col">Novo cone</th><th scope="col">Nova emanação</th></tr>
                    </thead>
                    <tbody>
                      <tr><td><strong>Linha de comprimento X</strong></td><td>Não se aplica</td><td>X ÷ 2</td><td>Raio X ÷ 4</td></tr>
                      <tr><td><strong>Cone de comprimento X</strong></td><td>X × 2</td><td>Não se aplica</td><td>Raio X ÷ 2</td></tr>
                      <tr><td><strong>Explosão de raio X</strong></td><td>X × 4</td><td>X × 2</td><td>Raio X</td></tr>
                      <tr><td><strong>Emanação de raio X</strong></td><td>X × 4</td><td>X × 2</td><td>Não se aplica</td></tr>
                    </tbody>
                  </table>
                </div>
                <p>Arredonde a medida resultante para baixo até o múltiplo de 5 pés mais próximo. A nova área tem um máximo de <strong>60 pés de comprimento</strong> para uma linha, <strong>30 pés de comprimento</strong> para um cone ou <strong>15 pés de raio</strong> para uma emanação.</p>
                <p>A nova área se origina no seu espaço, independentemente do alcance original da magia. Os demais efeitos da magia não mudam, incluindo o dano, o teste de resistência e quais tipos de criatura ela pode afetar.</p>
                <div className="talento-otimizacao">
                  <span className="talento-otimizacao-label">Otimização</span>
                  <p>Depois de converter a área e aplicar o limite normal, aumente o comprimento da nova linha em <strong>20 pés</strong>, o comprimento do novo cone em <strong>10 pés</strong> ou o raio da nova emanação em <strong>5 pés</strong>. Essa ampliação faz parte da mesma ação.</p>
                  <p>Além disso, <strong>uma vez por hora</strong>, você pode usar Geometria Arcana como <strong>ação livre</strong> em vez de gastar 1 ação. Ela mantém o traço Spellshape e deve ser usada imediatamente antes de conjurar a magia.</p>
                </div>
              </>}
            />
            <TalentoCard
              titulo="Vestígios Arcanos"
              img="https://i.imgur.com/t0vnqSa.jpeg"
              tags="Animus · Metódica"
              prerequisito="Essência Metódica."
              descricao="Quando uma magia termina, quase todo mundo só enxerga o que ela fez. Você enxerga o que ela deixou: uma distorção no ar, um brilho preso às fibras de um tecido, uma ordem que a matéria ainda não esqueceu. Às vezes, esse fragmento basta para reconstruir a fórmula inteira."
              efeito={<>
                <p>Passe <strong>10 minutos</strong> examinando um local ou objeto que tenha sido afetado por uma magia nas últimas <strong>24 horas</strong>. Você não precisa ter presenciado a conjuração. Faça um teste de <em>Recall Knowledge</em> com a perícia apropriada à tradição da magia, contra a CD padrão do Rank dela. Em um sucesso, você identifica a magia, o Rank em que foi conjurada e há quanto tempo ela deixou o vestígio. Você só pode tentar analisar o mesmo vestígio uma vez.</p>
                <p><strong>Reprodução.</strong> Uma vez por dia, ao identificar uma magia dessa forma, você pode armazená-la se o Rank em que foi conjurada for igual ou inferior à <strong>metade do seu nível</strong>. Você pode conjurá-la <strong>uma vez antes das suas próximas preparações diárias</strong>, no Rank original, gastando as ações normais da magia e usando a CD e o modificador de ataque de magia do seu Algoritmo de Mimetismo.</p>
                <p>Analisar outros vestígios não apaga a magia armazenada. Você pode analisar vestígios das suas próprias magias, mas não pode armazená-las com este talento. A reprodução não conta como uma magia armazenada pelo Algoritmo de Mimetismo para efeitos de outros talentos.</p>
                <div className="talento-otimizacao">
                  <span className="talento-otimizacao-label">Otimização</span>
                  <p>Ao conjurar a magia armazenada, você pode elevá-la (<em>Heightened</em>) a um Rank igual à <strong>metade do seu nível</strong>. Isso não altera o limite de Rank para armazenar uma magia.</p>
                </div>
              </>}
            />
          </>
        }}
      />

      <HerancaCard
        identificador="Essência"
        titulo="Caótica"
        placeholder="🤖"
        img="https://i.pinimg.com/736x/89/ef/39/89ef39f905336d6c18a70f24b8da7f50.jpg"
        imgPopout="https://i.pinimg.com/1200x/0e/8b/1b/0e8b1b734a92ee9e71222cb5701d1fef.jpg"
        descricao="A Essência Caótica surge onde a violência foi absoluta e quase nada sobrou além de poeira. Um campo de batalha varrido até o último osso, uma fortaleza sitiada e reduzida a escombros fumegantes: é nesse resto que uma alma se enrosca, ocupando os destroços que ainda têm forma, a carcaça de um construto de guerra, um amontoado de armaduras retorcidas. Ela devora o que é duro, metal e pedra, lascas de arma e cacos de muralha, como se ainda mastigasse a batalha que a fez nascer. E nunca fica quieta: é impulsiva, inquieta, movida por uma energia que mal cabe no próprio corpo, sempre a um segundo de explodir em movimento, como um núcleo que insiste em girar mais rápido do que deveria."
        elemento="Físico · Marcial"
        sing1={<>Treinado em <strong>Athletics</strong>.</>}
        sing2={<>Escolha um tipo de dano entre cortante, perfurante ou contundente ao adquirir esta Essência. Você ganha resistência a esse tipo igual à metade do seu nível (mínimo 1).</>}
        sing3={<>
          <p><strong>Sobrecarga Caótica</strong> (Ação Livre) — <em>Frequência: uma vez por turno.</em></p>
          <p>Você canaliza a energia bruta do núcleo e fica Quickened 1 até o fim deste turno. Você só pode usar essa ação extra para Stride, Step ou Strike. No início do seu próximo turno, o esforço cobra o preço: você fica Slowed 1 até o fim desse turno, enquanto os pistões esfriam e sua alma se reassenta.</p>
        </>}
      />

      <HerancaCard
        identificador="Essência"
        titulo="Carinhosa"
        placeholder="🤖"
        img="https://i.pinimg.com/736x/d3/aa/51/d3aa51c1b5b48fbb03944c1c7dcc1fe9.jpg"
        imgPopout="https://i.pinimg.com/1200x/45/0d/de/450dde9211349430686353690f80f4cf.jpg"
        descricao="A Essência Carinhosa desperta onde o afeto foi tão intenso que impregnou o ar. Uma grande festa em que a alegria transbordou por dias, uma casa de cura onde muitas vidas foram salvas e muitas preces de gratidão foram ditas: é nesses lugares que uma alma floresce, no corpo mais delicado à mão, um manequim de porcelana, uma boneca de presente, uma imagem de santo. Ela se alimenta das sobras do cuidado e da celebração, cera de vela, flores, fitas e ataduras, e se nutre mais quanto mais amor genuíno o objeto tiver carregado. E se comporta como aquilo que é: acolhedora, atenta, sempre voltada para os outros, encontrando a própria força no bem-estar de quem está ao seu lado."
        elemento="Cura · Suporte"
        sing1={<>Treinado em <strong>Medicine</strong>.</>}
        sing2={<>Você ganha o talento <strong>Cooperative Nature</strong>.</>}
        sing3={<>
          <p><strong>Ressonância Afetiva</strong> — Cada gesto de cuidado e cada triunfo ao seu redor reverbera no seu núcleo e te fortalece.</p>
          <p><strong>Eco do Cuidado:</strong> uma vez por rodada, quando uma criatura aliada a até 9 metros (30 pés) recupera Pontos de Vida de um efeito, você recebe Pontos de Vida Temporários iguais ao seu nível, que duram até o fim do seu próximo turno.</p>
          <p><strong>Eco do Triunfo:</strong> uma vez por rodada, quando uma criatura aliada a até 9 metros (30 pés) obtém um sucesso crítico em uma jogada de ataque, teste de perícia ou salvamento, você recebe um bônus de status de +1 na sua próxima jogada de ataque, teste de perícia ou salvamento, até o fim do seu próximo turno.</p>
        </>}
      />
    </div>
  </>;
}

function Kodan() {
  return <>
    <Stats tamanho="2,00–3,20m (Grande)" idade="150–400 anos" pv="12" habilidades="Constituição + 1 livre" idiomas="1 + modificador de Inteligência (mín. 1)" deslocamento="6m (20 pés)" />
    <p><em>Veja as regras para <a href="https://2e.aonprd.com/Rules.aspx?ID=3270" target="_blank" rel="noopener noreferrer">personagens grandes</a>.</em></p>

    <h2>🎲 Habilidades</h2>
    <h3>Fisiologia Titânica [Kodan]</h3>
    <ul>
      <li><strong>Garras:</strong> 1d6 Cortante, traços Agile e Finesse.</li>
      <li><strong>Mordida:</strong> 1d8 Perfurante.</li>
      <li><strong>Habitante do Ártico:</strong> Resistência a Frio = metade do nível (mín. 1). Trata efeitos de Frio Extremo como um grau menos severo.</li>
    </ul>
    <h3>Espírito Resiliente [Kodan, Mental]</h3>
    <ul>
      <li>+1 circunstancial em Vontade contra efeitos com traço Emoção. Aumenta para +2 com PV abaixo de metade do máximo.</li>
    </ul>
    <h3>Orientação Sobrenatural [Kodan, Divine]</h3>
    <ul>
      <li>Conjura truque <em>Guidance</em> como magia inata divina, mas apenas em si mesmo.</li>
    </ul>
    <h3>Revelação Ancestral [Kodan, Divine, Stance] — 1x/dia</h3>
    <p>1 ação para ativar. Dura 1 minuto. Ganha PV Temporários = 1 + nível. Escolha um aspecto:</p>
    <ul>
      <li><strong>Manto da Salvação (Reação):</strong> Aliado em 15 pés falha em Save → +1 circunstancial (+2 no nível 11).</li>
      <li><strong>Intervenção Protetora (Reação):</strong> Aliado em 15 pés seria atingido → +1 circunstancial na CA (+2 no nível 11).</li>
      <li><strong>Presas Congelantes:</strong> Mordidas causam 1 Frio extra; alvo que não se mova sofre o dano novamente (+1/5 níveis).</li>
      <li><strong>Garras Trovejantes:</strong> Garras causam 1 Sônico extra; ressoa para segunda criatura a 15 pés do alvo (+1/5 níveis).</li>
      <li><strong>Brisa Revigorante (Dissipar):</strong> Encerra o Manifesto para curar 1d8 em emanação de 15 pés (+8 se concentrado em 1 alvo; +1d8/2 níveis).</li>
      <li><strong>Tempestade Debilitadora:</strong> Aura de 10 pés de Terreno Difícil para inimigos (30 pés no nível 11).</li>
      <li><strong>Fúria dos Céus:</strong> 1 ação/rodada para convocar raio em quadrado de 5 pés a 15 pés: 1d4 Elétrico (Reflexo Básico; falha crítica perde Reação). +1d4/2 níveis.</li>
    </ul>

    <h2>🧬 Heranças (Bênçãos Espirituais)</h2>
    <p>Escolha 2 Bênçãos Espirituais no 1° nível. Ver talentos abaixo para detalhes mecânicos de cada Bênção.</p>

    <h2>📀 Talentos de Ancestralidade</h2>
    <h3>Nível 1</h3>
    <ul>
      <li><strong>Abraço do Urso:</strong> Resistência a Frio +1 (+2 no nível 11). Durante descanso de 8h, até 4 criaturas próximas tratam Frio Extremo como um grau menos severo.</li>
      <li><strong>Orientação Compartilhada:</strong> Remove restrição de "somente em si mesmo" para Guidance. Ao usar em si mesmo, pode escolher aliado a 9m para também receber os benefícios.</li>
      <li><strong>Sentido Gélido:</strong> Meditação de 10 min: descobre direção da fonte de frio mais intensa em 10 milhas.</li>
      <li><strong>Entidade Sagrada:</strong> Treinado em Diplomacia ou Intimidação. +1 circunstancial contra divindades, sacerdotes e criaturas sagradas. Missão de Energia ao ganhar 1 Ponto de Renome com divindade não-maligna.</li>
      <li><strong>Patas do Inverno:</strong> Ignora terreno difícil não-mágico de neve/gelo. Tração perfeita em superfícies gélidas.</li>
      <li><strong>Olhar de Superioridade:</strong> Demoralize ignora penalidade por idioma e pode remover traço Auditório contra criaturas menores que você.</li>
      <li><strong>Inércia do Iceberg:</strong> +2 circunstancial na CD de Fortitude/Atletismo contra Shove e Trip.</li>
      <li><strong>Parábolas do Santuário:</strong> Treinado em Religião (ou outra). Pode usar Religião para a reação Aid em qualquer tarefa descrevendo um ensinamento de Koda. Missão de Energia ao concluir sidequest religiosa.</li>
    </ul>
    <h3>Nível 3</h3>
    <ul>
      <li><strong>Avanço do Colosso:</strong> Ignora penalidade de deslocamento de armaduras médias e pesadas.</li>
      <li><strong>Primeiro Toque de Koda:</strong> Pré-req: Sentido Gélido. +1 em uma resistência existente (+2/7°, +3/11°, +4/15°, +5/19°). Ao visitar local do Sentido Gélido, pode escolher outro tipo.</li>
      <li><strong>Peso e Opressão:</strong> Pré-req: Olhar de Superioridade. +1 Intimidação/Demoralize por categoria de tamanho menor (máx. +3). Reação: ao criatura falhar em Shove/Trip/Reposicionar você, tenta Demoralize (ela conta como maior se falha crítica).</li>
      <li><strong>Contato Congelante:</strong> Pré-req: Patas do Inverno. +1 Frio extra em garras (+1/4 níveis acima do 3°). <em>Esfriar</em> (2 ações): apaga chama pequena, resfria superfície ou congela 1,5m de água.</li>
      <li><strong>Ressonância Autoritária:</strong> 1 ação: voz perceptível até em tempestades por 1 minuto. +1 status em Intimidação e Performance. Missão de Energia ao influenciar grupo com sucesso.</li>
      <li><strong>Manto da Serenidade:</strong> Pré-req: Abraço do Urso. Durante descanso longo, 1 criatura adjacente recupera Sanidade e ganha 1 rerrolagem (Fortuna) em salvamento de Emoção no dia seguinte.</li>
    </ul>
    <h3>Nível 5</h3>
    <ul>
      <li><strong>Alcance Divino:</strong> Alcance de todos os ataques desarmados aumenta para 3m (10 pés).</li>
      <li><strong>Anatomia Superior:</strong> Garras sobem para 1d8; Mordida sobe para 1d10.</li>
      <li><strong>Vislumbre Estrelar:</strong> Pré-req: Orientação Compartilhada. Guidance em si mesmo dá +2. Ao rolar Iniciativa, pode conjurar Guidance como Ação Livre.</li>
      <li><strong>Autoridade Ressonante:</strong> Pré-req: Ressonância Autoritária. Conjura Command e Fear (1° rank, 1x/dia cada). Sob Ressonância Autoritária, alvos sofrem −1 em salvamentos contra essas magias.</li>
      <li><strong>Peregrino dos Santuários:</strong> Pré-req: Sentido Gélido. Revelação Ancestral recarrega em 1h. Ao visitar Santuário, ganha "Centelha do Início" para usar Revelação mesmo em recarga.</li>
      <li><strong>Revelação Primordial:</strong> Melhoria da Revelação Ancestral. Escolha até 3 vezes (sem repetição): Vigilância (Reação extra para Manto/Intervenção), Fúria (dano elemental escalável +1d4), ou Zelador (Tempestade ignora aliados; cura da Brisa sobe para 1d10).</li>
      <li><strong>Irmão Mais Velho:</strong> +2 circunstancial em Diplomacia para mediação. Reação: ao negociação falhar, impõe "Minuto de Silêncio" (Vontade CD Religião; falha = não pode agir hostilmente por 1 minuto). Missão de Energia ao mediar disputa sem violência.</li>
    </ul>
    <h3>Nível 7</h3>
    <ul>
      <li><strong>Toque Nostálgico:</strong> Ao tocar artefato/item mágico/escritura: teste de Religião para acessar memória. 1 uso por objeto; usos adicionais por semana causam dano de Sanidade. Missão de Energia ao resolver mistério com a visão.</li>
    </ul>
  </>;
}

function Sylvari() {
  return <>
    <Stats tamanho="1,50–2,00m (Médio)" idade="Indeterminada" pv="8" habilidades="2 escolhidas livremente" idiomas="1 + modificador de Inteligência (mín. 1)" deslocamento="7,5m (25 pés)" />

    <h2>🎲 Habilidades</h2>
    <h3>Fisiologia Verdejante [Sylvari]</h3>
    <ul>
      <li><strong>Fotossíntese:</strong> Possui traço Planta. Não precisa de comida se passar 4h/dia em luz solar direta (ainda precisa de água).</li>
      <li><strong>Imunidade Vegetal Parcial:</strong> Resistência a Veneno = metade do nível (mín. 1). +1 circunstancial em salvamentos contra Doenças e efeitos de Sono.</li>
      <li><strong>Camuflagem Orgânica:</strong> +1 circunstancial em Furtividade em ambientes naturais.</li>
    </ul>
    <h3>Amigo do Sol [Sylvari, Healing, Light]</h3>
    <ul>
      <li><strong>Absorção Vital:</strong> Ao recuperar PV (magia, poções, medicina), recupera adicionalmente 1/3 do nível (mín. 1).</li>
      <li><strong>Banhado pelo Sol:</strong> Em Luz Solar Direta fora de combate com PV abaixo de 50%: ganha Fast Healing 1 até atingir metade da vida.</li>
    </ul>
    <h3>Visão na Penumbra</h3>
    <p>Enxerga na luz fraca como luz plena. Ignora a condição Camuflado por luz fraca.</p>

    <h2>🧬 Heranças</h2>
    <p><em>Nota: Inacessíveis através do talento Adopted Ancestry.</em></p>
    <ul>
      <li><strong>Nascido da Aurora (folhagem verde):</strong> <em>Empatia Natural:</em> 1 min observando/interagindo com criatura inteligente → sintonia até o próximo descanso: +1 circunstancial em Percepção e testes de Carisma (social); +2 circunstancial em ataques/CD de efeitos Linguísticos. <em>Mente Sobre os Dialetos:</em> conhece idioma extra, podendo trocá-lo diariamente via meditação. <em>Palavras Inspiradoras</em> (1 ação): aliado sintonizado ganha PV Temporários = Nível + Carisma por 10 minutos.</li>
      <li><strong>Nascido do Raiar (folhagem dourada):</strong> Deslocamento base +5 pés. <em>Corredor das Matas</em> (1–3 ações, 1x/10min): 1 ação (+5 pés bônus); 2 ações (+5 / +10 pés); 3 ações (+5 / +10 / +15 pés), ignorando terreno difícil não-mágico. Após movimento: Dazzled até fim do próximo turno.</li>
      <li><strong>Nascido do Crepúsculo (folhagem azul):</strong> Treinado em Arcana/Natureza/Ocultismo/Religião (sua escolha). Ganha Recognize Spell gratuitamente. Aprende 2 truques da tradição escolhida (inatos); pode trocar 1 deles diariamente via meditação. <em>Análise Defensiva:</em> ao usar Recognize Spell e ter Sucesso: +1 CA/salvamentos contra a magia (Sucesso Crítico: +2).</li>
      <li><strong>Nascido da Noite (folhagem preta):</strong> Darkvision. <em>Manto das Sombras:</em> pode usar Hide sem cobertura em luz fraca/escuridão. <em>Pulso de Fogo-Fátuo</em> (1 ação): alvo a 30 pés, salvamento de Vontade; Sucesso = Dazzled 1 rodada; Falha = Dazzled 1 minuto; Falha Crítica = Blinded 1 rodada + Dazzled 1 minuto.</li>
    </ul>

    <h2>📀 Talentos de Ancestralidade</h2>
    <p><em>Em desenvolvimento — consulte o Mestre para talentos disponíveis.</em></p>
  </>;
}

function Norn() {
  return <>
    <Stats tamanho="1,80–2,60m (Médio)" idade="80–120 anos" pv="12" habilidades="Força, Constituição + 1 livre. Penalidade em Destreza" idiomas="1 + modificador de Inteligência (mín. 1)" deslocamento="7,5m (25 pés)" />

    <h2>🎲 Habilidades</h2>
    <h3>Resiliência Glacial [Norn, Cold]</h3>
    <p>Resistência a Dano de Gelo = metade do nível (mín. 1). Trata terreno difícil por gelo/neve/frio congelante como terreno normal.</p>
    <h3>Músculos da Montanha [Norn]</h3>
    <p>+1 circunstancial em Atletismo para Grapple e Shove. Conta como uma categoria de tamanho maior para capacidade de carga (Bulk) e para resistir a Grapple/Shove.</p>

    <h2>🧬 Bênçãos Espirituais</h2>
    <p>Escolha 2 Bênçãos Espirituais no 1° nível. Não pode repetir a mesma Bênção.</p>
    <table>
      <thead><tr><th>Espírito</th><th>Bênção</th><th>Benefício</th></tr></thead>
      <tbody>
        <tr><td>Urso</td><td>Vontade do Titã</td><td>Tamanho Grande (+2 PV de Ancestralidade, total 14 PV).</td></tr>
        <tr><td>Lobo</td><td>Caçador de Matilha</td><td>Treinado em Sobrevivência. Ao flanquear com aliado: você e o aliado +1 status no dano; alvo −1 em manobras contra vocês dois.</td></tr>
        <tr><td>Leopardo da Neve</td><td>Senso de Perigo</td><td>Low-Light Vision. +2 circunstancial em Percepção para Seek e detectar armadilhas. 1x/10min: Reação para +1 status em salvamento de Reflexo (+2 contra armadilhas).</td></tr>
        <tr><td>Corvo</td><td>Espião das Sombras</td><td>Familiar em forma de corvo com 2 habilidades. 1 ação Concentrate: vê pelos olhos do corvo a até 100 pés.</td></tr>
        <tr><td>Boi</td><td>Montaria de Guerra</td><td>Tamanho Grande. +2 Bulk máximo/sobrecarregado. −5 pés deslocamento. Aliado montado não precisa gastar ação para Maintain Grip; você pode usar Reação para que aliado não precise gastar ação para Maintain Balance.</td></tr>
        <tr><td>Coruja</td><td>Visão Amplificada</td><td>Darkvision. 1 ação (1x/10min): quadruplica alcance máximo de visão até fim do próximo turno.</td></tr>
        <tr><td>Baleia</td><td>Navegador Abençoado</td><td>Pode realizar 2 atividades de Exploração diferentes simultaneamente. Treinado em Sobrevivência. +1 status em Sobrevivência e Percepção durante fase de Exploração.</td></tr>
        <tr><td>Centopeia</td><td>Singularidade Macabra</td><td>Traço Void Healing. Resistência a Ácido = metade do nível. 1x/dia, 2 ações: Cone de 30 pés causando 1d10 Vazio/2 níveis (mín. 1d10) com Fortitude Básico.</td></tr>
        <tr><td>Águia</td><td>Mestre dos Céus</td><td>Velocidade de Voo de magias/itens +5 pés. 1x/hora, 1 ação: Fly Speed = velocidade em terra até fim do turno (deve terminar em solo sólido).</td></tr>
        <tr><td>Minotauro</td><td>Fúria Impiedosa</td><td>Com PV abaixo de metade: +1 status no dano desarmado/marcial e +5 pés ao Stride em direção a inimigo. +1 circunstancial em Vontade contra Emoção.</td></tr>
      </tbody>
    </table>

    <h2>📀 Talentos de Ancestralidade</h2>
    <h3>Nível 1</h3>
    <ul>
      <li><strong>Vigor das Lendas:</strong> +PV máximos igual ao nível atual. A cada nível subido, +1 PV adicional.</li>
      <li><strong>Espólio do Caçador:</strong> Treinado em Sobrevivência ou Artesanato. +1 em Sobrevivência para coletar espólios; +1 em Artesanato para criar itens a partir de partes de criaturas.</li>
      <li><strong>Orador das Eras [Auditório]:</strong> Nas preparações diárias, narra saga de 1 Espírito que possua. Você e até 2 aliados recebem benefício baseado no Espírito narrado (bônus específicos para Urso, Lobo, Corvo, Boi, Coruja, Baleia, Centopeia, Águia e Minotauro).</li>
      <li><strong>Impacto Glacial [Movimento]:</strong> 1x/hora, 2 ações: Stride + Strike. Sucesso: empurra 5 pés. Sucesso Crítico com arma Bludgeoning: empurra 10 pés; colisão com estrutura = dano adicional em 2 dados.</li>
      <li><strong>[LOBO] Honra da Matilha:</strong> Não precisa gastar ação para se preparar para Aid ao flanquear com aliado (gasta Reação normalmente). Sucesso Crítico em Aid: aliado também ganha +1 status no dano por dado da arma.</li>
      <li><strong>[CORUJA] Sentinela de Olhos de Gelo:</strong> +1 circunstancial em Percepção visual para Search/Localizar criaturas escondidas. Atividade <em>Disparo Vigilante</em> [2 ações]: +1 ataque, +2/4/6/8 dano conforme proficiência na arma.</li>
    </ul>
    <h3>Nível 3</h3>
    <ul>
      <li><strong>Coração da Saga [Mental]:</strong> +1 status em Vontade contra Medo. Reação (1x/hora): ao ter Sucesso em salvamento de Medo, ganha PV Temporários = 2x o nível por 1 minuto.</li>
      <li><strong>Eco de Shiverpeak:</strong> Expert em Sobrevivência (ou Natureza). Usa Sobrevivência no lugar de Percepção para detectar ameaças naturais e Seek em ambientes selvagens. +2 circunstancial em Sobrevivência para clima/abrigo. Missão de Energia ao investigar fenômeno natural estranho.</li>
      <li><strong>[LOBO] Uivo da Alcateia [Auditório]:</strong> 1x/hora, 1 ação Auditório: até 2 aliados escolhem entre +10 pés no próximo movimento, +1 em Iniciativa/Salvamento, ou +1d6 precisão no primeiro ataque contra alvo que você flanqueia com eles.</li>
      <li><strong>[CORUJA] Vigília Noturna:</strong> Durante descanso, permanece mentalmente alerta percebendo detalhes sutis, presenças escondidas e comportamentos anômalos.</li>
      <li><strong>Saga do Caçador [Concentração]:</strong> Req: Treinado em Natureza. Expert em Natureza. 1x/hora: ao acertar Strike, realiza Recall Knowledge como Ação Livre. CD −1 nível para Bestas, Plantas, Monstruosidades e criaturas com traço Frio.</li>
    </ul>
    <h3>Nível 5</h3>
    <ul>
      <li><strong>Comunhão Espiritual:</strong> 1h de meditação nas preparações diárias: recebe Benefício de Bênção de qualquer Espírito (mesmo sem possuí-la). Apenas 1 bênção extra ativa por vez.</li>
      <li><strong>Couro do Inverno:</strong> Nas preparações diárias: escolhe Bludgeoning, Piercing ou Slashing. Ganha Resistência = metade do nível (mín. 1) a esse tipo até o próximo descanso.</li>
      <li><strong>Frenesi de Shiverpeak:</strong> Início do turno: entra em Frenesi por até 3 rodadas. Ataques causam +1 dado de Gelo. Termina se não causar dano em um turno. Ao encerrar: Stunned por n° de rodadas do Frenesi (máx. Stunned 3).</li>
      <li><strong>Último Suspiro:</strong> 1x/dia. Gatilho: reduzido a 0 PV por ataque não-crítico. Salvamento de Fortitude (CD = dano sofrido): Sucesso = fica com 1 PV sem Wounded adicional; Sucesso Crítico = também pode fazer Strike corpo a corpo imediato como Reação.</li>
      <li><strong>[LOBO] Rastreador da Matilha:</strong> +2 circunstancial em Sobrevivência para Track e Percepção para Sense Motive contra criaturas rastreadas. Missão de Energia ao localizar criatura rastreada.</li>
      <li><strong>[CORUJA] Asas da Orácula [Metamorfose]:</strong> 1x/dia, 3 ações: asas espectrais por 10 min. Fly Speed = velocidade em terra. +2 circunstancial em Furtividade para se ocultar em Escuridão.</li>
    </ul>
  </>;
}

function Skritt() {
  return <>
    <Stats tamanho="0,60–1,00m (Pequeno)" idade="12–30 anos" pv="8" habilidades="Destreza, Constituição + 1 livre. Penalidade em Inteligência" idiomas="1 + modificador de Inteligência (mín. 1)" deslocamento="9m (30 pés)" />

    <h2>🎲 Habilidades</h2>
    <h3>Natureza Skritt [Skritt, Emotion]</h3>
    <ul>
      <li><strong>Instinto Covarde:</strong> −1 status em Vontade contra efeitos que causem Frightened.</li>
      <li><strong>Momento de Pânico (Reação):</strong> Gatilho: ganha Frightened. Realiza Stride devendo terminar mais longe da fonte de medo. Se disparar reação inimiga: atacante rola Flat Check CD 5; falha/erro = inimigo Off-Guard até fim do próximo turno.</li>
      <li><strong>Sorrateiro (Reação):</strong> Gatilho: aliado acerta Strike corpo a corpo em criatura flanqueada por você. Alvo sofre +1d4 dano de precisão (2d4 nível 5, 3d4 nível 11, 4d4 nível 17).</li>
      <li><strong>Surto do Rato (Reação, 1x/dia):</strong> Gatilho: você falharia em Salvamento ou seria atingido. Eleva 1 grau de sucesso (Falha Crítica → Falha, Falha → Sucesso, ou Sucesso Crítico inimigo → Sucesso, Sucesso → Falha). Depois: Fleeing por 1 rodada.</li>
    </ul>
    <h3>Visão na Penumbra</h3>
    <p>Enxerga na luz fraca como luz plena. Ignora a condição Camuflado por luz fraca.</p>

    <h2>🧬 Heranças</h2>
    <ul>
      <li><strong>Avarento:</strong> <em>Avaliador de Brilhosos:</em> +2 circunstancial em Percepção (Seek) para itens de metal/cristal; Sucesso em Avaliar joias = Sucesso Crítico. <em>Tremedeira na Mão:</em> 1x/10min, saca item como Ação Livre. <em>Apreciação Obsessiva</em> (1 ação [Manipulate]): ganha PV Temporários = nível por 1 min e recarrega Tremedeira. <em>Sujeito Mão Leve</em> (1 ação, requer Flanqueio ou Indetectado): teste de Thievery vs CD Percepção do alvo para roubar item em combate.</li>
      <li><strong>Escavador:</strong> Darkvision. Burrow Speed = metade da velocidade de caminhada (terra solta, não rocha). Ganha Quick Squeeze gratuitamente; move-se por espaços apertados à velocidade normal sem Off-Guard. Cobertura Natural: +1 CA em espaços apertados/submerso na terra.</li>
      <li><strong>Monstruoso:</strong> Tamanho Médio. PV de Ancestralidade sobe para 10. Mordida: 1d6 Perfurante + 1 Ácido, traço Finesse. Couro de Cicatrizes: Resistência 1 a Dano Físico (sobe a cada 5 níveis, máx. 5).</li>
      <li><strong>Rabudo:</strong> Climb Speed 15 pés; não Off-Guard ao escalar. Cauda Preênsil: realiza Interact com a cauda (pode empunhar arma Agile/Finesse; sem escudos ou armas sem esses traços). <em>Rasteira da Cauda</em> (1 ação): manobra Trip usando Acrobacia no lugar de Atletismo.</li>
      <li><strong>Pestilento:</strong> Sempre 1 grau superior em Saves contra Doenças. Resistência a Veneno = metade do nível. Mordida: 1d4 Perfurante (Finesse, Desarmado). <em>Absorver Patógeno</em> (Reação): armazena doença ao ter Sucesso no Save. <em>Liberar Peste</em> (1 ação, 1x/hora): próxima Mordida bem-sucedida transmite doença armazenada ignorando incubação. Peste Skritt: Estágio 1 (1d4 veneno), Estágio 2 (2d4), Estágio 3 (4d4).</li>
    </ul>

    <h2>📀 Talentos de Ancestralidade</h2>
    <p><em>Em desenvolvimento — consulte o Mestre para talentos disponíveis.</em></p>
  </>;
}

function HabilidadeCard({ titulo, img, placeholder = '🐉', children }) {
  return (
    <div className="habilidade-card">
      <div className="habilidade-card-img">{img ? <img src={img} alt={titulo} /> : placeholder}</div>
      <div className="habilidade-card-corpo">
        <h3>{titulo}</h3>
        {children}
      </div>
    </div>
  );
}

function TalentoCard({ titulo, tags, prerequisito, descricao, efeito, img, raro }) {
  return (
    <details className={`talento-card${raro ? ' talento-raro' : ''}`}>
      <summary className="talento-card-header">
        <div className="talento-thumb-wrapper">
          <div className="talento-card-img">
            {img ? <img src={img} alt={titulo} /> : '📀'}
          </div>
          {img && (
            <div className="talento-img-popout">
              <img src={img} alt={titulo} />
            </div>
          )}
        </div>
        <div className="talento-card-meta">
          <h4 className="talento-card-titulo">{titulo}</h4>
          {tags && <div className="talento-card-tags">{tags}</div>}
        </div>
      </summary>
      <div className="talento-card-corpo">
        {prerequisito && <p className="talento-card-prerequisito"><strong>Pré-requisito.</strong> {prerequisito}</p>}
        {descricao && <p className="talento-card-descricao"><strong>Descrição.</strong> {descricao}</p>}
        {efeito && <div className={`talento-card-efeito${descricao ? ' com-rotulo' : ''}`}>{efeito}</div>}
      </div>
    </details>
  );
}

function TalentosNiveis({ children }) {
  return [1, 5, 9, 13, 17].map(n => (
    <details key={n} className="talento-nivel">
      <summary>{n}° Nível</summary>
      <div className="talento-nivel-corpo">
        {children?.[n] || <p><em>Em desenvolvimento — consulte o Mestre para talentos disponíveis.</em></p>}
      </div>
    </details>
  ));
}

function HerancaCard({ identificador, titulo, descricao, elemento, img, imgPopout, imgPosition, placeholder = '🐉', sing1, sing2, sing3, sing4, talentos }) {
  return (
    <details className="heranca-card">
      <summary className="heranca-card-summary">
        <div className="heranca-thumb-wrapper">
          <div className="heranca-card-banner">
            {img ? <img src={img} alt={titulo} style={imgPosition ? { objectPosition: imgPosition } : undefined} /> : <span className="heranca-banner-placeholder">{placeholder}</span>}
          </div>
          {imgPopout && (
            <div className="heranca-img-popout">
              <img src={imgPopout} alt={`Arte — ${titulo}`} />
            </div>
          )}
        </div>
        <div className="heranca-card-info">
          <div className="heranca-card-tags">
            <span className="heranca-identificador">{identificador}</span>
            <span className="heranca-elemento">{elemento}</span>
          </div>
          <span className="heranca-titulo">{titulo}</span>
        </div>
      </summary>
      <div className="heranca-card-corpo">
        {descricao && <p className="heranca-descricao">{descricao}</p>}
        <details className="heranca-secao">
          <summary>Singularidades</summary>
          <div className="heranca-secao-corpo">
            {sing1 && <div className="sing-item">
              <span className="sing-label">Singularidade 1</span>
              {sing1}
            </div>}
            {sing2 && <div className="sing-item">
              <span className="sing-label">Singularidade 2</span>
              {sing2}
            </div>}
            {sing3 && <div className="sing-item">
              <span className="sing-label">Singularidade 3</span>
              {sing3}
            </div>}
            {sing4 && <div className="sing-item">
              <span className="sing-label">Singularidade 4</span>
              {sing4}
            </div>}
          </div>
        </details>
        <details className="heranca-secao">
          <summary>Talentos Dependentes</summary>
          <div className="heranca-secao-corpo">
            <TalentosNiveis>{talentos}</TalentosNiveis>
          </div>
        </details>
      </div>
    </details>
  );
}

function Drakan() {
  return <>
    <Stats tamanho="1,50–2,00m (Médio)" idade="50–90 anos" pv="10" habilidades="2 escolhidas livremente" idiomas="Tyrian + Metade do Modificador de Inteligência (arredondado para cima)" deslocamento="7,5m (25 pés)" />

    <h2>🎲 Habilidades</h2>

    <HabilidadeCard titulo="Fisiologia Dracônica" img="https://i.imgur.com/2AwpMYu.png">
      <p><strong>Descrição.</strong> Seu sangue é elemental. Ao escolher sua Herança Dracônica, você define seu Elemento e Tipo de Baforada. Você recebe as seguintes habilidades:</p>
      <p><strong>Efeito.</strong> <strong>Armas Naturais.</strong> Escolha uma das opções abaixo. Seus ataques desarmados causam dano físico + 1 de dano do seu Elemento.</p>
      <ul>
        <li><strong>Garras:</strong> 1d4 Cortante (Traços: Unarmed, Agile, Finesse).</li>
        <li><strong>Mordida:</strong> 1d8 Perfurante (Traços: Unarmed, Forceful).</li>
        <li><strong>Cauda:</strong> 1d6 Concussão (Traços: Unarmed, Trip, Sweep).</li>
      </ul>
      <p><strong>Escamas Protetoras.</strong> Você ganha resistência ao seu Elemento igual à metade do seu nível (mínimo 1).</p>
    </HabilidadeCard>

    <HabilidadeCard titulo="Hálito Elemental" img="https://i.imgur.com/p2FSlU1.png">
      <p><strong>Descrição.</strong> Você é capaz de manifestar o Elemento de sua Herança Dracônica através de uma baforada mortal.</p>
      <p><strong>Efeito.</strong> <strong>Arma de Sopro</strong> (2 Ações) <code>[Drakan] [Arcane] [Evocation] [Elemental]</code><br /><em>Frequência: Uma vez a cada 1 hora.</em></p>
      <p>Você exala energia pura. Todas as criaturas na área de um cone de 15 pés ou uma linha de 30 pés (sua escolha ao utilizar esta habilidade) sofrem <strong>2d6 de dano</strong> do seu Elemento (Tipo de Save varia de acordo com sua Herança Draconiana e usa sua CD de Classe). O dano aumenta em +1d6 a cada 2 níveis depois do 1º.</p>
      <p><strong>Inalar Elemento</strong> (Reação) <code>[Drakan] [Arcane] [Elemental]</code><br /><em>Gatilho: Você sofre dano do mesmo tipo do seu Elemento. Frequência: Uma vez por dia.</em></p>
      <p>Você inspira o próprio elemento, recarregando suas glândulas mortais. Reduza o dano sofrido pela metade e, se você já tiver utilizado sua Arma de Sopro, recupere imediatamente seu uso dela.</p>
    </HabilidadeCard>

    <HabilidadeCard titulo="Graciosidade do Dragão" img="https://i.imgur.com/d62pOKw.png">
      <p><strong>Descrição.</strong> Sua presença impõe respeito e você reconhece instintivamente a linhagem do poder.</p>
      <p><strong>Efeito.</strong> Você ganha um bônus de circunstância de +2 em testes de Percepção, Sobrevivência e Diplomacia contra:</p>
      <ul>
        <li>Criaturas com o traço <strong>Dragão</strong>.</li>
        <li>Criaturas com o traço do seu <strong>Elemento</strong> (ex: Fogo, Frio).</li>
      </ul>
      <p><em>Nota: A critério do mestre, este bônus pode se aplicar a criaturas tematicamente ligadas ao seu elemento, mesmo que não possuam o traço.</em></p>
    </HabilidadeCard>

    <details className="talentos-ancestralidade">
      <summary>📀 Talentos de Ancestralidade Independentes</summary>
      <div className="talentos-corpo">
        <TalentosNiveis>
          {{
            1: <>
              <TalentoCard
                titulo="Ascensão Fisiológica"
                tags="Drakan · Armamentos"
                descricao="Sua fisiologia dracônica evolui além de sua manifestação inicial, desenvolvendo novos arsenais físicos e aprofundando a afinidade elemental que permeia cada golpe."
                img="https://i.imgur.com/ZLMnijN.png"
                efeito={<>
                  <p>Você ganha um tipo adicional de Arma Natural da lista de Fisiologia Dracônica, diferente do que já possui.</p>
                  <p>Além disso, o bônus de dano elemental concedido por Fisiologia Dracônica passa a escalar com o número de dados de dano que sua arma natural possui: <strong>+1</strong> com 1 dado (base), <strong>+2</strong> com 2 dados (Striking), <strong>+3</strong> com 3 dados (Greater Striking), <strong>+4</strong> com 4 dados (Major Striking). Este bônus substitui o fixo de +1 original.</p>
                </>}
              />
              <TalentoCard
                titulo="Arsenal Dracônico"
                tags="Drakan · Armamentos"
                descricao="Todo dragão nasce com mais de um modo de matar. Você aprendeu a reconhecer isso e a refinar cada parte do seu corpo para uma função específica, tornando cada golpe uma escolha deliberada."
                img="https://i.imgur.com/jgKNlZo.png"
                efeito={<>
                  <p>Você ganha um tipo adicional de Arma Natural da lista de Fisiologia Dracônica, diferente dos que já possui.</p>
                  <p>Além disso, escolha uma das suas armas naturais para receber a seguinte melhoria permanente:</p>
                  <ul>
                    <li><strong>Garras:</strong> O dado de dano aumenta para 1d6. Ela ganha os traços Backswing e Versatile B.</li>
                    <li><strong>Mordida:</strong> O dado de dano aumenta para 1d10. Ela ganha o traço Deadly d10.</li>
                    <li><strong>Cauda:</strong> O dado de dano aumenta para 1d8. Ela ganha o traço Reach.</li>
                  </ul>
                </>}
              />
              <TalentoCard
                titulo="Escamas Resilientes"
                tags="Drakan · Defesa"
                descricao="As escamas de um Drakan não param de crescer. Endurecendo camada sobre camada com o tempo, elas assumem a forma que a vida exige. Ao selecionar este talento, você define permanentemente o que as suas se tornarão."
                img="https://i.imgur.com/EunWwxd.png"
                efeito={<>
                  <p>Escolha uma das três formas abaixo. Esta escolha é <strong>permanente</strong>. Suas escamas podem receber melhorias rúnicas como se fossem uma armadura convencional (Potency Rune até +3, Resilient Rune e runas de propriedade). Você não pode beneficiar-se deste talento e usar armadura simultaneamente — aplique apenas o maior bônus de item entre os dois.</p>
                  <p>Para fins de bônus de proficiência e Especialização de Armadura, utilize o maior entre sua proficiência em Desarmado ou sua proficiência na categoria equivalente desta forma de escama.</p>
                  <p><strong>Escamas Vívidas</strong> (Categoria: Desarmado)<br />
                  Escamas finas, flexíveis e iridescentes. Não restringem o movimento.<br />
                  Bônus de Item: +1 · Cap de DES: +5 · Penalidade Testes: — · Penalidade Velocidade: — · Req. Força: —</p>
                  <p><strong>Escamas Forjadas</strong> (Categoria: Armadura Média)<br />
                  Escamas sobrepostas e endurecidas como metal temperado.<br />
                  Bônus de Item: +3 · Cap de DES: +3 · Penalidade Testes: −2 · Penalidade Velocidade: −1,5m (5 pés) · Req. Força: +2<br />
                  Se o modificador de Força for inferior a +2, aplique −1 adicional em testes e −1,5m de velocidade além das penalidades normais.</p>
                  <p><strong>Escamas Pétreis</strong> (Categoria: Armadura Pesada)<br />
                  Placas densas e sobrepostas como basalto solidificado, quase impenetráveis.<br />
                  Bônus de Item: +6 · Cap de DES: +0 · Penalidade Testes: −3 · Penalidade Velocidade: −3m (10 pés) · Req. Força: +4 · Traço: <strong>Bulwark</strong><br />
                  Se o modificador de Força for inferior a +4, aplique −1 adicional em testes e −1,5m de velocidade além das penalidades normais.</p>
                </>}
              />
              <TalentoCard
                titulo="Horizonte do Predador"
                tags="Drakan · Sentidos"
                descricao="Dragões caçam em qualquer luz. Seus olhos aprenderam a fazer o mesmo."
                img="https://i.imgur.com/OQkidqc.png"
                efeito={<p>Você ganha <strong>Visão na Penumbra (Low-Light Vision)</strong>. Se sua Herança já concede esta visão, você ganha <strong>Visão no Escuro (Darkvision)</strong> em vez disso.</p>}
              />
              <TalentoCard
                titulo="Percepção Elemental"
                tags="Drakan · Sentidos"
                descricao="Com o tempo, você aprendeu a sentir seu Elemento antes de vê-lo. Uma temperatura, um faro, uma vibração que existe antes da percepção consciente."
                img="https://i.imgur.com/7hCvRkE.png"
                efeito={<>
                  <p>Em um raio de <strong>18 metros</strong>, você percebe concentrações do seu Elemento de forma imprecisa — chamas ativas, campos elétricos, gases tóxicos, água corrente, solo aquecido, entre outros. Ao usar a ação Buscar (Seek) para procurar uma criatura que esteja dentro de ou diretamente adjacente a uma fonte do seu Elemento, você recebe <strong>+1 de circunstância</strong> no teste de Percepção.</p>
                  <p>Além disso, uma vez por dia, você pode realizar uma atividade de 10 minutos em contato com uma fonte do seu Elemento. Se a fonte for suficiente (à critério do Mestre), você absorve parte de sua essência e recupera imediatamente o uso de <strong>Inalar Elemento</strong>.</p>
                </>}
              />
              <TalentoCard
                titulo="Voz do Dragão"
                tags="Drakan · Intimidação"
                descricao="Há algo no sopro de um dragão que criaturas elementais reconhecem antes de qualquer palavra. O medo vem primeiro, a compreensão depois."
                img="https://i.imgur.com/PcexFkh.png"
                efeito={<>
                  <p>Quando você usa Intimidação para Desmoralizar, você ignora a penalidade de <strong>−4</strong> por não compartilhar um idioma com o alvo — exceto contra criaturas com o traço <strong>Dragão</strong> ou com o traço do seu <strong>Elemento</strong>, que são familiarizadas demais com sua natureza para serem afetadas desta forma.</p>
                  <p>Se o alvo testemunhou você usar sua Arma de Sopro neste encontro, a CD de Vontade dele contra seu Desmoralizar sofre uma <strong>penalidade de circunstância de −1</strong>. Se o alvo sofreu dano da Arma de Sopro neste turno, essa penalidade aumenta para <strong>−2</strong>.</p>
                </>}
              />
              <TalentoCard
                titulo="Estirpe Reconhecível"
                tags="Drakan · Conhecimento · Social"
                descricao="O sangue dracônico carrega memória que você não viveu e impõe uma presença que você não precisa anunciar. Quem reconhece o que você é reage a isso antes de qualquer palavra."
                img="https://i.imgur.com/eqRtU8o.png"
                efeito={<>
                  <p>Você recebe o talento <strong>Additional Lore</strong>, escolhendo <strong>Dragon Lore</strong> como a perícia concedida. Você ganha os dois benefícios a seguir:</p>
                  <p><strong>Memória do Sangue:</strong> Uma vez por dia, você pode utilizar <strong>Dragon Lore</strong> em um teste de Lembrar Conhecimento sobre qualquer assunto, independente da perícia normalmente exigida, desde que seu nível de proficiência em Dragon Lore seja compatível com a raridade ou complexidade do assunto (à critério do Mestre).</p>
                  <p><strong>Presença Reconhecida:</strong> Uma vez por dia, você pode utilizar <strong>Dragon Lore</strong> no lugar da perícia normalmente exigida para uma das seguintes ações, com <strong>+1 de circunstância</strong> no teste:</p>
                  <ul>
                    <li>Se você possuir uma <strong>Herança Elemental</strong>, pode utilizá-la para <strong>Causar Impressão (Make an Impression)</strong>.</li>
                    <li>Se você possuir uma <strong>Herança Primordial</strong>, pode utilizá-la para <strong>Coagir (Coerce)</strong>.</li>
                  </ul>
                  <p><strong>Missão de Energia:</strong> Na primeira vez em cada período de Downtime que você usar Dragon Lore para Causar Impressão ou Coagir um NPC de importância narrativa (E3 ou superior) de forma que gere uma consequência concreta para o grupo — aliança, acordo, acesso ou conflito evitado — você recupera <strong>1 ponto de Energia</strong>.</p>
                </>}
              />
              <TalentoCard
                titulo="Avareza Dracônica"
                tags="Drakan · Manufatura · Sanidade"
                descricao="Todo dragão entende o valor das coisas antes de entender qualquer outra. O ouro não é riqueza para a sua espécie, é propósito. Você carrega essa fome, e ela tanto te sustenta quanto te assombra."
                img="https://i.imgur.com/04F6U3M.png"
                efeito={<>
                  <p>Você se torna Treinado em <strong>Manufatura (Crafting)</strong>. Você também aprende o truque <strong>Approximate</strong> como magia inata, podendo conjurá-lo à vontade.</p>
                  <p><strong>Apreciar a Riqueza</strong> (Atividade de 10 minutos) — <em>Frequência:</em> Uma vez por dia. Você contempla em silêncio um tesouro que pertença exclusivamente a você. Ao final do período, faça um teste de <strong>Vontade de Sanidade</strong> contra a CD padrão do seu nível:</p>
                  <ul>
                    <li><strong>Sucesso Crítico:</strong> Progressão Moderada na Escala de Sanidade.</li>
                    <li><strong>Sucesso:</strong> Progressão Pequena na Escala de Sanidade.</li>
                    <li><strong>Falha Crítica:</strong> Regressão Pequena na Escala de Sanidade.</li>
                  </ul>
                  <p>Esta habilidade só pode ser utilizada uma vez por tesouro. O que qualifica como um "tesouro" para fins desta habilidade aumenta conforme você sobe de nível, à critério do Mestre, acompanhando aquilo que sua avareza dracônica passa a considerar digno.</p>
                  <p><strong>Penalidade:</strong> Testemunhar um tesouro seu, ou que poderia ser seu, ser roubado ou destruído coloca sua sanidade em risco, exigindo um teste conforme determinado pelo Mestre.</p>
                </>}
              />
              <TalentoCard
                titulo="Catalisador Elemental"
                tags="Drakan · Sopro"
                descricao="O elemento que você respira e a magia que você conjura têm a mesma origem. Com esforço, você aprende a fazê-los coincidir."
                img="https://i.imgur.com/MiZpV2D.png"
                efeito={<>
                  <p>Ao conjurar uma magia que cause dano, você pode gastar <strong>1 Ação adicional</strong> e o uso da sua <strong>Arma de Sopro</strong> para infundir a magia com seu Elemento. Ao fazê-lo, todo o dano da magia é convertido para o tipo do seu Elemento.</p>
                  <p>Além disso, se a magia atingir apenas uma criatura, ela sofre <strong>+1d6 de dano elemental adicional</strong>. Se a magia causar dano em área, cada criatura atingida sofre <strong>+1 de dano elemental adicional</strong>. Ambos os valores aumentam conforme a progressão de dano da Arma de Sopro (+1d6 ou +1 a cada 2 níveis acima do 1°).</p>
                </>}
              />
              <TalentoCard
                titulo="Baforada à Queima-Roupa"
                tags="Drakan · Sopro"
                descricao="Agarrar um inimigo e respirar seu elemento diretamente nele tem uma eficiência que dispensa elegância."
                img="https://i.imgur.com/pUr1yLS.png"
                efeito={<p>Quando você usa sua Arma de Sopro enquanto mantém uma criatura na condição <strong>Grabbed</strong>, você pode optar por concentrar o sopro inteiramente nela, em vez de afetar uma área. Ao fazê-lo, a criatura sofre <strong>+2d6 de dano elemental adicional</strong> e tem uma <strong>penalidade de circunstância de −2</strong> em seu teste de resistência contra o sopro.</p>}
              />
              <TalentoCard
                titulo="Leitura de Território"
                tags="Drakan · Social"
                descricao="Dragões reconhecem hierarquia antes de processar palavras. Você entrou na sala e já está lendo quem manda e quem obedece."
                img="https://i.imgur.com/wYAnJT7.png"
                efeito={<>
                  <p>Ao observar um ambiente social por <strong>1 minuto</strong> sem ser percebido fazendo isso, faça um teste de <strong>Sociedade</strong> ou <strong>Percepção</strong> (CD determinada pelo Mestre). Em um sucesso, você identifica a figura de maior e de menor autoridade presentes na situação. Pelo restante da cena, você recebe <strong>+1 de circunstância</strong> em testes de <strong>Fazer um Pedido (Make a Request)</strong> direcionados a qualquer uma dessas duas figuras.</p>
                  <p><strong>Missão de Energia:</strong> Na primeira vez em cada período de Downtime que você utilizar as informações obtidas por Leitura de Território para garantir acesso, audiência ou favor de uma figura de autoridade que normalmente não o receberia, você recupera <strong>1 ponto de Energia</strong>.</p>
                </>}
              />
            </>,
            5: <>
              <TalentoCard
                titulo="Voo Rascunhado"
                tags="Drakan · Movimento"
                descricao="Ainda não é voo de verdade. É o reconhecimento de que o ar pode te sustentar por um instante, se você confiar nele."
                img="https://i.imgur.com/pxLntNI.png"
                efeito={<>
                  <p>Você ganha as seguintes habilidades de movimento:</p>
                  <p>(1 Ação) <em>Frequência:</em> Uma vez por rodada. Você voa. Se não possuir uma Velocidade de Voo, ganha uma <strong>Velocidade de Voo de 6 metros</strong> para este movimento. Se não estiver em solo firme ao final deste movimento, você cai.</p>
                  <p><strong>Rajada de Asas:</strong> Uma vez por dia, você pode forçar suas asas ao limite. Gaste <strong>3 Ações</strong> para voar 3 vezes consecutivas, cada uma com um bônus de circunstância de <strong>+1,5 metro (+5 pés)</strong> na Velocidade de Voo. Você ainda deve terminar o último movimento em solo firme ou cai.</p>
                </>}
              />
              <TalentoCard
                titulo="Sopro Implacável"
                tags="Drakan · Sopro"
                descricao="Seu sopro não apenas atinge. Ele fica."
                img="https://i.imgur.com/7aQcZAp.png"
                efeito={<>
                  <p><em>Pré-requisito: Hálito Elemental.</em></p>
                  <p>Sua Arma de Sopro ganha permanentemente os seguintes efeitos:</p>
                  <ul>
                    <li><strong>Persistente:</strong> Criaturas que falharem no teste de resistência sofrem <strong>Dano Persistente</strong> do seu Elemento igual a <strong>1</strong> por cada 2 dados de dano que o sopro causar, além do dano normal.</li>
                    <li><strong>Penetrante:</strong> O dano da Arma de Sopro ignora resistências numa quantidade igual à <strong>metade dos dados de dano</strong> que o sopro causar.</li>
                  </ul>
                </>}
              />
              <TalentoCard
                titulo="Baforada Analítica"
                tags="Drakan · Sopro"
                descricao="Você não apenas respira mais fundo. Você aprendeu a ocupar mais espaço e a guardar o que não usou."
                img="https://i.imgur.com/1zOP7Jf.png"
                efeito={<>
                  <p><em>Pré-requisito: Hálito Elemental.</em></p>
                  <p>Sua Arma de Sopro ganha permanentemente os seguintes efeitos:</p>
                  <ul>
                    <li><strong>Ampliada:</strong> A área do Sopro aumenta para um cone de <strong>6 metros (20 pés)</strong> ou uma linha de <strong>12 metros (40 pés)</strong>.</li>
                    <li><strong>Reserva:</strong> A Arma de Sopro ganha um uso adicional que pode ser utilizado <strong>uma vez por dia</strong>, independente da frequência normal.</li>
                  </ul>
                </>}
              />
              <TalentoCard
                titulo="Casca Reativa"
                tags="Drakan · Defesa"
                descricao="Suas escamas não apenas protegem. Elas respondem."
                img="https://i.imgur.com/TGFFoVc.png"
                efeito={<p>Sempre que uma criatura acertar você com um ataque corpo a corpo, ela sofre <strong>2 de dano do seu Elemento</strong>. Este dano aumenta em <strong>+1</strong> a cada 3 níveis acima do 5°. Contra ataques desarmados ou com armas naturais, o dano é aumentado em <strong>+1 adicional</strong>.</p>}
              />
              <TalentoCard
                titulo="Cuspir Elemento"
                tags="Drakan · Sopro"
                descricao="Nem todo sopro precisa ser uma tempestade. Às vezes basta uma faísca no lugar certo."
                img="https://i.imgur.com/1l8vZ3j.png"
                efeito={<>
                  <p><em>Pré-requisito: Hálito Elemental.</em></p>
                  <p>(1 Ação) [Flourish, Manipulação] — <em>Alcance:</em> <strong>9 metros (30 pés)</strong>. Escolha um dos seguintes modos:</p>
                  <ul>
                    <li><strong>Alvo único:</strong> Você cospe uma concentração do seu Elemento contra uma criatura visível dentro do alcance. Ela sofre dano igual à <strong>metade dos dados</strong> da sua Arma de Sopro (arredondado para baixo, mínimo 1d6), usando o mesmo tipo de save da sua Herança Dracônica e sua CD de Classe.</li>
                    <li><strong>Terreno:</strong> Você cospe o Elemento sobre uma área dentro do alcance. A área de <strong>1,5 metro (5 pés)</strong> torna-se <strong>Hazardous Terrain</strong> por <strong>1 minuto</strong>, causando 1 de dano do seu Elemento por dado que o ataque de alvo único causaria a qualquer criatura que se mova ou termine o turno nela.</li>
                  </ul>
                </>}
              />
              <TalentoCard
                titulo="Conexão Dracônica"
                tags="Drakan · Arcano"
                descricao="O Dragão que ecoa no seu sangue não é apenas origem. É uma presença que ainda responde, quando você sabe como chamá-la."
                img="https://i.imgur.com/BnoHzmG.png"
                efeito={<>
                  <p>Durante suas preparações diárias, você pode dedicar 10 minutos a uma conexão instintiva com o Dragão da sua Herança. Ao fazê-lo, escolha uma das três magias da lista correspondente abaixo. Até suas próximas preparações diárias, você pode conjurar essa magia como uma <strong>magia inata</strong>, uma vez por dia, usando sua CD de Classe. A magia é automaticamente <strong>heightened</strong> a um nível igual à metade do seu nível (arredondado para baixo, mínimo 1).</p>
                  <table>
                    <thead><tr><th>Herança</th><th>Magias</th></tr></thead>
                    <tbody>
                      <tr><td>O Corrosivo</td><td>Goblin Pox, Enfeeble, Grease</td></tr>
                      <tr><td>A Tempestade</td><td>Illusory Object, Sure Strike, Shocking Grasp</td></tr>
                      <tr><td>O Nocivo</td><td>Goblin Pox, Grease, Pass Without Trace</td></tr>
                      <tr><td>O Fornalha</td><td>Burning Hands, Fear, Command</td></tr>
                      <tr><td>O Feral</td><td>Snowball, Pass Without Trace, Sure Strike</td></tr>
                      <tr><td>O Tectônico</td><td>Pummeling Rubble, Runic Weapon, Sure Strike</td></tr>
                      <tr><td>Zhaitan</td><td>Grim Tendrils, Enfeeble, Fear</td></tr>
                      <tr><td>Mordremoth</td><td>Summon Plant or Fungus, Command, Sleep</td></tr>
                      <tr><td>Primordus</td><td>Burning Hands, Pummeling Rubble, Runic Weapon</td></tr>
                      <tr><td>Jormag</td><td>Fear, Charm, Sleep</td></tr>
                      <tr><td>Kralkatorrik</td><td>Shocking Grasp, Sure Strike, Command</td></tr>
                      <tr><td>Soo-Won</td><td>Hydraulic Push, Heal, Soothe</td></tr>
                      <tr><td>Aurene</td><td>Heal, Color Spray, Sanctuary</td></tr>
                    </tbody>
                  </table>
                </>}
              />
              <TalentoCard
                titulo="Ecos de Escamas"
                tags="Drakan · Exploração"
                descricao="O que um dragão foi não desaparece completamente. Fica impresso no material que ele deixou para trás, esperando alguém com sangue suficiente para ouvi-lo."
                img="https://i.imgur.com/OPiTiib.png"
                efeito={<>
                  <p>Ao passar <strong>10 minutos</strong> em contato direto com qualquer um dos seguintes, você experimenta um fragmento da memória mais intensa ou dos últimos momentos daquele ser ou lugar:</p>
                  <ul>
                    <li>Restos físicos (ossos, escamas, cinzas, dentes) de um Drakan ou Dragão morto há menos de um século.</li>
                    <li>Restos físicos de uma criatura com o traço do seu Elemento morta há menos de um século.</li>
                    <li>Um objeto ou local que possua o traço do seu Elemento de forma concentrada e duradoura.</li>
                  </ul>
                  <p>O Mestre determina o que é revelado e como. Esta habilidade não pode ser repetida com os mesmos restos ou local.</p>
                </>}
              />
              <TalentoCard
                titulo="Lar do Dragão"
                tags="Drakan · Exploração"
                descricao="Um dragão sem território não é um dragão. É apenas um animal perdido. Você aprendeu a diferença."
                img="https://i.imgur.com/aoD55Kz.png"
                efeito={<>
                  <p>Ao longo de <strong>1 dia inteiro</strong> de preparação, você pode marcar uma área de até <strong>1 milha</strong> ao seu redor como seu território, impregnando o ambiente com sua essência elemental através de sopro, marcas físicas e presença contínua. A área não pode já conter uma marca territorial de outro ser, nem possuir criaturas hostis ativas no momento da marcação.</p>
                  <p>Ao marcar o território, escolha uma das três sintonias abaixo. Enquanto estiver dentro do seu território, você recebe o benefício da sintonia ativa. Você pode alterar a sintonia ativa gastando <strong>1 Ação</strong> enquanto estiver no território.</p>
                  <ul>
                    <li><strong>Sintonia do Predador:</strong> +1 de circunstância em jogadas de ataque e testes de resistência.</li>
                    <li><strong>Sintonia do Vigia:</strong> +1 de circunstância em testes de perícia e de Percepção.</li>
                    <li><strong>Sintonia do Guardião:</strong> +1 de circunstância na CA e em testes de resistência.</li>
                  </ul>
                  <p>Você só pode ter um território ativo por vez. A marca se dissipa naturalmente se você ficar mais de <strong>15 dias</strong> sem retornar à área ou marcar uma outra área enquanto tiver uma ativa.</p>
                </>}
              />
              <TalentoCard
                titulo="Iniciado do Culto do Dragão"
                tags="Drakan · Raro"
                descricao="Há conhecimentos que não se encontram em livros, nem se herdam pelo sangue. Eles são transmitidos em rituais fechados, por aqueles que escolheram servir ao Dragão não por linhagem, mas por devoção. Você deu o primeiro passo nesse caminho."
                img="https://i.imgur.com/bIJJkk8.png"
                raro
                efeito={<>
                  <p><em>Pré-requisito: O personagem deve fazer parte de um Culto de adoração ao Dragão de sua Herança Dracônica. Este talento só pode ser selecionado com permissão explícita do Mestre.</em></p>
                  <p>Você aprende a primeira magia do Culto do Dragão ao qual você descende. Esta magia pode ser conjurada como <strong>magia inata</strong> uma vez por dia, usando sua CD de Classe.</p>
                  <p>As magias do Culto são poderosas além do que o corpo e a mente de um Drakan foram moldados para suportar. Cada uso cobra um <strong>preço</strong> — definido pelo Mestre de acordo com a natureza do Dragão cultuado e as circunstâncias da conjuração.</p>
                  <p>As magias de cada Culto são reveladas ao personagem durante o jogo, conforme seu envolvimento com a organização se aprofunda.</p>
                </>}
              />
            </>,
            9: <>
              <TalentoCard
                titulo="Escudo de Asas"
                img="https://i.imgur.com/8M7Tu7c.jpeg"
                tags="Drakan · Defesa"
                prerequisito="Voo Rascunhado"
                descricao="O mesmo movimento que abre suas asas para o voo permite recolhê-las num instante para proteger o rosto e o peito."
                efeito={<>
                  <p>Ao concluir o voo de 1 ação de <strong>Voo Rascunhado</strong> ou a <strong>Rajada de Asas</strong>, você pode usar a reação abaixo até o início do seu próximo turno.</p>
                  <p><strong>Escudo de Asas (Reação)</strong><br /><em>Gatilho:</em> Você é alvo de um ataque contra sua CA ou está prestes a fazer um salvamento de Reflexos.</p>
                  <p>Antes da rolagem, você recebe <strong>+2 de circunstância na CA contra o ataque</strong> ou <strong>+2 de circunstância no salvamento de Reflexos</strong> que acionou a reação. Se você habilitou esta reação com <strong>Rajada de Asas</strong>, o bônus aumenta para <strong>+3</strong>.</p>
                </>}
              />
              <TalentoCard
                titulo="Demolidor"
                img="https://i.imgur.com/BzelJAo.jpeg"
                tags="Drakan · Movimento"
                prerequisito="Especialista em Atletismo."
                descricao="Você toma impulso e põe todo o peso do corpo no impacto."
                efeito={<>
                  <p><strong>2 ações.</strong> Uma vez por hora, faça dois <em>Strides</em>. Ao terminar o movimento, você pode fazer um <em>Strike</em> corpo a corpo contra uma criatura, um objeto ou uma estrutura ao seu alcance. Use um ataque desarmado ou uma arma que cause dano base de Concussão nesse golpe. Você só pode alvejar objetos que estejam livres, sem que nenhuma criatura os vista, empunhe ou carregue. Contra um objeto ou uma estrutura imóvel sem CA, role o dano de um acerto normal.</p>
                  <p>Em um acerto, o golpe causa <strong>dano adicional de Concussão</strong> conforme seu nível e o alvo.</p>
                  <div className="talento-tabela-rolagem" role="region" aria-label="Dano adicional de Demolidor" tabIndex={0}>
                    <table>
                      <thead>
                        <tr><th scope="col">Nível</th><th scope="col">Outras criaturas</th><th scope="col">Constructos, objetos e estruturas</th></tr>
                      </thead>
                      <tbody>
                        <tr><th scope="row">9º a 12º</th><td>+1d6</td><td>+3d6</td></tr>
                        <tr><th scope="row">13º a 16º</th><td>+2d6</td><td>+6d6</td></tr>
                        <tr><th scope="row">17º em diante</th><td>+3d6</td><td>+9d6</td></tr>
                      </tbody>
                    </table>
                  </div>
                  <p>Ao calcular o dano desse golpe contra um <strong>objeto ou estrutura</strong>, reduza a Dureza do alvo em um valor igual ao seu nível, até o mínimo de 0. A redução vale apenas para esse impacto.</p>
                </>}
              />
              <TalentoCard
                titulo="Devorador de Elementos"
                img="https://i.imgur.com/TNaDMre.jpeg"
                tags="Drakan · Defesa"
                prerequisito="Inalar Elemento"
                descricao="Você prende no peito um elemento que seu corpo nunca produziu. Suas escamas se ajustam à energia retida, e você pode devolvê-la numa baforada."
                efeito={<>
                  <p>Você ganha o seguinte uso alternativo de <strong>Inalar Elemento</strong>.</p>
                  <p>
                    <strong>Devorador de Elementos (Reação)</strong><br />
                    <em>Frequência:</em> Uma vez por dia, com um uso separado de <strong>Inalar Elemento</strong>, recuperado nas suas preparações diárias.<br />
                    <em>Gatilho:</em> Você está prestes a sofrer dano de <strong>Ácido, Elétrico, Fogo, Frio, Sônico ou Veneno</strong> de um tipo diferente do Elemento da sua herança. Deve restar pelo menos <strong>1 ponto de dano desse tipo</strong> após aplicar suas imunidades, fraquezas e resistências.
                  </p>
                  <p>Escolha um único tipo de dano que satisfaça o gatilho. Reduza o dano desse tipo em um valor igual ao seu nível, até o mínimo de 0.</p>
                  <p>Após resolver o dano, você ganha <strong>resistência ao tipo inalado igual à metade do seu nível</strong>, arredondada para baixo, por <strong>1 minuto</strong>. Durante esse minuto, você pode usar <strong>Baforada Devorada</strong> uma vez. Você recebe ambos os benefícios mesmo que a reação reduza o dano do tipo escolhido a 0.</p>
                  <p>Apenas o uso normal de <strong>Inalar Elemento</strong> aciona as recargas vinculadas à reação, incluindo a da <strong>Arma de Sopro</strong>.</p>
                  <p><strong>Baforada Devorada (2 ações)</strong></p>
                  <p>Você exala o elemento inalado em um <strong>cone de 4,5 metros (15 pés)</strong> ou em uma <strong>linha de 9 metros (30 pés)</strong>, à sua escolha. A baforada causa dano do <strong>tipo inalado</strong> e usa os <strong>dados de dano da versão base da sua Arma de Sopro</strong>. No nível 9, são <strong>6d6</strong>.</p>
                  <p>Cada criatura na área faz um <strong>salvamento básico</strong> contra sua CD de Classe. Use <strong>Reflexos</strong> para Ácido, Elétrico ou Fogo e <strong>Fortitude</strong> para Frio, Sônico ou Veneno.</p>
                  <p>A <strong>Baforada Devorada</strong> tem uso próprio. Os aprimoramentos e as Singularidades da herança continuam vinculados à <strong>Arma de Sopro</strong>.</p>
                </>}
              />
              <TalentoCard
                titulo="Sopro do Primeiro Medo"
                img="https://i.imgur.com/ytTuWiD.jpeg"
                tags="Drakan · Sopro"
                prerequisito="Hálito Elemental"
                descricao="Seu sopro começa com um bramido grave. Por um instante, quem está no seu caminho sente o impulso de recuar diante de um dragão."
                efeito={<>
                  <p>Ao usar sua <strong>Arma de Sopro</strong> para causar dano em cone ou linha, você pode escolher rolar <strong>dois dados de dano a menos</strong>. Faça essa escolha antes de as criaturas na área rolarem seus salvamentos. Além do dano normal do salvamento:</p>
                  <ul>
                    <li><strong>Falha:</strong> A criatura fica <strong>Frightened 1</strong>.</li>
                    <li><strong>Falha crítica:</strong> A criatura fica <strong>Frightened 2</strong>.</li>
                  </ul>
                  <p>A aplicação de <strong>Frightened</strong> tem os traços <strong>Medo, Emoção e Mental</strong>. A atividade gasta o uso da Arma de Sopro normalmente.</p>
                </>}
              />
              <TalentoCard
                titulo="Instinto de Predador"
                img="https://i.imgur.com/1zpi9eK.jpeg"
                tags="Drakan · Movimento"
                descricao="Seu corpo se põe em movimento assim que você percebe a ameaça, antes que a luta comece de fato."
                efeito={<p><strong>Ação livre.</strong> Uma vez por hora, depois de definida a iniciativa e <strong>antes do primeiro turno do combate</strong>, você pode fazer um <strong>Stride</strong>, desde que já esteja ciente da presença de pelo menos um inimigo no encontro. O combate então segue a ordem normal de iniciativa.</p>}
              />
              <TalentoCard
                titulo="Cauda de Apoio"
                img="https://i.imgur.com/ghXKWFY.jpeg"
                tags="Drakan · Movimento"
                descricao="Você passa a cauda por trás de um aliado e, com um puxão curto, o guia para fora da linha de ataque ou para o flanco de um inimigo."
                efeito={<p><strong>1 ação</strong> <code>[Flourish]</code>. Escolha um aliado voluntário adjacente. <strong>Você e o aliado podem dar um Passo (<em>Step</em>) cada</strong> como parte desta ação. Cada um escolhe o próprio destino.</p>}
              />
              <TalentoCard
                titulo="Ascensão Dracônica"
                img="https://i.imgur.com/TzCy7uc.jpeg"
                tags="Drakan · Transformação"
                descricao="O primeiro estalo vem da coluna. Suas mãos encontram o chão, e o metal se dobra entre as escamas. Quando você ergue a cabeça, seus companheiros precisam olhar mais alto para encarar você."
                efeito={<>
                  <p><strong>3 ações</strong> <code>[Polymorph]</code>. Uma vez por dia, você assume sua forma de dragão por <strong>1 minuto</strong>. Seu tamanho aumenta em uma categoria, desde que haja espaço para crescer, e você ganha o <strong>traço Dragão</strong> enquanto estiver nessa forma. Seu equipamento se funde ao corpo e retorna quando a transformação termina. Você pode falar e conjurar magias que dispensem itens empunhados.</p>
                  <p><strong>Armas Naturais.</strong> Suas armas naturais da <strong>Fisiologia Dracônica</strong> ganham <strong>1,5 metro (5 pés) de alcance</strong>. Aumente em um passo o dado de dano de cada uma, incluindo os dados já aprimorados por <strong>Arsenal Dracônico</strong>, até d12. Nas versões básicas, as <strong>garras passam a d6</strong>, a <strong>mordida a d10</strong> e a <strong>cauda a d8</strong>.</p>
                  <p><strong>Armas Absorvidas.</strong> Ao se transformar, você pode vincular cada arma natural da <strong>Fisiologia Dracônica</strong> que possua a uma arma corpo a corpo diferente que esteja carregando, inclusive embainhada. Os vínculos duram até o fim da transformação. Cada <em>Strike</em> usa o <strong>dado base aprimorado, o tipo de dano físico e os traços da própria arma natural</strong>, e recebe as <strong>runas compatíveis e os poderes mágicos</strong> da arma vinculada. O dano adicional do item é somado ao golpe no tipo indicado pelo efeito. Você pode ativar os poderes da arma absorvida pela arma natural vinculada, que satisfaz o requisito de empunhar o item. Use os <strong>custos, a CD, os demais requisitos e os usos restantes</strong> do poder original. As <strong>Handwraps of Mighty Blows</strong> beneficiam as armas naturais sem vínculo.</p>
                  <p><strong>Armadura Absorvida.</strong> Se estiver vestindo armadura, suas escamas incorporam a proteção e as propriedades constantes dela. Calcule sua CA usando os bônus, os limites e a proficiência dessa armadura.</p>
                  <p><strong>Escudo Absorvido.</strong> Se estiver empunhando um escudo, ele se torna uma placa móvel do seu corpo. Você pode <strong>Erguer um Escudo</strong> com essa placa e, se possuir <strong>Shield Block</strong>, usar a Dureza e os PV do escudo absorvido normalmente.</p>
                  <p><strong>Escamas Resilientes.</strong> Se você usar <strong>Escamas Resilientes</strong> como proteção para calcular sua CA, recebe <strong>+1 de circunstância na CA e nos testes de salvamento</strong>. Sua resistência ao Elemento da sua herança passa a ser <strong>igual ao seu nível</strong>.</p>
                  <p><strong>Voo Rascunhado.</strong> Se possuir esse talento, use uma <strong>Velocidade de Voo de 12 metros (40 pés)</strong> nos movimentos que ele concede, ou sua própria Velocidade de Voo, se for maior. Aplique os bônus de <strong>Rajada de Asas</strong> normalmente. Você também ganha <strong>um uso adicional de Rajada de Asas</strong>, disponível até o fim da transformação.</p>
                  <p><strong>Arma de Sopro.</strong> Na primeira vez que usar sua <strong>Arma de Sopro</strong> em cone ou linha durante a transformação, a área passa a ser um <strong>cone de 9 metros (30 pés)</strong> ou uma <strong>linha de 18 metros (60 pés)</strong>. Os dados base dessa baforada passam a ser <strong>d10</strong>, mantendo a quantidade de dados. Você gasta o uso normalmente. Os dados d10 valem apenas para essa baforada.</p>
                  <p><strong>Desgaste.</strong> Quando a transformação termina, você fica <strong>Drained 1</strong> até suas próximas preparações diárias. Um efeito capaz de remover a condição pode encerrar esse desgaste antes. Se for reduzido a <strong>0 Pontos de Vida</strong> durante a transformação, ela termina imediatamente. Se você recuperar a consciência no mesmo combate após essa queda, fica <strong>Stunned 2</strong>.</p>
                </>}
              />
              <TalentoCard
                titulo="Adepto do Culto do Dragão"
                tags="Drakan · Raro"
                descricao="Há conhecimentos que não se encontram em livros, nem se herdam pelo sangue. Eles são transmitidos em rituais fechados, por aqueles que escolheram servir ao Dragão não por linhagem, mas por devoção. Você deu o primeiro passo nesse caminho."
                img="https://i.imgur.com/bIJJkk8.png"
                raro
                efeito={<>
                  <p><em>Pré-requisito: O personagem deve fazer parte de um Culto de adoração ao Dragão de sua Herança Dracônica. Este talento só pode ser selecionado com permissão explícita do Mestre.</em></p>
                  <p>Você aprende a segunda magia do Culto do Dragão ao qual você descende. Esta magia pode ser conjurada como <strong>magia inata</strong> uma vez por dia, usando sua CD de Classe.</p>
                  <p>As magias do Culto são poderosas além do que o corpo e a mente de um Drakan foram moldados para suportar. Cada uso cobra um <strong>preço</strong>, definido pelo Mestre de acordo com a natureza do Dragão cultuado e as circunstâncias da conjuração.</p>
                  <p>As magias de cada Culto são reveladas ao personagem durante o jogo, conforme seu envolvimento com a organização se aprofunda.</p>
                </>}
              />
            </>
          }}
        </TalentosNiveis>
      </div>
    </details>

    <h2>🧬 Heranças</h2>

    <h3>Herança Elemental</h3>
    <p>Os Drakans Elementais formam o grupo mais vasto e heterogêneo da espécie. Diferente dos Anciões, que são manifestações de uma vontade corruptora única, estes dragões evoluíram em simbiose com os ambientes naturais de Tyria. Eles são biologicamente distintos entre si: um Drakan das tempestades possui órgãos elétricos e escamas condutoras, enquanto um Drakan vital possui sangue fotossensível e sopro regenerativo. O único traço que os une é a capacidade de metabolizar magia elemental pura.</p>

    <div className="heranca-grid">
    <HerancaCard
      identificador="Preto"
      titulo="O Corrosivo"
      descricao="Habitante de pântanos fétidos. Predador de emboscada que se camufla na água estagnada. Biologia adaptada para corrosão e digestão externa."
      elemento="Ácido · Reflexo"
      sing1={<>Treinado em <strong>Furtividade (Stealth)</strong>.</>}
      sing2={<>Visão na Penumbra (<strong>Low-Light Vision</strong>). Você enxerga em condições de luz fraca como se fosse iluminação normal. Isso não lhe permite enxergar em escuridão total.</>}
      sing3={<><strong>Dissolução Cruel</strong> (1 Ação) [Drakan, Ácido] — <em>Frequência:</em> Uma vez a cada 10 minutos; <em>Alcance:</em> 9 metros. Você projeta um jato de ácido corrosivo contra um alvo visível. Ele deve fazer um teste de <strong>Reflexos Básico</strong> contra sua CD de Classe, sofrendo <strong>1d6 de dano de Ácido</strong> (+1d6 a cada 2 níveis acima do 1º). Se o alvo estiver sofrendo Dano Persistente ou estiver com a condição <strong>Sickened</strong> ou <strong>Enfeebled</strong>, o ataque causa +1 dado de dano adicional.</>}
    />

    <HerancaCard
      identificador="Azul"
      titulo="A Tempestade"
      descricao="Senhor dos ermos áridos e céus abertos. Usa eletricidade estática para caçar. Hierarquia rígida e vaidade baseada em domínio territorial."
      elemento="Elétrico · Reflexo"
      img="https://i.pinimg.com/736x/a2/23/0b/a2230b56a585377f8d3549f676df1e46.jpg"
      imgPopout="https://i.imgur.com/OImMaUt.png"
      imgPosition="center 30%"
      sing1={<>Treinado em <strong>Enganação (Deception)</strong>.</>}
      sing2={<>Voz da Miragem — Você aprende o truque mágico <em>Figment</em> como magia arcana inata, podendo lançá-lo à vontade. Ao contrário do normal, você pode conjurá-lo gastando apenas <strong>1 Ação</strong> em vez de 2.</>}
      sing3={<>
        <p><strong>Punição Trovejante</strong> (2 Ações) [Drakan, Elétrico, Arcano, Manipulate] — Você gasta o uso da sua <strong>Arma de Sopro</strong> para invocar um raio do céu. Escolha <strong>2 espaços</strong> de 1,5 metro (5 pés) visíveis dentro de <strong>18 metros</strong>, que não precisam ser adjacentes entre si. Criaturas nesses espaços devem fazer um teste de <strong>Reflexos Básico</strong> contra sua CD de Classe, sofrendo o mesmo dano que sua Arma de Sopro causaria. Cada espaço torna-se <strong>Hazardous Terrain</strong> por <strong>1 minuto</strong>. Qualquer inimigo que se mova ou termine seu turno em um desses espaços sofre <strong>1 de dano Elétrico</strong> (+1 a cada 2 níveis acima do 1°).</p>
        <p><strong>Eco da Punição</strong> (2 Ações) [Drakan, Elétrico, Arcano, Manipulate] — <em>Requisito:</em> Você possui pelo menos um espaço de Hazardous Terrain ativo criado por Punição Trovejante. Você invoca um segundo raio sobre o terreno carregado. Todas as criaturas em uma emanação de <strong>1,5 metro (5 pés)</strong> ao redor de cada espaço de Hazardous Terrain ativo devem fazer um teste de <strong>Reflexos Básico</strong> contra sua CD de Classe, sofrendo o mesmo dano que sua Arma de Sopro causaria. O Hazardous Terrain é <strong>consumido</strong> pela detonação.</p>
      </>}
      talentos={{
        1: <>
          <TalentoCard
            titulo="Flagelo Elétrico"
            tags="Drakan · A Tempestade · Elétrico"
            descricao="O relâmpago não para no primeiro alvo. Nunca parou."
            img="https://i.imgur.com/wu9seBb.png"
            efeito={<>
              <p>Você ganha a seguinte habilidade de combate:</p>
              <p>(2 Ações) <em>Frequência:</em> Uma vez por dia. Realize um Strike corpo a corpo. Este Strike conta como dois ataques para fins de <strong>penalidade de ataque múltiplo (MAP)</strong>. Em um acerto, o ataque causa <strong>+1d6 de dano Elétrico adicional</strong> (+1d6 a cada 4 níveis acima do 1°) e o uso desta habilidade é consumido.</p>
              <p>Ao acertar, um arco elétrico salta do alvo para um inimigo a até <strong>4,5 metros (15 pés)</strong> dele, e então para um terceiro inimigo a até 4,5 metros do segundo. Cada alvo do arco deve fazer um teste de <strong>Reflexos Básico</strong> contra sua CD de Classe, sofrendo dano igual ao dano Elétrico adicional do Strike.</p>
              <p>Se o Strike errar, o uso desta habilidade não é consumido. Recupera seu uso ao utilizar <strong>Inalar Elemento</strong>.</p>
            </>}
          />
          <TalentoCard
            titulo="Distração Relampejante"
            tags="Drakan · A Tempestade · Elétrico"
            descricao="A ilusão não precisa ser convincente. Às vezes, basta ser barulhenta o suficiente para que o corpo reaja antes que a mente decida."
            img="https://i.imgur.com/xZ70LhH.png"
            efeito={<>

              <p>Ao conjurar ou sustentar <em>Figment</em>, você pode canalizar uma descarga elétrica através da ilusão para criar uma distração explosiva. Esta ação possui o traço <strong>Manipulate</strong> e produz um som estrondoso audível em um raio significativo ao redor de você, à critério do Mestre.</p>
              <p>Ao utilizar desta maneira, faça um teste de <strong>Enganação</strong> contra a CD de Percepção do alvo. Em vez dos efeitos normais de Create a Diversion, aplique os seguintes resultados:</p>
              <ul>
                <li><strong>Sucesso:</strong> O alvo fica <strong>Clumsy 1</strong> por 1 rodada enquanto realiza movimentos evasivos.</li>
                <li><strong>Sucesso Crítico:</strong> O alvo fica <strong>Clumsy 2</strong> por 1 rodada.</li>
              </ul>
              <p>Independente do resultado, o alvo ganha <strong>+4 de circunstância</strong> em sua CD de Percepção contra tentativas normais de Create a Diversion pelo próximo minuto. Uma vez afetado por Distração Relampejante, o alvo fica <strong>imune</strong> a ela por <strong>24 horas</strong>.</p>
            </>}
          />
        </>,
        5: <>
          <TalentoCard
            titulo="Afinidade Condutora"
            tags="Drakan · A Tempestade · Elétrico"
            descricao="Há Drakans que percebem a eletricidade ao redor. Você a respira. O campo elétrico ao seu redor não é um sentido que você ativa, é o estado natural de quem nunca esteve realmente separado do elemento que carrega."
            img="https://i.imgur.com/R6Ebzyp.png"
            efeito={<>
              <p><em>Pré-requisito: Percepção Elemental.</em></p>
              <p>O raio de percepção do seu Elemento concedido por Percepção Elemental aumenta para <strong>36 metros</strong>.</p>
              <p>Ao detectar seu Elemento dentro deste raio, você pode absorvê-lo gastando <strong>1 Ação</strong> em vez de uma atividade de 10 minutos, sem precisar tocar a fonte. A fonte deve estar dentro do seu raio de percepção.</p>
              <p>Ao usar <strong>Punição Trovejante</strong>, você pode escolher um <strong>terceiro espaço</strong> adicional para o raio cair, seguindo as mesmas regras dos dois espaços originais.</p>
            </>}
          />
          <TalentoCard
            titulo="Domínio do Arco"
            tags="Drakan · A Tempestade · Elétrico"
            descricao="Para um Drakan da Tempestade, Electric Arc não é magia aprendida. É memória muscular. A única diferença entre você e os outros é que você descobriu que o arco não precisa parar em dois alvos."
            img="https://i.imgur.com/oCZQOWH.png"
            efeito={<>
              <p>Você aprende <strong>Electric Arc</strong> como magia arcana inata, podendo conjurá-la à vontade. Se já possuir Electric Arc, aprenda outro truque da lista arcana em vez disso.</p>
              <p>Ao conjurar Electric Arc, você pode gastar <strong>1 Ação adicional</strong> para alvejar um <strong>terceiro alvo</strong> dentro do alcance normal da magia. O terceiro alvo realiza seu próprio teste de resistência individualmente.</p>
            </>}
          />
          <TalentoCard
            titulo="Realidade Distorcida"
            tags="Drakan · A Tempestade · Social"
            descricao="Toda tempestade começa com uma faísca que ninguém vê. Você aprendeu a ser essa faísca: invisível, silenciosa, já dentro da mente de quem ainda acredita estar a salvo."
            img="https://i.imgur.com/Y7nakl2.png"
            efeito={<>
              <p>Como uma atividade que pode durar até <strong>1 dia</strong>, você conduz uma operação de desinformação, espalhando deliberadamente uma crença falsa sobre um único tópico na mente de até <strong>10 criaturas</strong> escolhidas. Para ser afetada, cada criatura deve estar carregando um objeto físico pequeno previamente marcado por você com sua essência elétrica. Você sustenta fragmentos imperceptíveis de <em>Figment</em> vinculados a esses objetos ao longo do período, ignorando o alcance normal da magia.</p>
              <p>A desinformação deve ser definida antes de iniciar a atividade e não pode abranger mais de um tópico. O Mestre pode exigir testes de <strong>Enganação</strong> contra a CD de Percepção dos alvos para determinar se a desinformação é absorvida ou detectada. Uma criatura que detecte ou seja submetida a esta habilidade fica <strong>permanentemente imune</strong> a ela.</p>
              <p><strong>Missão de Energia:</strong> Na primeira vez em cada período de Downtime que você utilizar Realidade Distorcida para espalhar uma desinformação relevante para a trama, você recupera <strong>1 ponto de Energia</strong>.</p>
            </>}
          />
        </>,
        9: <>
          <TalentoCard
            titulo="Arco da Tempestade"
            img="https://i.imgur.com/bEof9Xz.jpeg"
            tags="Drakan · A Tempestade · Elétrico"
            prerequisito="Domínio do Arco"
            descricao="Você sustenta a descarga por mais um instante. O arco alcança alvos mais distantes e chega a cada um com força suficiente para fazer o chão estalar."
            efeito={<p>Ao conjurar <em>Electric Arc</em>, você pode gastar <strong>1 ação adicional</strong>, para um total de <strong>3 ações</strong>. Nessa conjuração, escolha <strong>até três criaturas</strong> a até <strong>18 metros (60 pés)</strong> de você e use <strong>d6 no lugar de todos os d4 de dano</strong> da magia. Cada alvo faz seu próprio <strong>salvamento básico de Reflexos</strong>.</p>}
          />
          <TalentoCard
            titulo="Passo entre Relâmpagos"
            img="https://i.imgur.com/WbkE7NW.jpeg"
            tags="Drakan · A Tempestade · Elétrico"
            prerequisito="Punição Trovejante"
            descricao="O chão ainda guarda a carga do seu raio. Você se desfaz num clarão e reaparece onde ele caiu."
            efeito={<p><strong>1 ação</strong> <code>[Flourish] [Teleportation]</code>. Escolha um espaço <strong>visível e desocupado</strong>, a até <strong>18 metros (60 pés)</strong> de você, que ainda esteja carregado pela sua <strong>Punição Trovejante</strong>. Você se teletransporta para esse espaço e consome a carga do destino. Apenas esse espaço deixa de ser <strong>Hazardous Terrain</strong> e de servir como ponto para <strong>Eco da Punição</strong>.</p>}
          />
        </>
      }}
    />

    <HerancaCard
      identificador="Verde"
      titulo="O Nocivo"
      descricao="Nativo de florestas densas. Estrategista paciente que usa terreno e miasmas para enfraquecer presas. Territorial e observador."
      elemento="Veneno · Fortitude"
      sing1={<>Treinado em <strong>Sociedade (Society)</strong>.</>}
      sing2={<>Pele Tóxica — Sua pele secreta toxinas que reagem ao contato físico. Sempre que uma criatura adjacente acertar você com um ataque Desarmado, ou tiver sucesso em um teste de Atletismo para aplicar <strong>Grabbed</strong> ou <strong>Shoved</strong> em você, ela sofre <strong>1 de dano de Veneno</strong> (+1 a cada 4 níveis acima do 1º, até +5 no 17º nível).</>}
      sing3={<><strong>Destilar Peçonha</strong> (Atividade de 10 Minutos) [Manipulação] — Você extrai e refina o veneno de suas próprias glândulas em frascos de vidro. <em>Frequência:</em> Até <strong>2 doses por dia</strong>; as doses expiram em <strong>24 horas</strong>. O veneno produzido é do tipo <strong>Injury</strong>. Aplicar o veneno a uma arma ou munição requer <strong>1 Ação</strong> [Manipulação]. A próxima vez que a arma acertar, o alvo deve fazer um teste de <strong>Fortitude</strong> contra sua CD de Classe: em uma <strong>falha</strong>, ele sofre <strong>1d6 de dano de Veneno</strong> e <strong>1 de dano Persistente de Veneno</strong> (+1d6 inicial e +1 persistente a cada 2 níveis acima do 1º); em <strong>sucesso crítico</strong>, não sofre efeito algum; em <strong>falha crítica</strong>, o dano inicial é dobrado.</>}
    />

    <HerancaCard
      identificador="Vermelho"
      titulo="O Fornalha"
      descricao="Predador alfa das montanhas. Metabolismo exige calor constante, temperamento agressivo e dominador. Força bruta é sua única lei."
      elemento="Fogo · Reflexo"
      sing1={<>Treinado em <strong>Intimidação (Intimidation)</strong>.</>}
      sing2={<>
        <p>Tirania Ardente — Sua agressividade incendiária impõe obediência pelo terror. Sempre que você causar dano de Fogo a um alvo durante o turno atual, você ganha <strong>+1 de circunstância</strong> em testes de Intimidação para usar Demoralize contra esse alvo neste mesmo turno.</p>
        <p>Rugido Universal — Ao usar Demoralize contra um alvo que sofreu seu dano de Fogo neste turno, você ignora a penalidade de <strong>−4</strong> normalmente imposta por não compartilhar um idioma com o alvo.</p>
      </>}
      sing3={<>
        <p><strong>Napalm:</strong> Ao usar sua Arma de Sopro, ela adquire uma consistência viscosa e incendiária. Criaturas que <strong>falharem</strong> no teste de resistência também sofrem <strong>Dano Persistente de Fogo</strong> igual à metade do seu nível (mínimo 1), além do dano normal.</p>
        <p><strong>Incinerar</strong> (1 Ação) [Drakan, Fogo] — <em>Frequência:</em> Uma vez por dia; <em>Alcance:</em> 9 metros. Você concentra sua energia sobre as chamas que já consomem o inimigo, provocando uma combustão explosiva. Escolha um inimigo com Dano Persistente de Fogo dentro do alcance: ele sofre <strong>1d6 de dano de Fogo imediato</strong> (+1d6 a cada 2 níveis acima do 1º), e o Dano Persistente de Fogo é então <strong>encerrado</strong>. Se o alvo estiver com a condição <strong>Frightened</strong>, esse dano é dobrado.</p>
      </>}
    />

    <HerancaCard
      identificador="Branco"
      titulo="O Feral"
      descricao="Nômade das tundras gélidas. Solitário e movido por instinto puro. Memória eidética para rancores e presas que escaparam."
      elemento="Frio · Fortitude"
      sing1={<>Treinado em <strong>Sobrevivência (Survival)</strong>.</>}
      sing2={<>Faro de Sangue — Você ganha o sentido <strong>Olfato (Scent) Impreciso</strong> com alcance de <strong>9 metros</strong>, permitindo detectar a localização aproximada de criaturas invisíveis ou ocultas pelo odor. Você também ganha <strong>+1 de circunstância</strong> em testes de Percepção ao procurar ou rastrear ativamente criaturas usando o faro.</>}
      sing3={<>
        <p><strong>Sopro Congelante:</strong> Ao usar sua Arma de Sopro, o ar congelante acumula gelo nas extremidades dos alvos. Criaturas que <strong>falharem</strong> no teste de resistência sofrem uma penalidade de <strong>−1,5 metro (−5 pés)</strong> em todos os seus deslocamentos por <strong>1 rodada</strong>. Criaturas que <strong>falharem criticamente</strong> ficam <strong>Immobilized</strong> até o final de seu próximo turno (podendo escapar com uma ação <strong>Escape</strong>).</p>
        <p><strong>Quebrar o Gelo</strong> (1 Ação) [Drakan, Frio] — <em>Frequência:</em> Uma vez por dia. <em>Requisito:</em> O alvo possui o deslocamento reduzido pelo Sopro Congelante ou está <strong>Immobilized</strong>. Você golpeia com brutalidade para estilhaçar o gelo que prende seu inimigo, amplificando o trauma pelo impacto. Realize um Strike: em um <strong>acerto</strong>, o ataque causa o dano normal da arma acrescido de <strong>1d6 de dano de Frio</strong> (+1d6 a cada 4 níveis acima do 1º).</p>
      </>}
    />

    <HerancaCard
      identificador="Latão"
      titulo="O Tectônico"
      descricao="Habita cavernas profundas. Corpo coberto por placas grossas que lembram pedra polida. Pesado e brutal, não voa bem, domina o combate terrestre com vibração e força bruta."
      elemento="Sônico · Fortitude"
      sing1={<>Treinado em <strong>Atletismo (Athletics)</strong>.</>}
      sing2={<>Pulso Sísmico (1 Ação) [Drakan, Arcano] — <em>Frequência:</em> Uma vez a cada 10 minutos. Você pressiona as mãos contra o solo e emite uma onda de vibração sutil. Por <strong>1 rodada</strong>, você ganha <strong>Sentido Sísmico (Impreciso)</strong> com alcance de <strong>18 metros</strong>, detectando qualquer criatura em contato com o solo, mesmo através de paredes.</>}
      sing3={<>
        <p><strong>Onda de Choque:</strong> Ao usar sua Arma de Sopro, ela emite uma concussão sônica devastadora que <strong>ignora a Dureza</strong> de objetos. Criaturas que <strong>falharem</strong> no teste de resistência são <strong>empurradas 1,5 metro (5 pés)</strong> na direção oposta a você. Criaturas que <strong>falharem criticamente</strong> são empurradas <strong>3 metros (10 pés)</strong> e ficam <strong>Prone</strong>.</p>
        <p><strong>Punho Tectônico</strong> (1 Ação) [Drakan, Sônico] — <em>Frequência:</em> Uma vez a cada 1 hora. Você carrega seu punho com vibrações sísmicas e desfere um golpe devastador. Realize um Strike Desarmado especial que causa <strong>1d6 de dano de Concussão + 1d6 de dano Sônico</strong> (+1d6 de ambos os tipos a cada 2 níveis acima do 1º). Em um <strong>acerto</strong>, o alvo é empurrado <strong>1,5 metro (5 pés)</strong>; em um <strong>acerto crítico</strong>, é empurrado <strong>3 metros (10 pés)</strong>. Este ataque beneficia-se de Handwraps of Mighty Blows e de todos os bônus aplicáveis a ataques desarmados.</p>
      </>}
    />
    </div>

    <h3>Herança Primordial</h3>
    <p>Os Drakans Primordiais são anomalias biológicas, concebidos a partir da energia corruptora dos Dragões Anciões (Elder Dragons). Seu poder transcende a manipulação elemental; ele distorce a realidade e a própria essência da magia e da vida. Cada Primordial é um condutor de uma força cataclísmica singular, manifestando habilidades que causam mutação, controle mental, cura negativa ou alteração permanente do terreno, representando uma ameaça que desafia a ordem biológica de Tyria.</p>

    <div className="heranca-grid">
    <HerancaCard
      identificador="Primordial"
      titulo="Zhaitan"
      descricao="Senhor de Orr. Representa a morte inevitável e a estagnação. Seus servos não são apenas mortos, são distorções da vida."
      elemento="Vazio · Fortitude"
      sing1={<>Treinado em <strong>Religião (Religion)</strong>.</>}
      sing2={<>
        <p>Morto-Vivo Supremo — Você ganha o traço <strong>Void Healing</strong>: efeitos de Energia Positiva (Vitalidade) que normalmente curariam você passam a causar dano; efeitos de Energia Negativa (Vazio) que normalmente causariam dano passam a curar você.</p>
        <p>Escamas Profanas — Sua Resistência a Vazio (concedida por Escamas Protetoras) aplica-se também ao dano de <strong>Energia Positiva (Vitalidade)</strong>, tornando-o resistente à principal vulnerabilidade dos mortos-vivos.</p>
      </>}
      sing3={<>
        <p><strong>Colheita Sinistra</strong> (Reação) [Drakan, Vazio] — <em>Frequência:</em> Uma vez a cada 10 minutos. <em>Gatilho:</em> Um inimigo é reduzido a 0 pontos de vida dentro de <strong>18 metros</strong> de você. Você drena a essência vital residual do inimigo no momento de sua morte, recuperando <strong>(1 + seu nível) Pontos de Vida</strong> e ganhando <strong>(1 + seu nível) Pontos de Vida Temporários</strong> que duram <strong>1 minuto</strong>.</p>
        <p><strong>Marionete Macabra</strong> (1 Ação) [Drakan, Vazio, Necromancia, Flourish] — <em>Alvo:</em> Um cadáver de tamanho Médio ou menor dentro de <strong>9 metros</strong>. Você anima brevemente um cadáver próximo pelo impulso necromântico de Zhaitan. O corpo se move até <strong>4,5 metros</strong> e realiza um <strong>Strike</strong> contra uma criatura adjacente, usando sua CD de Classe. Esta ação aplica e é afetada pela <strong>penalidade de ataque múltiplo (MAP)</strong> do seu turno. O corpo cai inanimado imediatamente após o ataque. <em>Dano:</em> 1d6 de Concussão para cadáveres Médios, ou 1d8 para cadáveres Grandes (+1 dado de dano a cada 3 níveis acima do 1º). Uma criatura pode gastar uma ação <strong>Interact</strong> para desmembrar um cadáver e torná-lo inutilizável por esta habilidade.</p>
      </>}
    />

    <HerancaCard
      identificador="Primordial"
      titulo="Mordremoth"
      descricao="Dragão da mente e das plantas. Acredita que a individualidade é ineficiente; todos devem servir à colmeia."
      elemento="Veneno · Fortitude"
      sing1={<>Treinado em <strong>Natureza (Nature)</strong>.</>}
      sing2={<>Consciência de Colmeia — Sua mente está sincronizada ao fluxo vital ao seu redor, percebendo o ambiente de forma instintiva e difusa. Você não pode ser <strong>Flanked</strong> por criaturas que sejam 2 ou mais níveis abaixo do seu.</>}
      sing3={<>
        <p><strong>Raízes do Pesadelo:</strong> Ao usar sua Arma de Sopro, a área afetada é encoberta por raízes e vinhas espinhosas por <strong>1 minuto</strong>, tornando-se <strong>Hazardous Terrain</strong>. Qualquer criatura (aliada ou inimiga) que se mova pela área ou termine seu turno nela sofre <strong>1 de dano Perfurante</strong> (+1 a cada 2 níveis acima do 1º). Você pode gastar <strong>1 Ação</strong> para dissipar o efeito prematuramente.</p>
        <p><strong>Estrangular</strong> (2 Ações) [Drakan, Vegetal] — <em>Requisito:</em> Você possui uma área de Raízes do Pesadelo ativa. Você ordena as vinhas a brotarem e envolverem os inimigos. Todas as criaturas dentro da área de Raízes do Pesadelo devem fazer um teste de <strong>Reflexos Básico</strong> contra sua CD de Classe, sofrendo <strong>3d4 de dano de Concussão</strong> (+3d4 a cada 4 níveis acima do 1º). Em uma <strong>falha</strong>, o alvo também tem seu deslocamento reduzido em <strong>1,5 metro (5 pés)</strong> por 1 rodada. Em uma <strong>falha crítica</strong>, o alvo fica <strong>Grabbed</strong> pelas vinhas até conseguir se libertar com uma ação <strong>Escape</strong>.</p>
      </>}
    />

    <HerancaCard
      identificador="Primordial"
      titulo="Primordus"
      descricao="O primeiro dragão. Habita as profundezas da terra. Odeia a vida biológica e busca purificar o mundo transformando tudo em pedra e magma."
      elemento="Fogo · Reflexo"
      img="https://i.imgur.com/AttQm1D.png"
      imgPopout="https://d1vzi28wh99zvq.cloudfront.net/images/15661/408368.jpg"
      sing1={<>Treinado em <strong>Atletismo (Athletics)</strong>.</>}
      sing2={<>Escavador de Magma (1 Ação) [Drakan, Fogo] — <em>Frequência:</em> Uma vez por dia. Você superaquece suas garras e corpo até temperaturas extremas. Por <strong>10 minutos</strong>, você ganha <strong>Velocidade de Escavar (Burrow)</strong> de <strong>3 metros</strong>, capaz de atravessar <strong>Rocha Sólida</strong>. Ao passar, você deixa um túnel de pedra derretida.</>}
      sing3={<>
        <p><strong>Terra Queimada:</strong> Ao usar sua Arma de Sopro, o magma residual transforma a área afetada em <strong>Hazardous Terrain</strong> por <strong>1 minuto</strong>. Qualquer inimigo que se mova pela área ou termine seu turno nela sofre <strong>1 de dano de Fogo</strong> (+1 a cada 2 níveis acima do 1º).</p>
        <p><strong>Erupção</strong> (2 Ações) [Drakan, Fogo] — <em>Frequência:</em> Uma vez por dia. <em>Requisito:</em> Você possui uma área de Terra Queimada ativa. Você detona a energia do magma represado no solo, provocando uma erupção localizada. Todas as criaturas dentro da área de Terra Queimada devem fazer um teste de <strong>Reflexos Básico</strong> contra sua CD de Classe, sofrendo o mesmo dano que sua Arma de Sopro causaria. A Terra Queimada é então <strong>consumida</strong> pela erupção.</p>
      </>}
      talentos={{
        1: <>
          <TalentoCard
            titulo="Aspecto Vulcânico"
            tags="Drakan · Primordus · Fogo"
            descricao="Há um estado entre carne e magma que você aprendeu a alcançar. Breve, instável e extremamente quente."
            img="https://i.imgur.com/FOWDm9u.png"
            efeito={<>
              <p>Você ganha a seguinte habilidade:</p>
              <p>(1 Ação) <em>Frequência:</em> Uma vez por dia. Você assume sua forma vulcânica até o final do seu próximo turno. Durante este período:</p>
              <ul>
                <li>O primeiro ataque desarmado que acertar causa <strong>+1 dado de dano de Fogo</strong> adicional.</li>
                <li>Sua resistência a Fogo é tratada como <strong>imunidade</strong> — qualquer quantidade de dano de Fogo é ignorada.</li>
                <li>Você pode se mover sobre terreno de lava como se fosse terreno normal e enxerga através dela como se fosse translúcida.</li>
                <li>Se você sofrer dano de Frio ou dano com o traço Água durante este período, a forma é finalizada imediatamente e você fica <strong>Slowed 1</strong> até o final do seu próximo turno.</li>
              </ul>
              <p>Utilizar <strong>Inalar Elemento</strong> recupera o uso desta habilidade.</p>
            </>}
          />
          <TalentoCard
            titulo="Fissura"
            tags="Drakan · Primordus · Fogo"
            descricao="Uma rachadura no granito revela o que estava represado. Um golpe forte o suficiente faz o mesmo com você."
            img="https://i.imgur.com/BpESxdP.png"
            efeito={<>
              <p>Você ganha a seguinte reação:</p>
              <p>(Reação) <em>Frequência:</em> Uma vez por dia. <em>Gatilho:</em> Você sofre um acerto crítico de um ataque corpo a corpo. Você libera uma erupção de calor contido. Todas as criaturas em uma emanação de <strong>1,5 metro (5 pés)</strong> ao seu redor devem fazer um teste de <strong>Reflexos Básico</strong> contra sua CD de Classe, sofrendo <strong>1d6 de dano de Fogo</strong> (+1d6 a cada 2 níveis acima do 1°).</p>
              <p>Usar <strong>Inalar Elemento</strong> também restaura o uso desta habilidade.</p>
            </>}
          />
        </>,
        5: <>
          <TalentoCard
            titulo="Escória Coagulada"
            tags="Drakan · Primordus · Fogo"
            descricao="O magma que você deixa para trás não some. Ele esfria lentamente, criando uma crosta que agarra e impede quem tenta cruzá-la."
            img="https://i.imgur.com/QjyiwKk.png"
            efeito={<>

              <p>Sua Terra Queimada passa a ser tratada como <strong>Difficult Terrain</strong>, além de <strong>Hazardous Terrain</strong>.</p>
              <p>Além disso, criaturas que falharem no teste de resistência de Erupção têm sua movimentação reduzida em <strong>1,5 metro (5 pés)</strong> até o final do seu próximo turno. Em uma <strong>falha crítica</strong>, essa redução aumenta para <strong>4,5 metros (15 pés)</strong>.</p>
            </>}
          />
          <TalentoCard
            titulo="Núcleo Turbulento"
            tags="Drakan · Primordus · Fogo"
            descricao="A forma vulcânica que você alcança é mais instável e mais violenta do que parecia à primeira vista. O núcleo não escolhe onde queima."
            img="https://i.imgur.com/qiB3JdK.png"
            efeito={<>
              <p><em>Pré-requisito: Aspecto Vulcânico.</em></p>
              <p>Enquanto Aspecto Vulcânico estiver ativo, os seguintes aprimoramentos se aplicam:</p>
              <ul>
                <li>O dado de dano de Fogo adicional concedido pelo Aspecto Vulcânico se estende a <strong>todos os ataques</strong> pelo restante da forma, não apenas ao primeiro. Isso inclui ataques com armas que o Drakan estiver empunhando.</li>
                <li>Se você possuir o talento <strong>Fissura</strong>, pode ativá-la ao sofrer dano de Frio ou dano com o traço Água enquanto estiver na forma vulcânica. Usar Fissura desta maneira <strong>não consome</strong> seu uso padrão diário dela.</li>
              </ul>
            </>}
          />
          <TalentoCard
            titulo="Memória da Terra"
            tags="Drakan · Primordus · Exploração"
            descricao="Primordus existe há tempo suficiente para sentir cada fissura na crosta do mundo. Parte disso chegou até você."
            img="https://i.imgur.com/LrbEdDc.png"
            efeito={<>

              <p>Este talento possui dois usos distintos, cada um com frequência de <strong>uma vez por dia</strong>:</p>
              <p><strong>Sentido Sísmico</strong> (2 Ações) — Você pressiona as mãos contra o solo e sintoniza sua percepção com as vibrações da terra. Por <strong>1 hora</strong>, você ganha <strong>Tremorsense Impreciso</strong> de <strong>9 metros (30 pés)</strong>. Este sentido detecta apenas criaturas em contato com o mesmo solo que você e somente se estiverem em movimento.</p>
              <p><strong>Leitura do Solo</strong> (Atividade de 10 minutos) — Você mantém contato prolongado com o solo natural e absorve o histórico de vibrações acumulado na terra ao redor. Você percebe a passagem de criaturas e eventos ocorridos na área nas <strong>últimas 24 horas</strong>, detectando presença, direção aproximada e peso relativo das criaturas que passaram. Este sentido é impreciso: revela que algo passou e de onde veio, mas não identidade, número exato ou intenção. O Mestre determina o nível de detalhe disponível conforme o ambiente.</p>
            </>}
          />
        </>,
        9: <>
          <TalentoCard
            titulo="Nascido da Erupção"
            img="https://i.imgur.com/Qo6NM2v.jpeg"
            tags="Drakan · Primordus · Fogo"
            prerequisito="Erupção"
            descricao="A primeira onda de calor encobre sua passagem. Quando a fumaça se abre, você já está no meio do terreno que fez romper."
            efeito={<>
              <p>A frequência de <strong>Erupção</strong> passa a ser <strong>uma vez por hora</strong>.</p>
              <p><strong>Uma vez entre suas preparações diárias</strong>, ao usar <strong>Erupção</strong>, você pode gastar <strong>1 ação adicional</strong>, para um total de <strong>3 ações</strong>. Para isso, deve haver um espaço <strong>visível e desocupado</strong> na área de <strong>Terra Queimada</strong> que será detonada, a até <strong>18 metros (60 pés)</strong> de você. Esse uso ganha o traço <strong>Teleportation</strong>.</p>
              <p>Resolva o dano da <strong>Erupção</strong> para as demais criaturas na área e então teletransporte-se para um dos espaços elegíveis da área detonada. Ao chegar, você pode fazer um <em>Strike</em> corpo a corpo contra uma criatura ao seu alcance que tenha sofrido dano dessa Erupção. O resultado do salvamento dela determina o benefício:</p>
              <ul>
                <li><strong>Sucesso:</strong> Faça o <em>Strike</em> normalmente.</li>
                <li><strong>Falha:</strong> Você recebe <strong>+1 de circunstância na jogada de ataque</strong>. Em um acerto, o golpe causa <strong>2 de dano adicional de Fogo</strong>.</li>
                <li><strong>Falha crítica:</strong> Você recebe <strong>+2 de circunstância na jogada de ataque</strong>. Em um acerto, o golpe causa <strong>4 de dano adicional de Fogo</strong>.</li>
              </ul>
            </>}
          />
          <TalentoCard
            titulo="Dique de Obsidiana"
            img="https://i.imgur.com/DYGE2IR.jpeg"
            tags="Drakan · Primordus · Fogo"
            prerequisito="Terra Queimada"
            descricao="O magma sobe pela borda da Terra Queimada e endurece em blocos de vidro negro."
            efeito={<>
              <p>Depois de resolver o dano de uma <strong>Arma de Sopro</strong> que crie <strong>Terra Queimada</strong>, você pode erguer um bloco de obsidiana em cada um de até <strong>dois espaços desocupados de 1,5 metro (5 pés)</strong>. Cada espaço fica <strong>fora da Terra Queimada</strong> e deve compartilhar um lado com ela. Se escolher dois espaços, eles também devem compartilhar um lado entre si.</p>
              <p>Cada bloco se eleva <strong>1 metro acima do chão</strong> e oferece <strong>cobertura</strong> conforme a posição das criaturas. Cada um é um objeto imóvel com <strong>Dureza igual ao seu nível</strong> e <strong>PV iguais ao dobro do seu nível</strong>. Cada bloco dura <strong>10 minutos a partir da criação</strong> ou até chegar a <strong>0 PV</strong>.</p>
            </>}
          />
        </>
      }}
    />

    <HerancaCard
      identificador="Primordial"
      titulo="Jormag"
      descricao="Dragão dos segredos e da tentação. Não congela apenas corpos, mas mentes. Seus servos não são escravos, mas fanáticos convertidos por promessas de poder."
      elemento="Mental · Vontade"
      sing1={<>Treinado em <strong>Diplomacia (Diplomacy)</strong>.</>}
      sing2={<>Sussurros no Vento — Você aprende o truque mágico <strong>Message</strong> como magia arcana inata, podendo lançá-lo à vontade. Você pode enviar mensagens sussurradas a alvos distantes com precisão sobrenatural.</>}
      sing3={<>
        <p><strong>Foco Psíquico:</strong> Ao usar sua Arma de Sopro, você pode optar por concentrar toda a energia em um <strong>único alvo</strong> dentro de <strong>9 metros</strong>, em vez de afetar uma área. Ao fazê-lo, o tipo de dado de dano do Sopro aumenta para <strong>d10</strong>.</p>
        <p><strong>Palavras do Pavor</strong> (1 Ação) [Drakan, Auditório, Mental, Medo] — <em>Frequência:</em> Uma vez por uso de Sopro do Dragão. <em>Requisito:</em> Você usou sua Arma de Sopro neste turno ou no turno anterior (esta janela expira ao final do seu próximo turno). Você profere palavras carregadas da vontade gélida de Jormag, penetrando diretamente na mente de um inimigo que possa ouvi-lo. O alvo deve fazer um teste de <strong>Will Básico</strong> contra sua CD de Classe, sofrendo <strong>1d10 de dano Mental</strong>. Além do dano padrão do teste: em uma <strong>falha</strong>, o alvo fica <strong>Frightened 1</strong>; em uma <strong>falha crítica</strong>, fica <strong>Frightened 2</strong>.</p>
      </>}
    />

    <HerancaCard
      identificador="Primordial"
      titulo="Kralkatorrik"
      descricao="Sua energia distorce o espaço e a matéria. Sua presença cria tempestades de raios roxos e cristaliza a terra e seres vivos em uma tentativa de ordem cósmica."
      elemento="Elétrico · Reflexo"
      sing1={<>Treinado em <strong>Ocultismo (Occultism)</strong>.</>}
      sing2={<>Pele de Cristal — Suas escamas possuem propriedades cristalinas que refletem e dispersam projéteis. Você ganha <strong>+1 de circunstância</strong> à sua CA contra ataques à distância não mágicos.</>}
      sing3={<>
        <p><strong>Marca do Dragão:</strong> Ao usar sua Arma de Sopro, você impregna os alvos com resíduos de cristal que restringem seus movimentos. Criaturas que <strong>falharem</strong> no teste de resistência ficam <strong>Clumsy 1</strong>; criaturas que <strong>falharem criticamente</strong> ficam <strong>Clumsy 2</strong>. O alvo pode gastar <strong>1 Ação</strong> [Manipulação] para remover a condição <strong>Clumsy 1</strong>; remover <strong>Clumsy 2</strong> exige <strong>2 Ações</strong> [Manipulação], que podem ser divididas em turnos diferentes.</p>
        <p><strong>Ressonância</strong> (1 Ação) [Drakan, Elétrico] — <em>Alcance:</em> 9 metros. Você emite uma frequência que detona os cristais impregnados nos inimigos dentro do alcance. Alvos com <strong>Clumsy 1</strong> sofrem <strong>1d6 de dano Cortante + 1d6 de dano Elétrico</strong> (+1d6 de cada a cada 4 níveis acima do 1º). Alvos com <strong>Clumsy 2</strong> sofrem <strong>1d10 de dano Cortante + 1d10 de dano Elétrico</strong> (+1d10 de cada a cada 3 níveis acima do 1º). Detonar os cristais <strong>remove</strong> a condição <strong>Clumsy</strong> aplicada pela Marca do Dragão.</p>
      </>}
    />

    <HerancaCard
      identificador="Primordial"
      titulo="Soo-Won"
      descricao="A dragoa da água e da magia pura. Fluída, protetora e a origem de toda a vida em Tyria, mas capaz de fúria maremotriz."
      elemento="Água/Concussão · Reflexo"
      sing1={<>Treinado em <strong>Arcanismo (Arcana)</strong>.</>}
      sing2={<>Corrente de Cura — Você ganha <strong>+1</strong> de bônus de status em todos os Pontos de Vida que você restaura a outras criaturas (não a si mesmo). Este bônus aumenta para <strong>+2</strong> no 5º nível, <strong>+3</strong> no 10º, <strong>+4</strong> no 15º e <strong>+5</strong> no 20º nível.</>}
      sing3={<>
        <p><strong>Sopro da Vida:</strong> Sua Arma de Sopro sempre possui o traço <strong>Água</strong>, independentemente do seu dano elemental. Ao usar o Sopro, para cada criatura dentro da área você deve declarar se ela é um <strong>alvo hostil</strong> ou um <strong>alvo amistoso</strong>: alvos hostis sofrem o dano normalmente; alvos amistosos são <strong>curados</strong> pela mesma quantidade de Pontos de Vida que o dano causaria, sem nenhum teste de resistência.</p>
        <p><strong>Chuva Purificadora</strong> (2 Ações) [Drakan, Água, Concentração] — <em>Frequência:</em> Uma vez por dia. Você invoca uma chuva sagrada em uma <strong>emanação de 9 metros</strong> ao seu redor, que dura até <strong>1 minuto</strong>. Você pode gastar <strong>1 Ação</strong> no início de cada turno para sustentar o efeito (Sustain). Enquanto ativa: aliados dentro da área curam <strong>1 + metade do seu nível (mínimo 1) Pontos de Vida</strong> a cada Sustain; inimigos dentro da área ganham <strong>Fraqueza ao dano com o traço Água</strong> em quantidade igual ao valor de cura enquanto permanecerem na chuva.</p>
      </>}
    />

    <HerancaCard
      identificador="Primordial"
      titulo="Aurene"
      descricao="Neta de Kralkatorrik e herdeira do equilíbrio. Representa a luz, a esperança e a união de todas as magias."
      elemento="Vitalidade · Vontade"
      img="https://i.imgur.com/feIwZvN.png"
      imgPopout="https://i.imgur.com/k5cpSjr.png"
      sing1={<>Treinado em <strong>Diplomacia (Diplomacy)</strong>.</>}
      sing2={<>Luz Purificadora (1 Ação) [Drakan, Luz] — <em>Frequência:</em> Uma vez a cada 1 hora. Você irradia um pulso de luz restauradora de Aurene. Escolha você mesmo ou um aliado dentro de <strong>9 metros</strong>: reduza em <strong>1</strong> o valor de uma das seguintes condições no alvo: <strong>Frightened</strong>, <strong>Sickened</strong>, <strong>Clumsy</strong>, <strong>Enfeebled</strong> ou <strong>Stupefied</strong>. Se a condição alvo tiver duração superior a <strong>1 dia</strong>, você deve realizar um teste de <strong>Counteract</strong>. Em um sucesso, a condição é reduzida normalmente; em uma falha, a condição não é reduzida e Luz Purificadora fica indisponível até suas próximas preparações diárias.</>}
      sing3={<>
        <p><strong>Luz da Alvorada:</strong> Ao usar sua Arma de Sopro, você pode optar por converter sua energia em luz prismática. Ao fazê-lo, o Sopro causa dano de Vitalidade normalmente, mas criaturas <strong>vivas</strong> na área recebem <strong>Pontos de Vida Temporários</strong> iguais ao dano que teriam sofrido em vez de sofrerem dano (esses PVTs duram <strong>1 minuto</strong>).</p>
        <p><strong>Ascensão</strong> (1 Ação) [Drakan, Luz] — <em>Frequência:</em> Uma vez por dia. <em>Requisito:</em> Você usou sua Arma de Sopro neste turno ou no turno anterior. Você libera um flash de luz prismática em uma <strong>emanação de 4,5 metros (15 pés)</strong>. <strong>Inimigos</strong> na área devem fazer um teste de <strong>Fortitude</strong> contra sua CD de Classe: em uma <strong>falha</strong>, ficam <strong>Dazzled</strong> por <strong>1 rodada</strong>; em uma <strong>falha crítica</strong>, ficam <strong>Blinded</strong> por <strong>1 rodada</strong> e, em seguida, <strong>Dazzled</strong> por <strong>1 rodada</strong>. <strong>Aliados</strong> na área (e você mesmo) recebem <strong>1d6 Pontos de Vida Temporários</strong> (+1d6 a cada 2 níveis acima do 1º), que duram <strong>1 minuto</strong>.</p>
      </>}
      talentos={{
        1: <>
          <TalentoCard
            titulo="Resquício de um Milagre"
            tags="Drakan · Aurene · Luz"
            descricao="Aurene foi a prova de que um Dragão Ancião podia escolher diferente. Você carrega um eco disso: a capacidade de encontrar quem está se perdendo e, por um instante, puxá-lo de volta."
            img="https://i.imgur.com/S28Ybus.png"
            efeito={<>
              <p>Você ganha a seguinte habilidade:</p>
              <p>(1 Ação) <em>Frequência:</em> Uma vez por dia. Você percebe instintivamente qual é a criatura neutra ou aliada com menos Pontos de Vida em uma emanação de <strong>9 metros</strong> ao seu redor. Esta identificação é automática e não exige teste. Você mesmo não pode ser o alvo desta identificação.</p>
              <p>Após usar esta habilidade, você pode optar por gastar <strong>2 Ações adicionais</strong> e o uso da sua <strong>Arma de Sopro</strong> para canalizar sua energia dracônica diretamente na criatura identificada. Ao fazê-lo, ela recupera Pontos de Vida iguais ao <strong>dano máximo possível</strong> que sua Arma de Sopro causaria — trate todos os dados como resultado máximo, sem rolar.</p>
            </>}
          />
          <TalentoCard
            titulo="Ressonância de Esperança"
            tags="Drakan · Aurene · Luz"
            descricao="A energia que você transmite não desaparece quando a cura termina. Parte dela fica, como uma camada invisível entre a criatura e o que quer que venha depois."
            img="https://i.imgur.com/xANlHTw.png"
            efeito={<p>Uma vez por turno, ao curar uma ou mais criaturas por qualquer meio, você pode escolher uma delas para reverberar a energia positiva. Por <strong>1 rodada</strong>, essa criatura ganha <strong>resistência 1 a todos os tipos de dano</strong>. Essa resistência aumenta em <strong>+1</strong> para cada 5 níveis que você possui.</p>}
          />
        </>,
        5: <>
          <TalentoCard
            titulo="Sacrifício Protetor"
            tags="Drakan · Aurene · Luz"
            descricao="A luz de Aurene não se limita a curar o que já foi ferido. Quando necessário, ela se interpõe, recebendo o golpe que era destinado a outro."
            img="https://i.imgur.com/3lUZHG0.png"
            efeito={<>
              <p>Você ganha a seguinte reação:</p>
              <p>(Reação) <em>Gatilho:</em> Um aliado a até <strong>9 metros</strong> de você seria atingido por um ataque ou precisaria fazer um teste de Reflexos. Você projeta um véu de luz prismática sobre o aliado. Ele recebe <strong>+2 de circunstância na CA</strong> contra aquele ataque ou <strong>+2 de circunstância no teste de Reflexos</strong>, e ganha <strong>Pontos de Vida Temporários</strong> iguais ao seu nível, que duram <strong>1 minuto</strong> ou até você usar esta reação novamente.</p>
              <p>Até o início do seu próximo turno, você fica <strong>Off-Guard</strong>, pois desviou sua própria bênção para o aliado. Após usar esta reação, você deve gastar <strong>1 Ação</strong> em um turno subsequente para reativá-la antes de poder usá-la novamente.</p>
            </>}
          />
          <TalentoCard
            titulo="Salvação"
            tags="Drakan · Aurene · Luz"
            descricao="Há um instante entre a queda e a morte em que tudo ainda pode ser revertido. Você aprendeu a alcançar esse instante e a pagar o preço por ele."
            img="https://i.imgur.com/Vn3GWAj.png"
            efeito={<>
              <p>Você ganha a seguinte reação:</p>
              <p>(Reação) <em>Frequência:</em> Uma vez por dia. <em>Gatilho:</em> Um aliado a até <strong>18 metros (60 pés)</strong> de você cai a <strong>0 Pontos de Vida</strong>. Você se desloca instantaneamente para um espaço desocupado adjacente ao aliado, surgindo em um lampejo de luz prismática. O aliado recupera <strong>3d6 Pontos de Vida</strong> (+1d6 a cada 2 níveis acima do 5°) e não ganha a condição <strong>Wounded</strong> por ter caído.</p>
              <p>Você assume o peso dessa quase-morte em seu lugar: você ganha a condição <strong>Wounded 1</strong>, ou aumenta o valor da sua condição Wounded em <strong>1</strong> se já a possuir.</p>
            </>}
          />
          <TalentoCard
            titulo="Graça Vagante"
            tags="Drakan · Aurene · Exploração"
            descricao="A bondade de Aurene não fica presa a um corpo. Parte dela se solta e vagueia pelo mundo, atraída por aquilo que pulsa mais forte nos corações ao redor, levando de volta a quem a enviou aquilo que encontrou."
            img="https://i.imgur.com/x0QyOfP.png"
            efeito={<>

              <p>Você ganha os serviços de uma <strong>Luzéola-errante</strong>, uma pequena criatura espiritual de luz, etérea e angelical, invisível para todos exceto você. Uma vez por dia, você pode invocá-la por meio de um procedimento de <strong>10 minutos</strong>.</p>
              <p>A Luzéola-errante é atraída por sentimentos intensos. Ao invocá-la, escolha um dos seguintes sentimentos para que ela busque:</p>
              <ul>
                <li><strong>Positivos:</strong> Alegria, Afeto, Esperança.</li>
                <li><strong>Negativos:</strong> Medo, Raiva, Sofrimento.</li>
              </ul>
              <p>Pela próxima <strong>hora</strong>, a Luzéola-errante vagueia por uma área de até <strong>1 milha</strong> de diâmetro ao redor do ponto de invocação, procurando pela manifestação mais intensa do sentimento escolhido. Caso encontre, ela busca compreender sua origem e retorna a você trazendo o que descobriu sobre a causa daquele sentimento. O Mestre pode exigir um teste apropriado para determinar o sucesso e o nível de detalhe da busca, e pode ajustar a área conforme a densidade do ambiente.</p>
            </>}
          />
        </>
      }}
    />
    </div>
  </>;
}

function Quaggan() {
  return <>
    <Stats tamanho="0,60–1,00m (Pequeno)" idade="100–150 anos" pv="6" habilidades="Carisma, Constituição + 1 livre. Penalidade em Força" idiomas="1 + modificador de Inteligência (mín. 1)" deslocamento="7,5m (25 pés)" />

    <h2>🎲 Habilidades</h2>
    <h3>Encanto Desarmante [Quaggan, Emotion, Mental]</h3>
    <ul>
      <li>+1 circunstancial em Diplomacia (Make a Request e Make an Impression).</li>
      <li>Falha Crítica em Request/Make Impression = apenas Falha. Criaturas ficam confusas em vez de hostis.</li>
    </ul>
    <h3>A Ruptura [Quaggan, Metamorfose, Primal]</h3>
    <p>Reação. Gatilho: sofre dano com PV abaixo de 50% (req: não Fatigado). Entra em metamorfose violenta:</p>
    <ul>
      <li><strong>Fúria Espiritual:</strong> Usa Carisma no lugar de Força para ataques corpo a corpo, dano e Atletismo.</li>
      <li><strong>Mandíbula do Abismo:</strong> Ataque desarmado de Mordida (1d10 Perfurante, traços Grapple e Desarmado). Progride automaticamente: +1 Striking nível 2, +2 nível 10, +3 nível 16.</li>
      <li><strong>Vigor da Fúria:</strong> PV Temporários = 2× nível + Carisma.</li>
      <li><strong>Instinto Assassino:</strong> Não pode usar ações de Concentração ou Destreza/Carisma (exceto para atacar). Deve se mover em direção ao inimigo mais próximo e atacar. Sem inimigos: ataca criatura mais próxima (incluindo aliados).</li>
      <li><strong>Encerrar:</strong> Ao fim de cada turno, teste de Vontade (CD Padrão do nível; CD Muito Fácil sem inimigos visíveis). Sucesso Crítico: encerra; Sucesso: encerra mas Stunned 2; Falha: continua. Causa dano à Sanidade.</li>
    </ul>

    <h2>🧬 Heranças</h2>
    <ul>
      <li><strong>Tocado pelas Fadas:</strong> <em>Aura da Inocência</em> (Reação): ao ser atacado corpo a corpo, alvo faz Vontade (CD Classe/Magia); Falha Crítica = ataque é perdido. <em>Moon Blessing</em> (2 ações, 2x/dia): concede Ponto Heroico temporário a aliado adjacente (some em 1 minuto).</li>
      <li><strong>Verdejante:</strong> <em>Sementes da Vida:</em> 4 sementes/dia; ao ser consumidas: cura 1d4 PV + Resistência a Veneno 2 por 1 hora (escala +1d4/+1 nos níveis 5, 10, 15, 20). <em>Fotossíntese Explosiva</em> (2 ações, 1x/dia, req. vegetação/sol): cura 2d8 em si mesmo ou metade em emanação de 15 pés (+1d8/2 níveis); área curada fica Terreno Difícil por 1 minuto para não-curados.</li>
      <li><strong>Habitante das Profundezas:</strong> Swim Speed 7,5m; respira ar e água. <em>Vórtex Aquático</em> (2 ações, 1x/10min): Linha de 15 pés, 1d6 Concussão (Reflexo Básico); falha = Prone; +1d6/2 níveis. Submerso ou adjacente a água: linha 30 pés e dado d8.</li>
      <li><strong>Tecelão do Céu:</strong> <em>Salto da Águia</em> (1–3 ações, 1x/10min): Fly Speed = velocidade em terra; cai ao fim do turno se não em solo sólido. <em>Queda Suave</em> (Reação): trata queda como 100 pés menor; se reduzir a 0, aterrissa de pé sem dano.</li>
      <li><strong>Portador da Praga:</strong> PV de Ancestralidade sobe para 8. Resistência a Veneno = metade do nível. <em>Espinhos Vingativos</em> (Reação): atacante desarmado/adjacente faz Fortitude; Falha = 1d6 Veneno (+1d6 nos níveis 5, 9, 13, 17). <em>Disparo de Bile</em> (1 ação): ataque à distância de 30 pés, 1d6 Veneno; requer ação Interact para recarregar.</li>
      <li><strong>Rocha Nativa:</strong> Resistência 1 tipo de dano físico (à escolha na criação). Deslocamento reduzido para 6m (20 pés). <em>Assimilação de Arma:</em> durante preparações diárias, absorve arma de metal/pedra no braço como ataque desarmado (não pode ser desarmado; arma ganha Concussive se Piercing/Slashing, ou dado maior se Bludgeoning).</li>
      <li><strong>Assombrado:</strong> Treinado em Intimidação (+1 circunstancial ao Demoralize). <em>Levitação Espectral:</em> ignora terreno difícil não-mágico e armadilhas de pressão. <em>Desvanecer</em> (Reação, 1x/10min): ao sofrer dano físico, ganha Resistência = nível a dano físico + Invisível até fim do próximo turno ou ação hostil.</li>
      <li><strong>Caminhante das Sombras:</strong> Darkvision. Treinado em Furtividade. Em luz fraca/escuridão: +1 circunstancial em Furtividade; penalidade de Sneak reduzida para 1,5m. <em>Passo Sombrio</em> (1 ação, 1x/10min): em luz fraca/escuridão, teleporta 30 pés para outra área de luz fraca/escuridão visível; fica Concealed até início do próximo turno.</li>
      <li><strong>Caçador da Terra:</strong> Mordida: 1d6 Perfurante, traço Grapple. <em>Armadilha de Areia:</em> criatura Grabbed/Restrained sofre 1d4 Contundente automático/turno (dado escala com Striking). <em>Fúria Aprimorada:</em> durante Ruptura, Mordida sobe para d12 e Armadilha sobe para d8. <em>Controle da Besta:</em> pode encerrar Ruptura voluntariamente ao fim do turno sem teste; Fatigado por apenas 1 hora.</li>
      <li><strong>Vulcânico:</strong> Resistência a Fogo = metade do nível; trata Calor Extremo como um grau menos severo. <em>Absorção Ígnea</em> (Reação): ao sofrer dano de Fogo, reduz em nível; desbloqueia Sopro de Chamas por 1 minuto. <em>Sopro de Chamas</em> (2 ações): Cone de 15 pés, 1d6 Fogo (+1d6/2 níveis). <em>Chama da Cauda:</em> conjura Light (inato primal, sempre na cauda); enquanto ativo, pode usar <em>Golpe de Cauda</em> (1 ação): 1d4 Contundente + 1d8 Fogo (Agile, Finesse; +1d8 nos níveis 5, 9, 13, 17).</li>
      <li><strong>Instável:</strong> Resistência Elétrica = metade do nível. Conjura Electric Arc (inato primal, à vontade). 1x/10min: pode gastar 3 ações para mirar 3 criaturas em vez de 2; recarrega ao sofrer dano elétrico. <em>Descarga de Pânico</em> (Reação): ao sofrer dano mental, Sucesso Crítico inimigo, ou ganhar Frightened/Fleeing: emanação de 10 pés causa 1d8 Elétrico (+1d8 nos níveis 5, 9, 13, 17).</li>
      <li><strong>Paranormal:</strong> Resistência Mental = metade do nível. <em>Rastreador de Emoções</em> (1 ação/dia, concentração 1 min): por 1 hora, sente localização de criaturas com emoções em 30 pés (mesmo através de paredes). <em>Empurrão Telecinético</em> (2 ações, 1x/10min, alvo Médio ou menor a 30 pés): Fortitude; Sucesso = empurra 5 pés; Falha = 10 pés; Falha Crítica = 20 pés. Colisão = 1d8 Concussão (+1d8/2 níveis).</li>
      <li><strong>Amorfo:</strong> Resistência a Ácido = metade do nível. Pode se mover pelo espaço de inimigos como terreno difícil (não pode terminar lá). Pode usar Squeeze para criaturas Tiny sem penalidade. Deslocamento −6m (20 pés). <em>Adaptação Mutagênica</em> (10 min): manifesta 1 de 8 mutações (Pseudópode Extra, Fluxo Rápido, Absorção de Impacto, Titã de Ácido, Carapaça Endurecida, Elasticidade, Aderência ou Massa Regenerativa).</li>
    </ul>

    <h2>📀 Talentos de Ancestralidade</h2>
    <h3>Nível 1</h3>
    <ul>
      <li><strong>Murmúrio Desorientador [Auditório, Mental]:</strong> Treinado em Enganação. +1 circunstancial em Create a Diversion. 1x/10min, 1 ação: Create a Diversion especial afetando todos inimigos em emanação de 10 pés.</li>
      <li><strong>Coração e Núcleo [Manipulação]:</strong> 1x/10min, 1 ação: toca aliado com Frightened ou Stupefied e transfere essas condições para si mesmo. Missão de Energia ao aliviar peso emocional de NPC.</li>
      <li><strong>Presença Cativante:</strong> Durante Downtime, pode realizar Make an Impression simultaneamente a outras atividades. Teste de Diplomacia contra CD Vontade de NPC; +1/+2 circunstancial se atividade bem-sucedida. Missão de Energia ao subir nível de amizade com NPC.</li>
      <li><strong>Possessão Protetora:</strong> 1 ação: aliado a 60 pés usa Reação para Stride devendo terminar mais próximo de você.</li>
      <li><strong>[ASSOMBRADO] Vulto das Brumas Melancólicas [Concentração]:</strong> 1x/10min, 1 ação: Stride e ganha Resistência a dano físico (exceto prata) = nível até início do próximo turno. Durante o efeito: move pelo espaço de criaturas e +2 circunstancial na CA contra Reações de movimento.</li>
    </ul>
    <h3>Nível 3</h3>
    <ul>
      <li><strong>Pranto Comovente [Auditório, Emoção]:</strong> Reação (1x/dia). Gatilho: aliado a 30 pés falha em Diplomacia. Aliado rerrola com Fortuna. Pode gastar 1 ação + 1 Ponto Heroico para recuperar imediatamente.</li>
      <li><strong>Ponto de Apoio [Visual, Fortuna]:</strong> Reação (1x/10min). Gatilho: aliado a 30 pés falha em Save de Medo/Emoção. Aliado rerrola e usa o segundo resultado; se tiver Sucesso, ganha PV Temporários = 2× nível por 1 minuto.</li>
      <li><strong>Andar e Saltitar [Mental, Movimento]:</strong> 1x/10min, 1 ação: Stride com +10 pés; durante o movimento fica Concealed. Se inimigo errar Reação contra você durante o movimento: fica Stupefied 1 por 1 rodada e sofre 1d6 mental (+1d6/2 níveis acima do 3°).</li>
      <li><strong>[ASSOMBRADO] Rastro da Névoa Melancólica [Concentração]:</strong> Pré-req: Vulto das Brumas. Ao usar Vulto: névoa torna área percorrida Concealed para você e aliados até início do próximo turno. Inimigos na névoa: −1 status em Vontade. 1x/dia: pode usar Vulto uma segunda vez no mesmo encontro sem respeitar a frequência.</li>
    </ul>
    <h3>Nível 5</h3>
    <ul>
      <li><strong>Vislumbre do Abismo [Metamorfose, Medo]:</strong> 1x/10min, 2 ações: Strike com Mandíbula do Abismo (sem precisar estar em Ruptura). Acerto = Frightened 1; Sucesso Crítico = Frightened 2. 1 ação Concentração: recupera o uso.</li>
      <li><strong>Rédeas da Besta [Auditório, Medo]:</strong> Testes de Vontade para encerrar Ruptura sempre têm 1 grau superior. Dano de Sanidade da Ruptura reduzido para Leve. Pode entrar em Ruptura como Ação Livre ao início do turno em combate. Pode usar Demoralize durante a Ruptura.</li>
      <li><strong>Rugido Ecoante [Auditório, Medo]:</strong> Pré-req: Murmúrio Desorientador. 1x/dia. Área do Create a Diversion +5 pés. Aprende Bullhorn como inato primal. Durante Ruptura: 1 ação/dia, Uivo Abissal (emanação 15 pés, Vontade): Sucesso = Frightened 1; Falha = Frightened 2; Falha Crítica = Frightened 3 + Fleeing 1 rodada.</li>
      <li><strong>Florescer da Inocência [Auditório, Medo]:</strong> Reação. Gatilho: criatura não-Mindless te ataca corpo a corpo (sem escudo). +2 status na CA contra o ataque gatilho.</li>
      <li><strong>Casco Turbulento [Metamorfose]:</strong> Resistência a Dano Físico e Mental = metade do nível. Durante Ruptura: +1 status na CA e em todos os Salvamentos.</li>
      <li><strong>[ASSOMBRADO] Possessão Protetora:</strong> Ao usar Desvanecer, pode incluir aliado a 15 pés nos benefícios. 1x/dia: pode usar Vulto das Brumas uma segunda vez no mesmo encontro.</li>
    </ul>
  </>;
}

function Hylek() {
  return <>
    <Stats tamanho="1,00–2,00m (Médio)" idade="60–90 anos" pv="8" habilidades="2 escolhidas livremente" idiomas="1 + modificador de Inteligência (mín. 1)" deslocamento="7,5m (25 pés)" />

    <h2>🎲 Habilidades</h2>
    <h3>Fisiologia Anfíbia</h3>
    <ul>
      <li><strong>Anfíbio:</strong> Swim Speed 7,5m (25 pés); respira ar e água.</li>
      <li><strong>Pele Seca:</strong> Requer umidade a cada 24h. 1 ação Interact com cantil = 4h de hidratação.</li>
      <li><strong>Língua Preênsil:</strong> Ataque Desarmado: 1d4 Concussão, grupo Brawling, traços Agile, Finesse, Reach e Grapple.</li>
    </ul>
    <h3>Metabolismo Alquímico</h3>
    <ul>
      <li><strong>Resistência Tóxica:</strong> Resistência a Veneno = metade do nível (mín. 1).</li>
      <li><strong>Sistema Imune:</strong> +1 circunstancial em salvamentos contra Doenças e efeitos de Veneno.</li>
      <li><strong>Estômago de Ferro:</strong> Pode ingerir comida estragada, carne crua ou água contaminada sem dano.</li>
    </ul>
    <h3>Adaptação Ofensiva — escolha uma:</h3>
    <ul>
      <li><strong>Pele Venenosa (Reação):</strong> Ao ser atingido desarmado ou alvejado por Grapple/Shove: atacante faz Reflexo (CD Classe); Falha = 1d6 Veneno; Falha Crítica = 1d6 + Sickened 1. +1d6/4 níveis. Requer 1 ação para recarregar.</li>
      <li><strong>Disparo Biliar (2 ações):</strong> Cone de 15 pés, 1d8 Veneno (Fortitude Básico) +1d8/2 níveis. Requer 1 ação para recarregar.</li>
      <li><strong>Pulo do Sapo (1 ação, 1x/turno):</strong> Salta até a Velocidade em qualquer direção sem teste de Atletismo. Não provoca Reações ao sair do quadrado inicial; provoca durante trajeto e aterrissagem.</li>
    </ul>

    <h2>🧬 Heranças</h2>
    <ul>
      <li><strong>Itzel Hylek:</strong> Tamanho Pequeno. Climb Speed 7,5m (não Off-Guard ao escalar). <em>Pele Camaleônica:</em> pode usar Hide sem cobertura em ambientes naturais a ≥3m de inimigo. Língua Preênsil causa +1 Veneno adicional (+1/4 níveis).</li>
      <li><strong>Nuhoch Hylek:</strong> Tamanho Grande (veja regras para personagens grandes). PV de Ancestralidade sobe para 10. Língua perde traços Agile/Finesse, mas sobe para 1d8 Concussão baseada em Força.</li>
      <li><strong>Krait Hylek:</strong> Resistência a Dano de Vazio = metade do nível. Sentido vago de Mortos-Vivos em 30 pés. Língua causa Dano de Vazio em vez de Concussão. <em>Drenar Vida:</em> 1x/rodada, ao acertar Língua em criatura viva, ganha PV Temporários = metade do nível (mín. 1) por 1 minuto.</li>
      <li><strong>Quott Hylek:</strong> <em>Carapaça Natural:</em> CA +4, Limite Des +1, Penalidade Perícia −2, Penalidade Velocidade −1,5m, Força 16 para anular penalidades; pode gravar runas. Ganha Shield Block gratuitamente usando o próprio corpo: Dureza 3, PV 12, BT 6 (Dureza +2 e PV +10 no nível 3 e cada 4 níveis seguintes). Rachado = CA cai para +2 e sem Shield Block. Destruído = CA cai a 0 e Drained 1. Recupera durante descanso diário.</li>
    </ul>

    <h2>📀 Talentos de Ancestralidade</h2>
    <p><em>Em desenvolvimento — consulte o Mestre para talentos disponíveis.</em></p>
  </>;
}

function Magnus() {
  return <>
    <h2>Em Breve</h2>
    <p>As mecânicas dos Magnus ainda estão sendo desenvolvidas. Consulte o Mestre para mais informações.</p>
  </>;
}

function Oficiais() {
  return <>
    <h2>Ancestralidades Oficiais em Tyria</h2>
    <p>As ancestralidades abaixo seguem as regras padrão do <strong>Pathfinder 2e</strong>, com eventuais adaptações temáticas para Tyria. Consulte o Mestre sobre quais Adopted Heritages e Ancestry Feats estão disponíveis, pois algumas podem estar bloqueadas.</p>
    <ul>
      <li><strong>Anão (Dwarf)</strong> — robusto e resistente, com Darkvision e especialidade em Crafting.</li>
      <li><strong>Gnomo (Gnome)</strong> — pequeno e excêntrico, com conexão à First World e magia inata.</li>
      <li><strong>Goblin</strong> — veloz e impulsivo, com resistência ao fogo e faro apurado.</li>
      <li><strong>Halfling</strong> — sortudo e ágil, com talento social e resistência a medo.</li>
      <li><strong>Orc</strong> — resistente e poderoso, com Darkvision e habilidade de sobrevivência.</li>
      <li><strong>Kitsune</strong> — shapeshifter, com transformação em humano e magia inata de ilusão.</li>
      <li><strong>Kobold</strong> — pequeno e ardiloso, com Darkvision e talentos dracônicos.</li>
      <li><strong>Leshy</strong> — criatura vegetal com Plant Nourishment e conexão com a natureza.</li>
    </ul>
    <p><em>Para detalhes completos de stats, habilidades e talentos, consulte o <a href="https://2e.aonprd.com" target="_blank" rel="noopener noreferrer">Archives of Nethys</a> ou o livro de regras.</em></p>
  </>;
}

const COMPONENTES = {
  humano: Humano,
  asura: Asura,
  charr: Charr,
  animus: Animus,
  kodan: Kodan,
  sylvari: Sylvari,
  norn: Norn,
  skritt: Skritt,
  drakan: Drakan,
  quaggan: Quaggan,
  hylek: Hylek,
  magnus: Magnus,
  oficiais: Oficiais,
};

export default function TalentosDetalhe({ ancestralId, setPaginaAtual }) {
  const nome = NOMES[ancestralId] || ancestralId;
  const Conteudo = COMPONENTES[ancestralId] || (() => <p>Ancestralidade não encontrada.</p>);

  return (
    <main className="pagina-site pagina-conteudo">
      <button onClick={() => setPaginaAtual('talentos-habilidades')} className="botao-voltar">← Voltar aos Talentos</button>
      <h1>{nome}</h1>
      <Conteudo />
    </main>
  );
}
