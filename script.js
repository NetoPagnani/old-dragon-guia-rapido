document.addEventListener('DOMContentLoaded', () => {
  const STORAGE_KEY = 'od2_ficha_personagem_v1';
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');
  const searchInput = document.getElementById('searchInput');
  const searchableItems = document.querySelectorAll('.searchable');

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
        searchableItems.forEach((item) => item.classList.remove('hidden-by-search'));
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

    // CA Total = 10 + Armadura + Escudo + Outros + Mod. DES
    const armor = parseInt(document.getElementById('armorBonus')?.value, 10) || 0;
    const shield = parseInt(document.getElementById('shieldBonus')?.value, 10) || 0;
    const miscCa = parseInt(document.getElementById('miscCaBonus')?.value, 10) || 0;
    const totalCa = 10 + armor + shield + miscCa + (mods.Des || 0);
    const totalCaEl = document.getElementById('totalCa');
    if (totalCaEl) totalCaEl.textContent = totalCa;

    // Jogadas de Proteção (OD2: JP Base + Modificador)
    const jpBase = parseInt(document.getElementById('jpBase')?.value, 10) || 5;
    const jpdEl = document.getElementById('valJpd');
    const jpcEl = document.getElementById('valJpc');
    const jpsEl = document.getElementById('valJps');

    if (jpdEl) jpdEl.textContent = jpBase + (mods.Des || 0);
    if (jpcEl) jpcEl.textContent = jpBase + (mods.Con || 0);
    if (jpsEl) jpsEl.textContent = jpBase + (mods.Sab || 0);

    // Ataque Corpo a Corpo (BA + FOR) e Distância (BA + DES)
    const ba = parseInt(document.getElementById('baseAttack')?.value, 10) || 0;
    const meleeEl = document.getElementById('meleeAttackTotal');
    const rangedEl = document.getElementById('rangedAttackTotal');
    if (meleeEl) meleeEl.textContent = formatSigned(ba + (mods.For || 0));
    if (rangedEl) rangedEl.textContent = formatSigned(ba + (mods.Des || 0));
  }

  // Escuta alterações em todos os campos da ficha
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

  // Inicialização
  loadSheetFromStorage();
});
