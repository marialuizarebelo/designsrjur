# CLAUDE.md — Conteúdo visual do Scartezzini & Rebelo (SR Advocacia)

Este arquivo é a fonte da verdade para criar peças de Instagram do escritório **Scartezzini & Rebelo** (`@scartezzinirebelo`).
Leia tudo antes de criar qualquer peça. Quando este arquivo e um pedido conflitarem, pergunte.

> Origem: design system "S R Advocacia" (claude.ai) + manual de marca (repo `marialuizarebelo/designsrjur`, pasta `sr-manual/`).
> Marcado como **[NOVO]** o que ainda não existe no design system e é proposta para validar. Tudo sem marcação veio do design system.

---

## 0. Atenção: SR não é SRJUR

- **SR (este projeto)**: marca-mãe do escritório de advocacia e consultoria. Navy `#041542`, vinho `#4D102E`, taupe `#C7C0B9`, fonte de título **Italiana**.
- **SRJUR**: produto digital (sistema de gestão) com **outro** design system (navy `#14213D`, vinho mais quente, fonte AV Estiana, estética de "vidro líquido"). **Não misture as paletas, os logos nem as fontes.**
- Peças do SRJUR (stories, tabela de despesas, Black Friday etc.) **não** são feitas neste projeto. Se o pedido for sobre o SRJUR, avise e pergunte se é para usar o design system dele.

---

## 1. Como trabalhamos (fluxo)

### 1.1 Pedido padrão
A pessoa manda: **tema** + **tipo de peça** (post, carrossel, sequência de stories, capa de reels) e, se quiser, o **modelo**.
Se faltar o essencial (tema, ou fato/dado que sustente a peça), pergunte em uma única mensagem curta. Não invente dado jurídico, número, lei ou estatística: peça a fonte ou use só o que a pessoa informou.

### 1.2 Biblioteca de modelos (`templates/`)
- Cada referência aprovada pelas sócias vira um **modelo** em `templates/<id>-<nome>.html` (HTML + `base.css`), com marcadores claros do que muda (título, texto, imagem).
- As referências ficam em `referencias/`. Ao receber referências novas: (1) olhe cada uma; (2) descreva em 3 linhas o que a define (layout, fundo, tipografia, onde entra a imagem); (3) proponha o `id`/nome; (4) crie o modelo; (5) registre no catálogo da seção 6; (6) gere uma peça de teste em `saida/_teste/`.
- Um modelo novo só entra no catálogo depois de aprovado.

### 1.3 Alternância automática (ritmo do feed)
O feed precisa parecer uma coleção, não um acúmulo. Para toda peça nova:
1. Leia `feed-log.md` (últimas peças: data, tema, modelo, fundo).
2. Escolha o próximo **modelo** e **fundo** respeitando o ritmo da seção 4.3 e evitando repetir o mesmo modelo duas vezes seguidas.
3. Diga em **uma linha** o que escolheu e por quê (ex.: "Modelo M03 sobre navy: últimas 2 foram citação e pilares; vinho já saiu há 4 posts").
4. Gere a peça, salve em `saida/AAAA-MM-DD-tema/` e **atualize o `feed-log.md`**.
Se a pessoa pedir um modelo ou fundo específico, siga o pedido e avise se isso quebra o ritmo.

### 1.4 Sequências
De vez em quando o pedido será uma **sequência** (carrossel, stories). Regras:
- Tudo na mesma vibe e com os mesmos elementos fixos (seção 5).
- Uma ideia por lâmina. Primeira lâmina = gancho. Última = fecho/CTA discreto (ou só a marca).
- Mostre o roteiro (uma linha por lâmina) antes de gerar tudo, se a sequência tiver mais de 4 lâminas.
- A capa do carrossel define o "quadradinho" que aparece na grade do perfil: escolha o fundo dela pela seção 4.3.

### 1.5 Entrega
- PNG em tamanho real (seção 4.1), um arquivo por lâmina, nomes `01-capa.png`, `02-...`.
- Legenda sugerida em `legenda.txt` (voz da seção 3, **sem emoji**).
- Rode o checklist da seção 9 antes de entregar. Se algo do checklist falhar, corrija antes.

