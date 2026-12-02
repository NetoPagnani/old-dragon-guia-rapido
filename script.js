document.addEventListener('DOMContentLoaded', () => {
  const STORAGE_KEY = 'od2_ficha_personagem_v1';
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');
  const searchInput = document.getElementById('searchInput');

  // 1. NAVEGAÇÃO ENTRE ABAS
  function activateTab(targetId) {
    tabButtons.forEach((btn) => {
      if (btn.getAttribute('data-tab') === targetId) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    tabContents.forEach((section) => {
      if (section.id === targetId) {
        section.classList.add('active');
      } else {
        section.classList.remove('active');
      }
    });
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (searchInput && searchInput.value.trim() !== '') {
        searchInput.value = '';
        document.querySelectorAll('.searchable').forEach((item) => item.classList.remove('hidden-by-search'));
      }
      const targetId = btn.getAttribute('data-tab');
      if (targetId) {
        activateTab(targetId);
      }
    });
  });

  // 2. BUSCA GLOBAL NAS ABAS DO GUIA
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase().trim();
      const searchableItems = document.querySelectorAll('.searchable');

      if (query === '') {
        searchableItems.forEach((item) => item.classList.remove('hidden-by-search'));
        activateTab('racas');
        return;
      }

      tabButtons.forEach((b) => b.classList.remove('active'));

      tabContents.forEach((section) => {
        if (section.id === 'ficha') {
          section.classList.remove('active');
          return;
        }

        const itemsInSection = section.querySelectorAll('.searchable');
        let hasMatch = false;

        itemsInSection.forEach((item) => {
          const text = item.textContent.toLowerCase();
          if (text.includes(query)) {
            item.classList.remove('hidden-by-search');
            hasMatch = true;
          } else {
            item.classList.add('hidden-by-search');
          }
        });

        if (hasMatch) {
          section.classList.add('active');
        } else {
          section.classList.remove('active');
        }
      });
    });
  }

  // 3. CÁLCULOS AUTOMÁTICOS DA FICHA / PLANILHA OD2
  function calcOd2Mod(score) {
    const val = parseInt(score, 10) || 10;
    if (val <= 2) return -4;
    if (val <= 4) return -3;
    if (val <= 6) return -2;
    if (val <= 8) return -1;
    if (val <= 12) return 0;
    if (val <= 14) return 1;
    if (val <= 16) return 2;
    if (val <= 18) return 3;
    if (val <= 20) return 4;
    return 5;
  }

  function formatSigned(num) {
    return num > 0 ? `+${num}` : `${num}`;
  }

  function recalculateSheet() {
    const attrs = ['For', 'Des', 'Con', 'Int', 'Sab', 'Car'];
    const mods = {};

    attrs.forEach((attr) => {
      const inputEl = document.getElementById(`attr${attr}`);
      const modEl = document.getElementById(`mod${attr}`);
      const testEl = document.getElementById(`test${attr}`);
      if (!inputEl) return;

      const score = parseInt(inputEl.value, 10) || 10;
      const mod = calcOd2Mod(score);
      mods[attr] = mod;

      if (modEl) modEl.textContent = formatSigned(mod);
      if (testEl) testEl.textContent = score;
    });

    const armor = parseInt(document.getElementById('armorBonus')?.value, 10) || 0;
    const shield = parseInt(document.getElementById('shieldBonus')?.value, 10) || 0;
    const miscCa = parseInt(document.getElementById('miscCaBonus')?.value, 10) || 0;
    const totalCa = 10 + armor + shield + miscCa + (mods.Des || 0);
    const totalCaEl = document.getElementById('totalCa');
    if (totalCaEl) totalCaEl.textContent = totalCa;

    const jpBase = parseInt(document.getElementById('jpBase')?.value, 10) || 5;
    const jpdEl = document.getElementById('valJpd');
    const jpcEl = document.getElementById('valJpc');
    const jpsEl = document.getElementById('valJps');

    if (jpdEl) jpdEl.textContent = jpBase + (mods.Des || 0);
    if (jpcEl) jpcEl.textContent = jpBase + (mods.Con || 0);
    if (jpsEl) jpsEl.textContent = jpBase + (mods.Sab || 0);

    const ba = parseInt(document.getElementById('baseAttack')?.value, 10) || 0;
    const meleeEl = document.getElementById('meleeAttackTotal');
    const rangedEl = document.getElementById('rangedAttackTotal');
    if (meleeEl) meleeEl.textContent = formatSigned(ba + (mods.For || 0));
    if (rangedEl) rangedEl.textContent = formatSigned(ba + (mods.Des || 0));
  }

  const saveFields = document.querySelectorAll('[data-save]');
  saveFields.forEach((field) => {
    field.addEventListener('input', () => {
      recalculateSheet();
      saveSheetToStorage(false);
    });
    field.addEventListener('change', () => {
      recalculateSheet();
      saveSheetToStorage(false);
    });
  });

  // 4. SALVAR, CARREGAR, EXPORTAR, IMPORTAR E IMPRIMIR FICHA
  const statusEl = document.getElementById('saveStatus');

  function collectSheetData() {
    const data = {};
    saveFields.forEach((field) => {
      const key = field.getAttribute('data-save');
      data[key] = field.value;
    });
    return data;
  }

  function applySheetData(data) {
    if (!data) return;
    saveFields.forEach((field) => {
      const key = field.getAttribute('data-save');
      if (Object.prototype.hasOwnProperty.call(data, key)) {
        field.value = data[key];
      }
    });
    recalculateSheet();
  }

  function saveSheetToStorage(showAlert = true) {
    try {
      const data = collectSheetData();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      if (statusEl) {
        const now = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
        statusEl.textContent = `✅ Ficha salva automaticamente no navegador (${now}).`;
      }
      if (showAlert) {
        alert('Ficha salva com sucesso neste navegador!');
      }
    } catch (err) {
      console.error('Erro ao salvar ficha:', err);
    }
  }

  function loadSheetFromStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        applySheetData(JSON.parse(raw));
      } else {
        recalculateSheet();
      }
    } catch (err) {
      recalculateSheet();
    }
  }

  const btnSave = document.getElementById('btnSaveSheet');
  if (btnSave) {
    btnSave.addEventListener('click', (e) => {
      e.preventDefault();
      saveSheetToStorage(true);
    });
  }

  const btnExport = document.getElementById('btnExportJson');
  if (btnExport) {
    btnExport.addEventListener('click', (e) => {
      e.preventDefault();
      const data = collectSheetData();
      const charName = (data.charName || 'personagem-od2').trim().toLowerCase().replace(/\s+/g, '-');
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${charName}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });
  }

  const btnImport = document.getElementById('btnImportJson');
  const importFileInput = document.getElementById('importFileInput');
  if (btnImport && importFileInput) {
    btnImport.addEventListener('click', (e) => {
      e.preventDefault();
      importFileInput.click();
    });

    importFileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (evt) => {
        try {
          const parsed = JSON.parse(evt.target.result);
          applySheetData(parsed);
          saveSheetToStorage(false);
          alert('Ficha importada com sucesso!');
        } catch (err) {
          alert('Arquivo JSON inválido.');
        }
      };
      reader.readAsText(file);
      importFileInput.value = '';
    });
  }

  const btnPrint = document.getElementById('btnPrintSheet');
  if (btnPrint) {
    btnPrint.addEventListener('click', (e) => {
      e.preventDefault();
      window.print();
    });
  }

  const btnReset = document.getElementById('btnResetSheet');
  if (btnReset) {
    btnReset.addEventListener('click', (e) => {
      e.preventDefault();
      if (confirm('Tem certeza que deseja limpar todos os campos da ficha?')) {
        localStorage.removeItem(STORAGE_KEY);
        location.reload();
      }
    });
  }

  // 5. BASE DE DADOS COMPLETA DO GRIMÓRIO OD2 (LB1 + LB2)
  const GRIMOIRE_SPELLS = [
    // ================= 1º CÍRCULO - ARCANAS =================
    { name: 'Abrir / Trancar', tradition: 'Arcana', circle: 1, range: '9m', duration: 'Instantânea / Permanente', jp: 'Nenhuma', desc: 'Destranca portas, baús e algemas comuns ou sela magicamente uma porta (exige Teste de Força difícil ou Dissipar Magia).' },
    { name: 'Armadura Arcana', tradition: 'Arcana', circle: 1, range: 'Toque', duration: '1h / nível', jp: 'Nenhuma', desc: 'Envolve o alvo em um campo de força invisível que concede CA base 14 (ou +2 na CA se já usar proteção).' },
    { name: 'Compreender Idiomas', tradition: 'Arcana', circle: 1, range: 'Pessoal', duration: '10 min / nível', jp: 'Nenhuma', desc: 'Permite ler e entender qualquer idioma falado ou escrito (não decifra códigos secretos nem magias).' },
    { name: 'Detectar Magia', tradition: 'Arcana', circle: 1, range: '18m', duration: '2 turnos', jp: 'Nenhuma', desc: 'Revela auras mágicas em objetos, criaturas ou áreas dentro do alcance.' },
    { name: 'Disco Flutuante', tradition: 'Arcana', circle: 1, range: '3m', duration: '6 turnos', jp: 'Nenhuma', desc: 'Cria um disco horizontal de força que segue o mago flutuando a 1m do chão e carrega até 250 kg.' },
    { name: 'Enfeitiçar Pessoa', tradition: 'Arcana', circle: 1, range: '18m', duration: 'Especial', jp: 'JPS nega', desc: 'Um humanoide passa a considerar o conjurador um amigo de confiança (nova JPS por dia/semana conforme INT).' },
    { name: 'Escudo Arcano', tradition: 'Arcana', circle: 1, range: 'Pessoal', duration: '2 turnos', jp: 'Nenhuma', desc: 'Barreira frontal invisível que concede CA 17 contra ataques à distância, CA 15 corpo a corpo e imunidade a Mísseis Mágicos.' },
    { name: 'Identificar', tradition: 'Arcana', circle: 1, range: 'Toque', duration: 'Instantânea', jp: 'Nenhuma', desc: 'Revela propriedades, comandos e cargas de um item mágico (exige pérola de 100 PO).' },
    { name: 'Ler Magias', tradition: 'Arcana', circle: 1, range: 'Pessoal', duration: '2 turnos', jp: 'Nenhuma', desc: 'Decifra pergaminhos arcanos, grimórios de outros magos e runas mágicas.' },
    { name: 'Luz / Escuridão', tradition: 'Arcana', circle: 1, range: '36m', duration: '6 turnos + 1/nv', jp: 'JPS (se em criatura)', desc: 'Ilumina raio de 9m como uma tocha. Reverso: cria esfera de escuridão total (cega o alvo se lançada nos olhos).' },
    { name: 'Mãos Flamejantes', tradition: 'Arcana', circle: 1, range: 'Cone 3m', duration: 'Instantânea', jp: 'JPD reduz metade', desc: 'Leque de chamas que sai das mãos do mago e causa 1d6 + 1/nível de dano de fogo.' },
    { name: 'Mísseis Mágicos', tradition: 'Arcana', circle: 1, range: '45m', duration: 'Instantânea', jp: 'Nenhuma', desc: 'Dispara projéteis de energia pura que acertam automaticamente causando 1d4+1 cada (+1 míssil a cada 2 níveis ímpares: 3º, 5º, 7º, 9º).' },
    { name: 'Queda Suave', tradition: 'Arcana', circle: 1, range: '18m', duration: '1 rodada / nível', jp: 'Nenhuma', desc: 'Reduz a velocidade de queda de criaturas ou objetos para a de uma pena, anulando dano de queda.' },
    { name: 'Sono', tradition: 'Arcana', circle: 1, range: '45m', duration: '4d4 turnos', jp: 'Nenhuma', desc: 'Faz dormir profundamente até 2d8 Dados de Vida de criaturas de até 4 DV em raio de 9m. Elfos e mortos-vivos são imunes.' },
    { name: 'Ventriloquismo', tradition: 'Arcana', circle: 1, range: '18m', duration: '2 turnos', jp: 'JPS nega', desc: 'Projeta a voz do conjurador a partir de qualquer ponto, estátua ou criatura no alcance.' },

    // ================= 2º CÍRCULO - ARCANAS =================
    { name: 'Arrombar', tradition: 'Arcana', circle: 2, range: '18m', duration: 'Instantânea', jp: 'Nenhuma', desc: 'Abre portas trancadas, emperradas, secretas ou seladas por magia.' },
    { name: 'Boca Encantada', tradition: 'Arcana', circle: 2, range: 'Toque', duration: 'Até disparar', jp: 'Nenhuma', desc: 'Encanta um objeto para recitar uma mensagem de até 25 palavras quando uma condição visual/sonora ocorrer.' },
    { name: 'Chama Contínua', tradition: 'Arcana', circle: 2, range: 'Toque', duration: 'Permanente', jp: 'Nenhuma', desc: 'Cria uma chama brilhante sem calor e sem consumir oxigênio que ilumina para sempre como uma tocha.' },
    { name: 'Detectar Invisibilidade', tradition: 'Arcana', circle: 2, range: '3m / nível', duration: '6 turnos', jp: 'Nenhuma', desc: 'Permite enxergar criaturas e objetos invisíveis, etéreos ou ocultos.' },
    { name: 'Força Fantasmagórica', tradition: 'Arcana', circle: 2, range: '45m', duration: 'Concentração', jp: 'JPS (ao interagir)', desc: 'Cria uma ilusão visual complexa (monstro, parede, fosso) que pode causar dano psicológico se o alvo acreditar.' },
    { name: 'Imagem Espelhada', tradition: 'Arcana', circle: 2, range: 'Pessoal', duration: '6 turnos', jp: 'Nenhuma', desc: 'Cria 1d4 cópias ilusórias idênticas ao mago; ataques inimigos acertam uma cópia aleatória e a destroem.' },
    { name: 'Invisibilidade', tradition: 'Arcana', circle: 2, range: 'Toque', duration: 'Até atacar', jp: 'Nenhuma', desc: 'Torna uma criatura ou objeto completamente invisível até que realize um ataque ou lance magia.' },
    { name: 'Levitação', tradition: 'Arcana', circle: 2, range: 'Pessoal / 6m', duration: '6 turnos + 1/nv', jp: 'Nenhuma', desc: 'Permite flutuar verticalmente até 6m por rodada (não move horizontalmente sem apoio).' },
    { name: 'Localizar Objeto', tradition: 'Arcana', circle: 2, range: '18m + 3m/nv', duration: '2 turnos', jp: 'Nenhuma', desc: 'Indica a direção exata de um objeto conhecido ou tipo específico de item.' },
    { name: 'Nuvem Fedorenta', tradition: 'Arcana', circle: 2, range: '9m', duration: '1 rodada / nível', jp: 'JPC nega', desc: 'Cria nuvem nauseante de 6m que deixa criaturas incapacitadas por 1d4+1 rodadas se falharem na JPC.' },
    { name: 'Patas de Aranha', tradition: 'Arcana', circle: 2, range: 'Toque', duration: '3 turnos + 1/nv', jp: 'Nenhuma', desc: 'O alvo pode caminhar por paredes verticais e tetos com mãos e pés descalços.' },
    { name: 'Teia', tradition: 'Arcana', circle: 2, range: '9m', duration: '48 turnos', jp: 'JPD evita', desc: 'Preenche uma área de 6m × 6m com teias pegajosas e inflamáveis que prendem criaturas (exige Teste de Força para escapar).' },

    // ================= 3º CÍRCULO - ARCANAS =================
    { name: 'Bola de Fogo', tradition: 'Arcana', circle: 3, range: '72m', duration: 'Instantânea', jp: 'JPD reduz metade', desc: 'Explosão flamejante de 6m de raio que causa 1d6 de dano de fogo por nível do conjurador (máx. 10d6).' },
    { name: 'Clarividência / Clariaudiência', tradition: 'Arcana', circle: 3, range: '18m', duration: '12 turnos', jp: 'Nenhuma', desc: 'Permite ver ou ouvir através de um ponto distante conhecido, mesmo atrás de paredes de pedra.' },
    { name: 'Dissipar Magia', tradition: 'Arcana', circle: 3, range: '36m', duration: 'Instantânea', jp: 'Nenhuma', desc: 'Cancela efeitos mágicos ativos em uma área de 6m × 6m (chance reduzida se o conjurador inimigo tiver nível maior).' },
    { name: 'Forma Gasosa', tradition: 'Arcana', circle: 3, range: 'Toque', duration: '6 turnos', jp: 'Nenhuma', desc: 'Transforma o alvo e seu equipamento em névoa capaz de passar por frestas e imune a armas não-mágicas.' },
    { name: 'Imobilizar Pessoa (Arcana)', tradition: 'Arcana', circle: 3, range: '36m', duration: '1 turno / nível', jp: 'JPS nega', desc: 'Paralisa completamente até 1d4 humanoides (ou 1 alvo com -2 na JPS).' },
    { name: 'Infravisão', tradition: 'Arcana', circle: 3, range: 'Toque', duration: '1 dia', jp: 'Nenhuma', desc: 'Concede visão térmica no escuro com alcance de 18m.' },
    { name: 'Lentidão / Velocidade', tradition: 'Arcana', circle: 3, range: '72m', duration: '3 turnos', jp: 'JPS nega', desc: 'Lentidão reduz movimento e ataques pela metade. Velocidade dobra movimento e concede +1 ataque/rodada.' },
    { name: 'Proteção contra Projéteis Normais', tradition: 'Arcana', circle: 3, range: 'Toque', duration: '12 turnos', jp: 'Nenhuma', desc: 'Torna o alvo completamente imune a flechas, virotes, pedras e armas de arremesso não-mágicas.' },
    { name: 'Relâmpago', tradition: 'Arcana', circle: 3, range: '54m', duration: 'Instantânea', jp: 'JPD reduz metade', desc: 'Dispara um raio elétrico em linha de 18m × 1,5m causando 1d6/nível (máx. 10d6); rebate em paredes sólidas.' },
    { name: 'Respirar na Água', tradition: 'Arcana', circle: 3, range: '9m', duration: '1 dia', jp: 'Nenhuma', desc: 'Permite respirar normalmente debaixo d’água sem perder a capacidade de respirar ar.' },
    { name: 'Voo', tradition: 'Arcana', circle: 3, range: 'Toque', duration: '1d6 turnos + 1/nv', jp: 'Nenhuma', desc: 'Concede deslocamento de voo de 18m por rodada em qualquer direção.' },

    // ================= 4º E 5º CÍRCULOS - ARCANAS =================
    { name: 'Confusão', tradition: 'Arcana', circle: 4, range: '36m', duration: '12 rodadas', jp: 'JPS nega', desc: 'Até 3d6 criaturas em raio de 9m agem aleatoriamente (atacam aliados, fogem ou ficam paradas).' },
    { name: 'Metamorfosear-se / Outros', tradition: 'Arcana', circle: 4, range: 'Pessoal / 18m', duration: '6 turnos / Perm.', jp: 'JPS nega', desc: 'Transforma o conjurador ou outra criatura em um animal ou monstro de DV igual ou inferior.' },
    { name: 'Muralha de Fogo / Gelo', tradition: 'Arcana', circle: 4, range: '18m', duration: 'Concentração / 12t', jp: 'Nenhuma', desc: 'Ergue barreira elemental sólida ou flamejante que bloqueia passagem e causa 2d6+1/nível a quem atravessar.' },
    { name: 'Olho Arcano', tradition: 'Arcana', circle: 4, range: '72m', duration: '6 turnos', jp: 'Nenhuma', desc: 'Cria um globo ocular invisível flutuante com infravisão que transmite imagens para o mago.' },
    { name: 'Porta Dimensional', tradition: 'Arcana', circle: 4, range: '3m (teleporte 108m)', duration: 'Instantânea', jp: 'Nenhuma', desc: 'Teleporta instantaneamente o mago e até uma criatura tocada para qualquer ponto a até 108m.' },
    { name: 'Tempestade Glacial', tradition: 'Arcana', circle: 4, range: '45m', duration: 'Instantânea', jp: 'JPD reduz metade', desc: 'Chuva de granizo e frio intenso em raio de 6m que causa 3d10 de dano e reduz movimento.' },
    { name: 'Cone Glacial', tradition: 'Arcana', circle: 5, range: 'Cone 18m', duration: 'Instantânea', jp: 'JPD reduz metade', desc: 'Cone de gelo mortal que causa 1d6+1 de dano de frio por nível do mago.' },
    { name: 'Conjurar Elemental', tradition: 'Arcana', circle: 5, range: '72m', duration: 'Concentração', jp: 'Nenhuma', desc: 'Invoca um Elemental poderoso (12 DV) da Terra, Água, Fogo ou Ar. Se perder concentração, o elemental ataca o mago!' },
    { name: 'Muralha de Pedra / Ferro', tradition: 'Arcana', circle: 5, range: '18m', duration: 'Permanente / 12t', jp: 'Nenhuma', desc: 'Cria uma barreira física maciça e permanente de pedra ou temporária de ferro.' },
    { name: 'Névoa Mortal', tradition: 'Arcana', circle: 5, range: '9m', duration: '6 turnos', jp: 'JPC (5+ DV)', desc: 'Nuvem venenosa verde-amarelada que mata instantaneamente criaturas com menos de 5 DV.' },
    { name: 'Telecinesia', tradition: 'Arcana', circle: 5, range: '36m', duration: '6 rodadas', jp: 'JPS (criaturas)', desc: 'Move objetos ou criaturas de até 100 kg por nível à distância usando o poder da mente.' },
    { name: 'Teletransporte', tradition: 'Arcana', circle: 5, range: 'Toque', duration: 'Instantânea', jp: 'Nenhuma', desc: 'Transporta o mago e aliados instantaneamente para qualquer lugar conhecido (risco de erro se o local for pouco familiar).' },

    // ================= 6º E 7º+ CÍRCULOS - ARCANAS =================
    { name: 'Carne para Pedra (Petrificar)', tradition: 'Arcana', circle: 6, range: '36m', duration: 'Permanente', jp: 'JPC nega', desc: 'Transforma uma criatura viva e todo seu equipamento em estátua de pedra (reverso desfaz petrificação).' },
    { name: 'Desintegrar', tradition: 'Arcana', circle: 6, range: '18m', duration: 'Instantânea', jp: 'JPD nega', desc: 'Raio verde fino que reduz uma criatura ou cubo de 3m de matéria não-mágica a pó fino.' },
    { name: 'Globo de Invulnerabilidade', tradition: 'Arcana', circle: 6, range: 'Pessoal', duration: '1 rodada / nível', jp: 'Nenhuma', desc: 'Esfera imóvel ao redor do mago que bloqueia completamente todas as magias de 1º a 4º círculos.' },
    { name: 'Palavra de Poder: Matar', tradition: 'Arcana', circle: 7, range: '18m', duration: 'Instantânea', jp: 'Nenhuma', desc: 'Pronuncia uma palavra arcana letal que mata instantaneamente uma criatura com 60 PV ou menos (sem JP).' },
    { name: 'Desejo', tradition: 'Arcana', circle: 7, range: 'Ilimitado', duration: 'Instantânea', jp: 'Especial', desc: 'A magia arcana suprema capaz de alterar a realidade, ressuscitar mortos ou desfazer eventos.' },

    // ================= 1º CÍRCULO - DIVINAS =================
    { name: 'Bênção / Perdição', tradition: 'Divina', circle: 1, range: '18m', duration: '6 turnos', jp: 'JPS (Perdição)', desc: 'Aliados em 6m recebem +1 em ataques e moral. Reverso: inimigos sofrem -1 em ataques e moral.' },
    { name: 'Comando', tradition: 'Divina', circle: 1, range: '9m', duration: '1 rodada', jp: 'JPS nega', desc: 'Ordena uma única palavra imperativa ("Fuja", "Pare", "Caia", "Durma") que o alvo deve obedecer por 1 rodada.' },
    { name: 'Curar / Causar Ferimentos Leves', tradition: 'Divina', circle: 1, range: 'Toque', duration: 'Instantânea', jp: 'Nenhuma', desc: 'Restaura 1d8 + 1 Pontos de Vida ao toque (ou remove paralisia). Reverso: causa 1d8+1 de dano.' },
    { name: 'Detectar Bem / Mal', tradition: 'Divina', circle: 1, range: '36m', duration: '6 turnos', jp: 'Nenhuma', desc: 'Permite sentir intenções hostis, armadilhas mágicas e auras de Ordem ou Caos.' },
    { name: 'Detectar Magia (Divina)', tradition: 'Divina', circle: 1, range: '18m', duration: '2 turnos', jp: 'Nenhuma', desc: 'Revela encantamentos, itens mágicos ou maldições próximas.' },
    { name: 'Proteção contra o Caos / Ordem', tradition: 'Divina', circle: 1, range: 'Pessoal', duration: '12 turnos', jp: 'Nenhuma', desc: '+1 na CA e JP contra criaturas do alinhamento oposto e impede contato físico de criaturas conjuradas.' },
    { name: 'Purificar Alimentos e Água', tradition: 'Divina', circle: 1, range: '3m', duration: 'Permanente', jp: 'Nenhuma', desc: 'Remove venenos, doenças e apodrecimento de rações e água suficientes para 12 pessoas.' },
    { name: 'Santuário', tradition: 'Divina', circle: 1, range: 'Toque', duration: '2 rodadas + 1/nv', jp: 'JPS nega', desc: 'Inimigos que tentarem atacar o protegido devem passar em uma JPS ou perdem o ataque (encerra se o alvo atacar).' },

    // ================= 2º CÍRCULO - DIVINAS =================
    { name: 'Abençoar Água / Arma', tradition: 'Divina', circle: 2, range: 'Toque', duration: 'Permanente / 6t', jp: 'Nenhuma', desc: 'Cria Água Benta (causa 1d8 em mortos-vivos) ou torna uma arma mágica (+1) temporariamente.' },
    { name: 'Augúrio', tradition: 'Divina', circle: 2, range: 'Pessoal', duration: 'Instantânea', jp: 'Nenhuma', desc: 'Consulta a divindade sobre uma ação nos próximos 30 minutos (resposta: "Bem", "Mal", "Ambos" ou "Nada").' },
    { name: 'Encontrar Armadilhas', tradition: 'Divina', circle: 2, range: '9m', duration: '2 turnos', jp: 'Nenhuma', desc: 'Faz todas as armadilhas mecânicas e mágicas no campo de visão brilharem com luz azulada.' },
    { name: 'Falar com Animais', tradition: 'Divina', circle: 2, range: '9m', duration: '6 turnos', jp: 'Nenhuma', desc: 'Permite conversar e pedir favores simples a animais naturais (Druidas e Clérigos).' },
    { name: 'Imobilizar Pessoa', tradition: 'Divina', circle: 2, range: '54m', duration: '9 turnos', jp: 'JPS nega', desc: 'Paralisa completamente até 1d4 humanoides em raio de 6m.' },
    { name: 'Resistir ao Fogo / Frio', tradition: 'Divina', circle: 2, range: '9m', duration: '6 turnos', jp: 'Nenhuma', desc: 'Concede imunidade a temperaturas extremas, +2 em JP contra fogo/gelo e reduz o dano desses elementos em -1 por dado.' },
    { name: 'Silêncio 4,5m', tradition: 'Divina', circle: 2, range: '54m', duration: '12 turnos', jp: 'JPS (se em alvo)', desc: 'Cria esfera de silêncio absoluto onde nenhum som existe e nenhuma magia verbal pode ser lançada.' },

    // ================= 3º A 7º CÍRCULOS - DIVINAS =================
    { name: 'Caminhar sobre as Águas', tradition: 'Divina', circle: 3, range: 'Toque', duration: '1 turno / nível', jp: 'Nenhuma', desc: 'Permite caminhar sobre água, lama ou areia movediça como se fossem chão firme.' },
    { name: 'Curar / Causar Doenças', tradition: 'Divina', circle: 3, range: '9m', duration: 'Instantânea', jp: 'JPC (Causar)', desc: 'Cura qualquer doença natural ou mágica (inclusive licantropia em estágio inicial).' },
    { name: 'Dissipar Magia (Divina)', tradition: 'Divina', circle: 3, range: '36m', duration: 'Instantânea', jp: 'Nenhuma', desc: 'Anula magias e maldições em uma área de 6m × 6m.' },
    { name: 'Luz Contínua', tradition: 'Divina', circle: 3, range: '36m', duration: 'Permanente', jp: 'JPS (se nos olhos)', desc: 'Cria luz solar intensa em raio de 9m que dura permanentemente (penaliza mortos-vivos e criaturas subterrâneas).' },
    { name: 'Remover Maldição', tradition: 'Divina', circle: 3, range: 'Toque', duration: 'Instantânea', jp: 'Nenhuma', desc: 'Liberta uma pessoa de maldições ou permite soltar um item mágico amaldiçoado.' },
    { name: 'Curar / Causar Ferimentos Graves', tradition: 'Divina', circle: 4, range: 'Toque', duration: 'Instantânea', jp: 'Nenhuma', desc: 'Restaura 2d8 + 2 Pontos de Vida ao toque (ou causa 2d8+2 na versão reversa).' },
    { name: 'Falar com Plantas', tradition: 'Divina', circle: 4, range: '9m', duration: '3 turnos', jp: 'Nenhuma', desc: 'Conversa com vegetação e ordena que raízes e cipós abram caminho ou prendam inimigos.' },
    { name: 'Neutralizar Veneno', tradition: 'Divina', circle: 4, range: 'Toque', duration: 'Instantânea', jp: 'Nenhuma', desc: 'Desintoxica imediatamente uma criatura envenenada ou purifica um objeto envenenado.' },
    { name: 'Coluna de Chamas', tradition: 'Divina', circle: 5, range: '18m', duration: 'Instantânea', jp: 'JPD reduz metade', desc: 'Invoca um pilar vertical de fogo sagrado que causa 6d6 de dano em raio de 3m.' },
    { name: 'Comunhão', tradition: 'Divina', circle: 5, range: 'Pessoal', duration: '3 turnos', jp: 'Nenhuma', desc: 'Permite fazer 3 perguntas diretas (Sim/Não) à divindade patrona (1 vez por semana).' },
    { name: 'Praga de Insetos', tradition: 'Divina', circle: 5, range: '144m', duration: '1 dia', jp: 'Nenhuma', desc: 'Invoca um enxame gigantesco de gafanhotos em 18m que cega, dispersa criaturas e impede conjuração.' },
    { name: 'Reviver Mortos', tradition: 'Divina', circle: 5, range: '9m', duration: 'Instantânea', jp: 'JPC (sobreviver)', desc: 'Traz de volta à vida um personagem morto há até 4 dias + 1 dia/nível (exige teste de JPC).' },
    { name: 'Cura Completa', tradition: 'Divina', circle: 6, range: 'Toque', duration: 'Instantânea', jp: 'Nenhuma', desc: 'Restaura todos os Pontos de Vida perdidos (exceto 1d4 PV) e cura cegueira, doenças e venenos.' },
    { name: 'Palavra de Recordação', tradition: 'Divina', circle: 6, range: 'Pessoal', duration: 'Instantânea', jp: 'Nenhuma', desc: 'Teleporta instantaneamente o clérigo para seu santuário consagrado previamente preparado.' },
    { name: 'Ressurreição', tradition: 'Divina', circle: 7, range: 'Toque', duration: 'Instantânea', jp: 'Nenhuma', desc: 'Restaura totalmente à vida uma criatura morta há até 10 anos por nível, mesmo a partir de cinzas.' },

    // ================= ESPECIALISTAS LB2 (ILUSIONISTA & NECROMANTE) =================
    { name: 'Ilusão Menor (LB2)', tradition: 'Ilusionista', circle: 1, range: '18m', duration: 'Concentração', jp: 'JPS ao interagir', desc: 'Cria uma imagem estática silenciosa de até 3m cúbicos para enganar guardas ou ocultar passagens.' },
    { name: 'Som Fantasma (LB2)', tradition: 'Ilusionista', circle: 1, range: '24m', duration: '1 rodada / nível', jp: 'JPS nega', desc: 'Produz sons convincentes (passos, rugidos, vozes, portão rangendo) equivalentes a até 4 pessoas.' },
    { name: 'Cores Hipnóticas (LB2)', tradition: 'Ilusionista', circle: 1, range: 'Cone 4,5m', duration: '1d4 rodadas', jp: 'JPS nega', desc: 'Feixe de luzes caleidoscópicas que atordoa e cega até 1d6 criaturas na área.' },
    { name: 'Invisibilidade Aprimorada (LB2)', tradition: 'Ilusionista', circle: 4, range: 'Toque', duration: '4 rodadas + 1/nv', jp: 'Nenhuma', desc: 'Mantém o alvo invisível mesmo enquanto ataca ou lança magias (inimigos sofrem -4 para acertar).' },
    { name: 'Assassino Fantasmagórico (LB2)', tradition: 'Ilusionista', circle: 4, range: '18m', duration: '1 rodada / nível', jp: 'JPS e JPC', desc: 'Materializa o maior medo do alvo como um espectro letal que só ele vê; falha dupla pode causar morte imediata.' },
    { name: 'Toque Macabro (LB2)', tradition: 'Necromante', circle: 1, range: 'Toque', duration: 'Instantânea', jp: 'JPC (efeito)', desc: 'Mão envolta em energia negativa causa 1d6 de dano necrótico e drena 1 ponto temporário de Força.' },
    { name: 'Raio do Enfraquecimento (LB2)', tradition: 'Necromante', circle: 1, range: '9m', duration: '1 rodada / nível', jp: 'JPC nega', desc: 'Raio sombrio que reduz a Força do alvo, aplicando -2 em ataques corpo a corpo e dano.' },
    { name: 'Comandar Mortos-Vivos (LB2)', tradition: 'Necromante', circle: 2, range: '18m', duration: '1 dia / nível', jp: 'JPS (inteligentes)', desc: 'Assume controle mental sobre esqueletos, zumbis ou mortos-vivos de até 4 DV.' },
    { name: 'Animar Mortos (LB2)', tradition: 'Necromante', circle: 3, range: '9m', duration: 'Permanente', jp: 'Nenhuma', desc: 'Ergue cadáveres ou ossadas como Esqueletos ou Zumbis obedientes (1 DV por nível do necromante).' },
    { name: 'Toque Vampírico (LB2)', tradition: 'Necromante', circle: 3, range: 'Toque', duration: 'Instantânea', jp: 'Nenhuma', desc: 'Causa 1d6 de dano necrótico a cada 2 níveis e transfere metade do dano como PV temporários para o necromante.' }
  ];

  const grimoireGrid = document.getElementById('grimoireGrid');
  const filterTradition = document.getElementById('filterTradition');
  const filterCircle = document.getElementById('filterCircle');
  const filterSpellText = document.getElementById('filterSpellText');
  const grimoireCount = document.getElementById('grimoireCount');

  function renderGrimoire() {
    if (!grimoireGrid) return;
    const trad = filterTradition ? filterTradition.value : 'all';
    const circ = filterCircle ? filterCircle.value : 'all';
    const text = filterSpellText ? filterSpellText.value.toLowerCase().trim() : '';

    const filtered = GRIMOIRE_SPELLS.filter((sp) => {
      const matchTrad = trad === 'all' || sp.tradition === trad;
      const matchCirc = circ === 'all' || String(sp.circle) === circ;
      const matchText =
        !text ||
        sp.name.toLowerCase().includes(text) ||
        sp.desc.toLowerCase().includes(text) ||
        sp.tradition.toLowerCase().includes(text);
      return matchTrad && matchCirc && matchText;
    });

    if (grimoireCount) {
      grimoireCount.textContent = `Exibindo ${filtered.length} de ${GRIMOIRE_SPELLS.length} magias`;
    }

    grimoireGrid.innerHTML = filtered
      .map(
        (sp) => `
      <article class="card searchable">
        <div class="card-header">
          <h3>${sp.name}</h3>
          <span class="badge ${sp.tradition.toLowerCase()}">${sp.tradition} • ${sp.circle}º Círculo</span>
        </div>
        <div class="spell-meta">
          <span><strong>Alcance:</strong> ${sp.range}</span>
          <span>• <strong>Duração:</strong> ${sp.duration}</span>
          <span>• <strong>JP:</strong> ${sp.jp}</span>
        </div>
        <p class="spell-desc">${sp.desc}</p>
      </article>
    `
      )
      .join('');
  }

  if (filterTradition) filterTradition.addEventListener('change', renderGrimoire);
  if (filterCircle) filterCircle.addEventListener('change', renderGrimoire);
  if (filterSpellText) filterSpellText.addEventListener('input', renderGrimoire);

  // Inicialização
  renderGrimoire();
  loadSheetFromStorage();
});
