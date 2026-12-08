/* Ícones próprios do Safety - SweetApp+ (desenhados para o site, sem emojis do sistema).
   Uso: ic('casa')  ->  <svg class="ic">…</svg>
   No HTML estático: <i data-ic="casa"></i> vira o ícone quando a página carrega. */
(function () {
  // t = parte preenchida (tom suave), l = traços
  const I = {
    casa: { t: 'M5.5 10 12 4.6 18.5 10v9a1 1 0 0 1-1 1h-3.5v-5.5h-4V20H6.5a1 1 0 0 1-1-1z', l: 'M3.5 11.5 12 4.5l8.5 7M5.5 10v9a1 1 0 0 0 1 1H10v-5.5h4V20h3.5a1 1 0 0 0 1-1v-9' },
    entrada: { t: 'M13 4h5a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-5z', l: 'M13 4h5a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-5M3.5 12H13M9.5 8.5 13 12l-3.5 3.5' },
    saida: { t: 'M6 4h5v16H6a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z', l: 'M11 4H6a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h5M10 12h10.5M17 8.5l3.5 3.5-3.5 3.5' },
    nivel: { t: 'M4.5 17.5h15V20h-15z', l: 'M12 14.5V4M7 9l5-5 5 5M4.5 17.5h15V20h-15z' },
    embed: { t: 'M4 6a2 2 0 0 1 2-2h6v16H6a2 2 0 0 1-2-2z', l: 'M13 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6.5M8 9h4M8 12.5h8M8 16h5.5M18.5 2.5v5M16 5h5' },
    envelope: { t: 'M3 6.5 12 13l9-6.5V6a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1z', l: 'M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM3.5 6.5 12 13l8.5-6.5' },
    imagem: { t: 'M3 17l5.5-5 4 4 2.5-2.5 6 5.5V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z', l: 'M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM3.5 16.5l5-4.5 4 4 2.5-2.5 5.5 5M16.5 7a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z' },
    escudo: { t: 'M12 3v18c4.3-1.3 7.5-5 7.5-9.5V6z', l: 'M12 3l7.5 3v5.5c0 4.5-3.2 8.2-7.5 9.5-4.3-1.3-7.5-5-7.5-9.5V6zM9 12l2.2 2.2L15.5 10' },
    armadilha: { t: 'M9.5 15.5a3 3 0 0 0 6 0v-1h-6z', l: 'M15.5 6.5v8.5a5.5 5.5 0 0 1-11 0v-2.5l3 2.5M15.5 2.8a1.85 1.85 0 1 0 0 3.7 1.85 1.85 0 0 0 0-3.7zM19 11.5l1.5-1M19.5 14.5h1.8M19 17.5l1.5 1' },
    menu: { l: 'M4 7h16M4 12h16M4 17h10' },
    sol: { t: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z', l: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4' },
    lua: { t: 'M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z', l: 'M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5zM17 3.5v3M15.5 5h3' },
    x: { l: 'M6.5 6.5l11 11M17.5 6.5l-11 11' },
    check: { l: 'M5 12.5l4.5 4.5L19 7.5' },
    feito: { t: 'M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z', l: 'M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM8 12.3l2.8 2.8L16.5 9' },
    pendente: { l: 'M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z' },
    pessoas: { t: 'M9 4a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7z', l: 'M9 4a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7zM2.5 20c.6-3.5 3.3-5.5 6.5-5.5s5.9 2 6.5 5.5M16 4.5a3.3 3.3 0 0 1 0 6.5M18 14.8c2 .7 3.2 2.5 3.6 5.2' },
    carrinho: { t: 'M6.3 7.5H20l-2 7.5H7.8z', l: 'M3 4h2.2l2.3 11H18l2-7.5H6.3M9 18.6a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM17 18.6a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z' },
    ticket: { t: 'M14 6h5a1 1 0 0 1 1 1v3a2 2 0 0 0 0 4v3a1 1 0 0 1-1 1h-5z', l: 'M4 7a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v3a2 2 0 0 0 0 4v3a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-3a2 2 0 0 0 0-4zM14 6v2M14 11v2M14 16v2' },
    salvar: { t: 'M8 14h8v6H8z', l: 'M5 4h11l3 3v12a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM8 4v4.5h6.5V4M8 20v-6h8v6' },
    enviar: { t: 'M21 3 3 9.5l7 4.5z', l: 'M21 3 10 14M21 3l-6.5 18-4.5-7-7-4.5z' },
    sorriso: { t: 'M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18z', l: 'M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18zM8.5 14.2c1.8 2.1 5.2 2.1 7 0M9 9.3v.8M15 9.3v.8' },
    calendario: { t: 'M4 6a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v4H4z', l: 'M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM4 10h16M8 3v4M16 3v4' },
    coracao: { t: 'M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.6 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z', l: 'M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.6 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z' },
    controle: { t: 'M7 8h10a4 4 0 0 1 4 4.2l-.4 4.3a2.3 2.3 0 0 1-4 1.2L14.8 16H9.2l-1.8 1.7a2.3 2.3 0 0 1-4-1.2L3 12.2A4 4 0 0 1 7 8z', l: 'M7 8h10a4 4 0 0 1 4 4.2l-.4 4.3a2.3 2.3 0 0 1-4 1.2L14.8 16H9.2l-1.8 1.7a2.3 2.3 0 0 1-4-1.2L3 12.2A4 4 0 0 1 7 8zM7.5 10.8v3.4M5.8 12.5h3.4M15.5 11.5h.01M17.5 13.5h.01' },
    seta: { l: 'M5 12h14M13 6l6 6-6 6' },
    brilho: { t: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z', l: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM18.5 16v4M16.5 18h4' },
    raio: { t: 'M13 2.5 5 13.5h6l-1 8 8-11h-6z', l: 'M13 2.5 5 13.5h6l-1 8 8-11h-6z' },
  };
  const MOEDA = '<svg class="ic ic-moeda" viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="scb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFB3E0"/><stop offset=".55" stop-color="#C04BD8"/><stop offset="1" stop-color="#5B34E0"/></linearGradient><linearGradient id="scf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF8ACB"/><stop offset="1" stop-color="#7C5CFF"/></linearGradient></defs><circle cx="32" cy="33.5" r="29" fill="#3B1F8F"/><circle cx="32" cy="31" r="29" fill="url(#scb)"/><circle cx="32" cy="31" r="22.5" fill="url(#scf)"/><circle cx="32" cy="31" r="22.5" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.5"/><path transform="translate(32 31) scale(1.18) translate(-32 -31)" d="M32 31c0-2.2 2.9-2.6 4.1-.9 1.8 2.5-.4 6.1-3.6 6.4-4.4.4-7.3-3.9-6.2-7.9 1.3-5 7.4-7.1 11.8-4.6 5.1 2.9 5.9 10 2.2 14.3-4.3 5-12.4 4.9-16.6-.1" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 21a20 20 0 0 1 12-10" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="3" stroke-linecap="round"/><circle cx="46.5" cy="14.5" r="2.2" fill="#fff" fill-opacity=".9"/></svg>';

  window.ic = function (nome, classe) {
    if (nome === 'moeda') return classe ? MOEDA.replace('class="ic ic-moeda"', `class="ic ic-moeda ${classe}"`) : MOEDA;
    const d = I[nome];
    if (!d) return '';
    return `<svg class="ic${classe ? ' ' + classe : ''}" viewBox="0 0 24 24" aria-hidden="true">` +
      (d.t ? `<path class="ic-t" d="${d.t}"/>` : '') + `<path class="ic-l" d="${d.l}"/></svg>`;
  };
  window.ICONES = Object.keys(I).concat('moeda');
  function trocar(raiz) {
    (raiz || document).querySelectorAll('i[data-ic]').forEach(el => { el.outerHTML = window.ic(el.dataset.ic, el.className); });
  }
  window.trocarIcones = trocar;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => trocar());
  else trocar();
})();