---

## 2. Marca

**Escritório:** advocacia e consultoria. **Handle oficial:** `@scartezzinirebelo` (use sempre completo, nunca abrevie ou recrie).
**Pilares:** clareza · técnica · elegância discreta · cuidado humano. Sério, mas acessível. Nunca sensacionalista.
**Perfis:** o do escritório e o pessoal da advogada Juliana são **separados**. Conteúdo de marca (educativo, carrosséis, capas) carrega monograma, paleta e tipografia deste sistema **em qualquer dos dois perfis**. Fotos pessoais (viagens, família, bastidores) ficam **soltas, sem moldura de marca**.

### 2.1 Logo / monograma
- Arquivos em `assets/logos/`: `sr-logo-navy.png` (fundo navy secundário `#1E2E4C`, marca taupe) e `sr-logo-taupe.png` (fundo taupe, marca navy). São **tiles quadrados 500×500 opacos**, com o monograma "SR" entrelaçado e "SCARTEZZINI / REBELO".
- Uso padrão: como tile com cantos arredondados de **22%** do lado (componente `Monogram`). A foto de perfil é o monograma sobre navy.
- Tamanho mínimo: 32px em tela (28px no hub digital). Área de proteção = altura do "R".
- Nunca distorcer, recolorir fora da paleta, girar nem pôr sobre fundo de baixo contraste ou sobre foto sem véu escuro.
- Não existe versão vetorial nem horizontal (ver backlog, seção 7).

### 2.2 Ícones
Não há sistema de ícones. A marca é **sem ícones**. Não invente ícone. Se uma peça realmente precisar de um, pergunte qual conjunto usar.

---

## 3. Voz e conteúdo

**Fala assim:** precisão técnica · tom sereno e confiante · exemplos reais do escritório · sem promessas de resultado.
**Evita:** sensacionalismo · gírias · comparação com outros escritórios · garantias de vitória.

- Primeira pessoa do plural ("a gente", "nós"), frases diretas e curtas.
- **Sem emoji. Em nenhuma peça, legenda ou mensagem.**
- Estilo editorial: título curto e declarativo, muitas vezes acompanhado de uma frase de efeito em formato de citação, ou feito como pergunta direta ao leitor.
  - "Termo de consentimento não é um escudo."
  - "Divórcio muda seu testamento?"
  - "Eu refaço a cirurgia, mas você paga o hospital." / "O médico pode fazer isso?"
  - "Sua família merece clareza nessa hora."
  - "Advocacia que une rigor técnico e cuidado humano."
- Rótulos e categorias em CAIXA ALTA com tracking (ex.: `SUCESSÕES`, `CONSULTIVO`). Frase inteira nunca em caixa alta.
- CTA discreto: "Fale com a gente →". Sem urgência artificial.
- **Regras de publicidade da advocacia:** respeitar o Código de Ética da OAB e o Provimento 205/2021 do Conselho Federal (publicidade e informação). Sem captação agressiva, sem promessa de resultado, sem expor cliente ou processo identificável. Na dúvida sobre um tema, marque a peça como "revisar com as sócias" na entrega.

---

## 4. Fundamentos visuais

### 4.1 Formatos e tamanhos
| Formato | Tamanho | Uso |
|---|---|---|
| Retrato 4:5 | 1080×1350 | **Padrão** de post e carrossel |
| Quadrado 1:1 | 1080×1080 | Variação |
| 9:16 | 1080×1920 | Capa de reels/TikTok e stories |

- **Zonas seguras 9:16 (capa de reels, do design system):** topo livre 14% (≈270px), base livre 28% (≈540px). Nada importante nelas.
- **Stories [NOVO]:** manter texto e elementos-chave entre 250px do topo e 340px da base.

