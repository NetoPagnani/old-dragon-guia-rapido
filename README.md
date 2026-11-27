# [🛡️ Guia Rápido do Jogador — Old Dragon 2](https://old-dragon-guia-rapido.netopagnani-e15.workers.dev/)

Uma aplicação web estática, rápida e responsiva desenvolvida para auxiliar jogadores na mesa de RPG **Old Dragon 2ª Edição**[cite: 1, 2, 3]. Projetado para funcionar lado a lado com dados físicos, o guia reúne regras essenciais de combate e exploração, resumo de classes, grimório pesquisável, tabelas de equipamentos e uma ficha interativa com salvamento automático[cite: 1, 3].

---

## ✨ Funcionalidades Principais

* **🔍 Busca Global Instantânea:** Barra de pesquisa no cabeçalho que filtra regras, classes, magias, armas, armaduras e siglas em todas as abas simultaneamente[cite: 1, 3].
* **📖 Legenda Rápida de Siglas:** Faixa fixa sempre visível no topo da tela e modal interativo com busca para consulta rápida de abreviações (`CA`, `PV`, `MV`, `JP`, `JPD`, `JPC`, `JPS`, `BA`, `BAC`, `BAD`, `DV`, `PO`, `XP`, etc.)[cite: 1, 3].
* **⚔️ Aba 1 — Meu Turno & Regras:**
  * **Os 4 Pilares dos Dados Físicos:** Diferenciação clara entre rolagens altas (`1d20 + BA ≥ CA`, dano) e rolagens baixas (`1d20 ≤ Atributo/JP`, iniciativa)[cite: 1].
  * **Passo a Passo do Combate:** Sequência dos 3 blocos de turno, economia de ações (Movimento + Ação), acertos/erros críticos (`20` e `1` natural) e regra de morte/estabilização a `0 PV`[cite: 1].
  * **Sobrevivência OSR:** Dicas de exploração sem rolagem, duração de fontes de luz (tochas e lanternas) e regras de Descanso Curto e Longo[cite: 1].
* **🛡️ Aba 2 — Classes & Especializações:**
  * Resumo prático das 4 classes base (**Guerreiro, Clérigo, Ladrão e Mago**) e suas principais especializações (*Bárbaro, Paladino, Arqueiro, Anão Aventureiro, Cavaleiro, Druida, Acadêmico, Ranger, Bardo, Assassino, Ilusionista, Necromante e Elfo Aventureiro*)[cite: 1].
  * Tabelas de referência para **Modificadores de Atributos** e **Magias Extras** por Inteligência ou Sabedoria[cite: 1].
* **✨ Aba 3 — Grimório (Arcanas & Divinas):**
  * Regras de memorização para Magos, oração/cura milagrosa para Clérigos e condições de conjuração em combate[cite: 1].
  * Catálogo com mais de **60 magias** filtráveis por tradição (*Arcana* ou *Divina*), círculo (*1º ao 9º*) e busca textual por nome ou efeito[cite: 1, 3].
* **🗡️ Aba 4 — Armas, Armaduras & Itens:**
  * Tabelas completas com dano, alcance, peso, preço em `PO` e observações para armas corpo a corpo, armas à distância, armaduras, escudos e equipamentos clássicos de aventura[cite: 1, 3].
  * Tabela de **Capacidade de Carga e Sobrecarga** baseada na Força (`FOR`)[cite: 1].
* **📜 Aba 5 — Minha Ficha Rápida (Padrão OD2):**
  * **Cálculos Automáticos:** Calcula modificadores de atributos (`FOR`, `DES`, `CON`, `INT`, `SAB`, `CAR`), **Classe de Armadura (`CA`) Total** (Base + Armadura + Escudo + Mod. `DES` + Outros) e status de **Sobrecarga** em tempo real[cite: 1, 3].
  * **Rastreador de Sessão:** Controle rápido de `PV` atual/máximo com alerta ao chegar a `0 PV`, moedas (`PO`, `PE`, `PL`, `PC`), talentos de ladrão (`1d6`) e checklist de **Magias Memorizadas** por círculo[cite: 1, 3].
  * **Persistência & Backup:** Salvamento automático via `localStorage`, além de opções para **Exportar/Importar JSON** e **Copiar Resumo** formatado para compartilhar no chat da mesa[cite: 1, 3].

---

## 🛠️ Tecnologias Utilizadas

* **HTML5 Semântico:** Estruturação acessível com suporte a navegação por abas e modais[cite: 1].
* **CSS3 Puro:** Tema escuro medieval de alta legibilidade com variáveis CSS (`:root`), Flexbox, CSS Grid, tooltips interativos para siglas e layout responsivo[cite: 2].
* **JavaScript (Vanilla ES6+):** Totalmente autocontido, sem dependências externas ou frameworks, manipulando filtros dinâmicos, cálculos da ficha e armazenamento local[cite: 3].

---

## 📁 Estrutura do Projeto

```text
old-dragon-guia-rapido/
├── index.html      # Estrutura principal, abas de regras, tabelas e ficha do personagem[cite: 1]
├── style.css       # Estilização temática medieval, responsividade e tooltips[cite: 2]
├── js/
│   └── main.js     # Base de dados (magias, itens, siglas), filtros e lógica da ficha[cite: 3]
└── README.md       # Documentação do projeto
