# Feira dos Países 2026 — Inglaterra 🇬🇧
**Turma 200 CPG · Centro Educa Mais Coelho Neto · Polo 8 · URE São Luís/MA**
**Data:** 19 de Junho de 2026 · **Professora:** Nayara · **Líder:** Elvey · **Vice-líder:** João Ewerton

---

## 📁 Estrutura

```
feira-paises-2026/
├── index.html              → Página inicial (hero + 5 eixos + info-bar + page-nav)
├── README.md               → Este arquivo
├── css/
│   └── style.css           → Design system completo
├── js/
│   └── main.js             → Hambúrguer, fade-in, dots de navegação, transições
└── pages/
    ├── humanas.html        → Eixo I (responsável: Davi)
    ├── linguagens.html     → Eixo II (responsável: Elvey) — + Copa do Mundo
    ├── matematica.html     → Eixo III (responsável: Henzo)
    ├── natureza.html       → Eixo IV (responsável: Carol)
    ├── tecnico.html        → Eixo V (responsável: Keven)
    └── copa2026.html       → ⚽ Página Especial: Copa do Mundo 2026 (Inglaterra)
```

---

## 🎨 Design System

**Paleta (5 eixos):**
| Eixo | Cor predominante | Quando |
|------|------------------|--------|
| **Eixo I — Humanas** | 🔵 `--azul-light` | Geografia, política, povo |
| **Eixo II — Linguagens** | 🔴 `--vermelho-light` | Cultura, língua, esporte |
| **Eixo III — Matemática** | 🟡 `--dourado` | PIB, câmbio, indicadores |
| **Eixo IV — Natureza** | 🟢 `--verde-light` | Biodiversidade, ciência |
| **Eixo V — Técnico** | 🟣 `--roxo-light` | Indústria, tecnologia |
| **Copa 2026 ⚽** | 🟡 Dourado + vermelho | Acompanhamento da campanha inglesa |

**Tipografia:**
- Títulos: **Cinzel** (display, serif, peso 400-900)
- Corpo: **Inter** (sans, peso 300-700)

**Outras constantes:**
- `--preto #0A0A0F` (fundo)
- `--branco-dim rgba(255,255,255,0.75)` (texto médio)
- Bordas laterais, breadcrumbs, fade-in com IntersectionObserver

---

## 🚀 Como Rodar

```bash
# Opção 1: Python built-in
cd ~/feira-paises-2026
python -m http.server 8080
# → http://localhost:8080

# Opção 2: Script helper (se existir)
./server.sh 8080  # se tiver
```

---

## ✅ Componentes Reutilizáveis

| Classe | Para que serve |
|--------|---------------|
| `.eixo-page` | Container de página com padding top |
| `.eixo-hero` | Hero colorido por eixo |
| `.eixo-number` | Tag "Eixo I/II/III..." pequena |
| `.responsavel-tag` | Tag "Responsável: Nome" |
| `.breadcrumb` | Caminho estrutural (Início / Eixo) |
| `.highlight-grid` | Cards de números grandes no topo |
| `.content-grid` | Grid de blocos de conteúdo |
| `.content-block` | Card de conteúdo com border-top colorida |
| `.quote-block` | Bloco de citação (border-left + fundo dim) |
| `.eixo-cards` | Grid de 5 cards (só na index) |
| `.eixo-card` | Card individual do índice |
| `.page-nav` | Navegação prev/next + dots |
| `.page-dot` | Bolinha de indicador de página |
| `.stats-ribbon` | Faixa de stats no hero (index) |
| `.info-bar` | Box do Operação Inglaterra (index) |
| `.footer` | Rodapé de qualquer página |

---

## ⌨️ Atalhos de Teclado

- **←** Seta esquerda → vai pro eixo anterior
- **→** Seta direita → vai pro próximo eixo
- **Hambúrguer (mobile)** → menu colapsado

---

## ⚽ Página Especial — Copa do Mundo 2026

A página `copa2026.html` traz a campanha da **Inglaterra na Copa 2026** atualizada:
- **Grupo L:** Inglaterra, Croácia, Gana, Panamá
- **Resultado da estreia:** ING 4 × 2 CRO (17/06, Dallas, Texas)
- **Harry Kane** igualou marca de Gary Lineker (10 gols em Copas)
- **Tuchel** convocou 26 jogadores (com ausências polêmicas: Palmer, Foden, Maguire, Alexander-Arnold)
- **Próximos jogos:** Gana (~23/06) e Panamá (~26-27/06)
- **Final:** 19/07/2026, MetLife Stadium, Nova Jersey

**fontes:** FIFA.com · GE · CNN Brasil · DAZN · Sporting News · Forbes · Lance

---

## 📝 Notas por Eixo

### Eixo I — Humanas (Davi ⚠️ doente)
- Faltam infos sobre Igreja Anglicana, GB moderna
- Verificar: Brexit e política atual

### Eixo II — Linguagens (Elvey) ✅ completa
- Inclui Copa do Mundo, Beatles, Shakespeare, Premier League
- Maior arquivo do projeto

### Eixo III — Matemática (Henzo)
- Necessita completar City of London, Big Tech

### Eixo IV — Natureza (Carol)
- Verificar: NHS, descobertas científicas

### Eixo V — Técnico (Keven)
- Necessita completar Revolução Industrial

### Copa 2026 (Elvey) ✅ completa
- Página especial de acompanhamento

---

## 🚧 Próximas Melhorias

- [ ] Substituir pontos Estátisticos (PIB, população etc.) por dados atualizados
- [ ] Adicionar imagens SVG ou mapas estilizados
- [ ] Deploy no Vercel/GitHub Pages pra compartilhar link
- [ ] Adicionar QR code impresso pra acessar o site na feira
- [ ] Painel admin (caso permitam mostrar conteúdo extra)

---

**Responsável técnico:** Elvey Silva Araujo (200 CPG)
**Última revisão:** 18/06/2026 (rebuild Pages)
**Apoio:** Grêmio Conecta Jovem — Operação Inglaterra