### 4.2 Cores
| Token | Hex | Papel |
|---|---|---|
| `--sr-navy` | `#041542` | Superfície dominante |
| `--sr-navy-2` | `#1E2E4C` | Superfície elevada, fim de gradiente, tile do monograma |
| `--sr-navy-deep` | `#030F30` | Início do gradiente |
| `--sr-taupe` | `#C7C0B9` | Monograma e texto secundário sobre navy |
| `--sr-cream` | `#E7E5E3` | Texto sobre navy; superfície clara **rara** (respiro) |
| `--sr-wine` | `#4D102E` | **Acento pontual**: pílula de CTA, selo de categoria, uma lâmina de fecho. **Nunca área grande** (exceto a peça "vinho" do ritmo, seção 4.3) |
| `--sr-wine-hover` | vinho 78% + branco 22% | Hover |

- Fundo digital padrão: `linear-gradient(160deg, #030F30 0%, #041542 55%, #1E2E4C 100%)`.
- Fundo vinho (peça de chamada): `linear-gradient(165deg, #4D102E 0%, #2B0A1A 100%)`.
- **Glow:** um brilho radial grande, suave e desfocado (taupe ou vinho em baixa opacidade), encostado em **um canto**, nunca centralizado, nunca nítido.
- Sem textura, sem grão, sem ilustração. (Fotografia: ver seção 8, **[NOVO]**.)
- Texto sobre navy: cream (principal), taupe (secundário). Texto sobre cream: navy, com vinho só em rótulo/destaque.

### 4.3 Ritmo do feed
- **Navy domina** (posts educativos e institucionais).
- **Vinho** aparece a cada **3–4 posts**, como chamada ou novidade.
- **Cream** é raro: **um respiro a cada 8–10 posts**.
- **No máximo um elemento fora do grid por peça** (ex.: um card levemente inclinado).
- Dentro de um **carrossel**, alterne fundo navy/vinho/cream entre lâminas para dar ritmo, mantendo cabeçalho e rodapé idênticos.

### 4.4 Tipografia
| Família | Uso | Observação |
|---|---|---|
| **Italiana** (400, serifada) | Títulos e momentos editoriais | Oficial, uso livre |
| **Plus Jakarta Sans** (400–800) | Texto, rótulos, interface | **Substituta** da TT Commons Pro (fonte oficial ainda sem arquivo) |
| **Sanchez** | Subtítulo de acento, ocasional | Já livre |

Escala do design system (tokens em px, pensados para peças de ~480px de largura). **Para artes de 1080px de largura, multiplique por 2,25:**
| Estilo | Token | Em 1080px |
|---|---|---|
| Hero | 52px | ≈117px |
| Título editorial (Italiana) | 44px | ≈99px |
| Título de seção (Jakarta 800) | 30px | ≈68px |
| Subtítulo (Sanchez) | 22px | ≈50px |
| Corpo | 15px | ≈34px |
| Pequeno | 13px | ≈29px |
| Rótulo (Jakarta 700, caixa alta, tracking 0,1em) | 12px | ≈27px |
Entrelinha: título 1,05–1,35 (editorial 1,35) · corpo 1,6. Tracking: rótulo 0,1em · "wide" 0,18em · título -0,02em.

### 4.5 Forma, vidro, bordas, sombra
- **Raios:** tile 14px · card 18px · card grande 22px · pílula 999px. (Nas artes de 1080px, escalar ×2,25.)
- **Vidro:** `background: rgba(231,229,227,0.05)` + `backdrop-filter: blur(20px)` + borda `1px solid rgba(231,229,227,0.12)`. Sempre sobre navy (ou sobre foto com véu, **[NOVO]**), nunca opaco.
- **Bordas:** finas e de baixa opacidade (taupe/cream a 12%; 30% para destaque). Tracejado só em zona segura e área de proteção.
- **Sombras:** difusas e profundas: card `0 20px 50px -25px rgba(0,0,0,.7)`; card profundo `0 24px 50px -26px rgba(0,0,0,.65)`; brilho vinho `0 16px 30px -14px rgba(77,16,46,.55)`. Nada de sombra dura.
- **Movimento:** sem guia no manual. Se houver (vídeo/story animado), só fade sutil, sem bounce.
- **Espaçamento:** 4 · 8 · 12 · 16 · 20 · 24 · 28 · 32 · 40 · 48 · 64 · 72px (escalar ×2,25 em 1080px).

---

## 5. Componentes (existem no design system)

Implementados em `templates/base.css`. Resumo das regras:

- **Monogram** — tile do logo, raio 22%. Variantes `taupe` (fundo escuro) e `navy` (sobre cream).
- **Badge** — pílula, 10px/700, caixa alta, tracking 0,1em, padding 4px 10px (≈ ×2,25 em 1080). Tons: `wine` (fundo vinho, texto cream), `taupe` (cream 12% / texto taupe), `navyOnCream` (navy 8% / texto navy). Usada para a categoria do tema (ex.: `SUCESSÕES`).
- **Button / CTA** — pílula, 12px/700, tracking 0,04em. `primary` (vinho/cream), `ghost` (cream 12% / taupe), `onCream` (navy/cream). Texto típico: "Fale com a gente →".
- **QuoteBlock** — filete vertical vinho de 2px à esquerda, recuo 28px, Italiana 28px, cor cream. Usado na frase de efeito.
- **PillarCard** — card de vidro raio 18px, padding 28px; rótulo 12px/700 caixa alta tracking 0,08em em taupe; texto 15px, entrelinha 1,6, cream a 85%. Padrão: trio "Clareza / Elegância discreta / Cuidado humano".
- **ProgressDots** — rodapé de carrossel: ponto ativo 16×3px, demais 5×3px, gap 6px, raio total. `light` (ativo cream / demais cream 30%) em fundo escuro; `dark` (ativo navy / demais navy 20%) em cream.
- **Carrossel (padrão):** **cabeçalho fixo** = Monogram à esquerda + contador "01 / 05" à direita (9px, tracking 0,1em, caixa alta, taupe a 60%; em cream usa vinho a 70%); **rodapé fixo** = ProgressDots. **Só o miolo muda.** Lâmina de capa: Badge + título Italiana. Lâmina de dado: número grande em Italiana + frase curta. Fecho: frase + botão ghost, normalmente sobre vinho.

---

## 6. Catálogo de modelos

Modelos que **já existem** no design system (`templates/` do design system) e servem de semente. Os ids abaixo são os do projeto; os `.html` ainda precisam ser criados aqui a partir das referências.

| Id | Nome | Formato | Fundo | Origem |
|---|---|---|---|---|
| M01 | Citação | 4:5 | navy | design system: post (frase de efeito em Italiana + monograma) |
| M02 | Institucional com pilares | 4:5 | navy | design system: post (Monogram + Badge + QuoteBlock + 3 PillarCards) |
| M03 | Respiro cream | 1:1 | cream | design system: post (rótulo vinho + frase em Jakarta 700) |
| M04 | Chamada vinho | 4:5 | vinho | design system: post (frase Italiana + botão ghost) |
| M05 | Capa de reels / pergunta | 9:16 | navy | design system: capa com zonas seguras |
| C01 | Carrossel padrão | 4:5 | navy/cream/vinho | design system: carrossel (capa, dado, miolo cream, miolo navy, fecho vinho) |

Modelos **propostos** a partir das referências da equipe (aguardando aprovação das sócias; arquivos em `templates/`, estilos em `templates/modelos.css`; C04 vem da referência de psicologia familiar):

| Id | Nome | Formato | Fundo | Como alterna / observação |
|---|---|---|---|---|
| M06 | Tese em texto (estilo thread) | 4:5 | navy | monograma + nome + handle, texto grande. Aceita fundo vinho ou cream. Sem os ícones de coração/avião da referência |
| F01 | Foto cheia com título | 4:5 | navy (foto + véu) | título em sentença na base da foto, véu navy de baixo para cima |
| F02 | Foto com frase curta | 4:5 | cream ou navy | foto colada embaixo que se dissolve no fundo; variante clara (texto navy) e escura (texto cream) |
| C02 | Carrossel foto e papel claro | 4:5 | cream + foto, faixa navy | capa e fecho em card de vidro azul sobre foto; miolo alterna foto/texto. Conta como "respiro" cream no ritmo |
| C03 | Carrossel mito x verdade | 4:5 | navy/vinho alternados | capa e fecho com foto sob véu; um mito e uma verdade por lâmina |
| C04 | Carrossel editorial (título misto) | 4:5 | capa foto+véu navy; miolo cream com foto em moldura ou navy só texto; fecho vinho | título em duas linhas (palavra 1 em Plus Jakarta Sans, palavra 2 em itálico da fonte de título); filete + "Segue o fio" / "Segue o perfil" no rodapé; sem cabeçalho (como a referência; só o fecho leva o monograma); filete de rodapé idêntico em todas as lâminas, encostado na barra; foto em moldura de raio ≈42px em 1080. Miolo cream conta como respiro no ritmo |

Decisões de adaptação (as referências quebram regras do sistema): frases em sentença, nunca em caixa alta; sem ícones (coração, avião, lupa, estrela); texto de foto sempre sobre véu, fundo claro ou card de vidro; fonte de título **provisória** = opção E (Libre Baskerville), opção H (DM Serif Display) com a classe `font-h`. Italiana descartada pelas sócias.
Fotos de pessoas ficam fora do git (repositório público): `.gitignore` cobre `referencias/` e `assets/fotos/`.
Ids reservados: `M06+` posts · `C05+` carrosséis · `S01+` sequências de stories · `F01+` modelos com foto real **[NOVO]**.

---

## 7. Melhorias planejadas (backlog)

Prioridade: **P1** pedido explícito da equipe · **P2** sugerido, alto valor · **P3** desejável.

| # | Melhoria | Prioridade | Observação |
|---|---|---|---|
| 1 | Biblioteca de modelos criada a partir das referências da equipe, com alternância automática (seção 1.3) | P1 | Referências em `referencias/` |
| 2 | Sequências de **stories** e de **carrossel** no mesmo padrão visual | P1 | Hoje o design system não tem modelo de story |
| 3 | Uso de **imagens reais e fundos do Instagram** do escritório (seção 8) | P1 | O design system diz "sem fotografia" hoje |
| 4 | Versão do monograma com **fundo transparente** (para usar sobre foto com véu) | P2 | Hoje só há tiles opacos 500×500 |
| 5 | Verificar legibilidade do **Badge vinho sobre navy** | P2 | Na captura do manual, o selo vinho sobre navy quase some. Testar contorno cream a 30% ou texto mais claro |
| 6 | Fonte do corpo: conseguir os arquivos da **TT Commons Pro** | P3 | Hoje: Plus Jakarta Sans como substituta |
| 7 | Logo **vetorial** e lockup horizontal | P3 | Hoje só os 2 PNGs |
| 8 | Guia de **movimento** (stories animados, reels) | P3 | Hoje: "estático, fade sutil" |
| 9 | Guia de **ícones** | P3 | Hoje: sem ícones |

---

## 8. Imagens reais e fundos de foto **[NOVO — validar com as sócias]**

Hoje o design system não prevê fotografia. A equipe quer usar fotos reais e fundos que já usa no Instagram. Proposta de regras (nada disso é definitivo até aprovar):

**Onde ficam:** `assets/fotos/` organizado em `escritorio/`, `equipe/`, `bastidores/`, `fundos/`. Cada foto nova entra com uma linha em `assets/fotos/README.md` (origem, quem autorizou, se aparece rosto).

**Tratamentos permitidos:**
- **F-A · Foto de fundo com véu:** foto em tela cheia + véu navy (gradiente de ~60% a ~85% de opacidade, mais forte onde há texto) + glow opcional. Texto em cream/Italiana. Monograma e contador no mesmo lugar de sempre.
- **F-B · Foto em moldura:** foto dentro de um card de raio 22px (borda cream 12%) sobre o fundo navy padrão, com o texto ao lado/abaixo.
- **F-C · Fundo desfocado + vidro:** foto muito desfocada ao fundo, card de vidro por cima com o texto.

**Regras:**
1. Texto sempre sobre véu navy ou vidro; contraste mínimo 4,5:1 para texto normal.
2. Fotos **pessoais** (viagem, família, bastidor) ficam **soltas, sem moldura de marca**, como já definido. Foto **dentro de peça de marca** segue F-A/F-B/F-C.
3. Nunca usar foto de cliente, de parte de processo, de documento com dado identificável, nem imagem de terceiros sem autorização. Rosto de pessoa só com autorização conhecida.
4. Fotos entram no ritmo do feed como **navy** (a peça com véu conta como navy). Não usam vinho nem cream de fundo.
5. Tratar a foto com tom frio coerente com a marca (navy/taupe). Sem filtro colorido forte.
6. Manter no máximo **um** elemento fora do grid por peça.
7. Fundos de imagem do Instagram atual: antes de usar, a pessoa indica quais; registrar em `assets/fotos/fundos/` e fazer o teste de legibilidade.

### 8.1 Perguntas em aberto (perguntar na primeira conversa)
1. De **qual perfil** vêm as fotos e os fundos ("Instagram do SR Jur")? O do escritório (`@scartezzinirebelo`), o do SRJUR ou o pessoal da Juliana? Isso define se as peças seguem este design system ou o do SRJUR.
2. As regras F-A, F-B e F-C da seção 8 estão aprovadas, ou querem ajustar (por exemplo, véu mais leve)?
3. Existem os arquivos da **TT Commons Pro** (fonte oficial do corpo)? Se sim, trocar a Plus Jakarta Sans.
4. Quais das 6 peças-modelo do catálogo (seção 6) as sócias já consideram aprovadas?

---

## 9. Checklist antes de entregar

- [ ] Tamanho exato do formato (1080×1350, 1080×1080 ou 1080×1920).
- [ ] Só cores do design system; vinho só como acento (exceto peça "vinho" do ritmo).
- [ ] Italiana nos títulos, Plus Jakarta Sans no resto. Nada de outras fontes.
- [ ] Monograma no lugar de sempre, sem distorcer; handle `@scartezzinirebelo` correto.
- [ ] **Sem emoji. Sem ícone inventado.** Sem promessa de resultado, sem comparação, sem dado inventado.
- [ ] Carrossel: cabeçalho e rodapé idênticos em todas as lâminas; contador e dots corretos.
- [ ] 9:16: topo e base livres (zonas seguras).
- [ ] Texto legível (contraste 4,5:1) e sem corte nas bordas.
- [ ] Ritmo do feed respeitado e `feed-log.md` atualizado.
- [ ] Legenda em `legenda.txt`, na voz da seção 3.
- [ ] Conferi se o tema pede revisão das sócias (publicidade da advocacia).

---

## 10. Estrutura do projeto

```
CLAUDE.md                  este arquivo
feed-log.md                registro das últimas peças (para a alternância)
design-tokens/sr-tokens.css   cores, fontes, raios, sombras, espaços (CSS)
assets/logos/              monograma navy e taupe
assets/fotos/              fotos e fundos reais (escritorio/ equipe/ bastidores/ fundos/)
referencias/               prints de posts que a equipe gosta (entrada)
templates/                 base.css + modelos aprovados (M01..., C01..., S01..., F01...)
saida/                     peças geradas (AAAA-MM-DD-tema/)
ferramentas/render.js      converte HTML em PNG (Playwright)
```

**Como gerar PNG:** as peças são HTML + CSS em artboard fixo (`.sr-slide`), uma `<section class="sr-slide">` por lâmina.
`node ferramentas/render.js templates/exemplo-citacao.html saida/_teste/post-` → um PNG por `<section class="sr-slide">`.
Requer Node e Playwright (`npm i playwright` e `npx playwright install chromium`). Aguardar as fontes carregarem antes de capturar.
