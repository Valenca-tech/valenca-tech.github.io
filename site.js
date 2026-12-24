{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calmo = matchMedia('(prefers-reduced-motion:reduce)').matches;
const lim = (v, a, b) => Math.min(b, Math.max(a, v));

/* menu */
const nav = $('#nav'), mn = $('#mn');
const menu = v => { nav.classList.toggle('ab', v); mn.setAttribute('aria-expanded', v); };
mn.onclick = () => menu(!nav.classList.contains('ab'));
nav.onclick = () => menu(false);
const olho = new IntersectionObserver(es => es.forEach(e => {
  const a = $(`#nav a[href="#${e.target.id}"]`); if (a) a.classList.toggle('on', e.isIntersecting);
}), { rootMargin: '-45% 0px -50%' });
['servicos', 'projetos', 'entrega', 'empresas', 'quem'].forEach(i => olho.observe($('#' + i)));

/* desenho x obra */
const cmp = $('#cmp'), rg = $('input', cmp); let tocou = false;
const corte = v => cmp.style.setProperty('--p', v + '%');
rg.oninput = () => { tocou = true; corte(rg.value); };
if (!calmo) {
  const t0 = performance.now(); corte(100);
  const anda = t => {
    if (tocou) return;
    const k = lim((t - t0 - 700) / 1700, 0, 1), e = 1 - Math.pow(1 - k, 3), v = 100 - 52 * e;
    corte(v); rg.value = v; if (k < 1) requestAnimationFrame(anda);
  };
  requestAnimationFrame(anda);
}

/* telhado */
$$('.sw button').forEach(b => b.onclick = () => {
  $('#iso').classList.toggle('tel', b.dataset.t === '1');
  $$('.sw button').forEach(x => x.setAttribute('aria-pressed', x === b));
});

/* galeria */
const fx = $('#fx');
const anda = d => { const w = $('img', fx).offsetWidth + 12; fx.scrollTo({ left: (Math.round(fx.scrollLeft / w) + d) * w, behavior: calmo ? 'auto' : 'smooth' }); };
$$('[data-fx]').forEach(b => b.onclick = () => anda(+b.dataset.fx));
fx.onkeydown = e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); anda(e.key === 'ArrowRight' ? 1 : -1); } };

/* reforma */
const AMB = [
  ['geral', 'Casa inteira', '124,27 m²', 'Doze ambientes, da garagem à lavanderia, com um telhado só.'],
  ['garagem', 'Garagem', '29,79 m²', 'Tinha 19,17 m². Agora cabem o carro e a moto, com a porta social livre.'],
  ['sala', 'Sala de estar', '18,38 m²', 'Era o quarto da frente. Ganhou porta de vidro de 1,50 m e a antiga circulação.'],
  ['suite', 'Suíte', '14,28 m²', 'Entrada só pela sala de jantar e uma janela nova de 1,10 por 1,00 m.'],
  ['jantar', 'Jantar e cozinha', '27,40 m²', 'A cozinha passou de 7,20 para 10,60 m² e recebeu um armário em L.'],
  ['quarto', 'Quarto', '11,21 m²', 'Tinha 7,49 m². A parede da frente avançou sobre a sala de jantar.'],
  ['fundos', 'Fundos', '35,45 m²', 'Área coberta, quintal aberto e lavanderia organizada com pia e varais.']
];
const amb = $('#amb'), vi = $('#vi');
const entra = id => {
  const a = AMB.find(x => x[0] === id);
  vi.src = `img/ref-${id}.webp`; vi.alt = a[1] + ', modelagem 3D sem o telhado'; const r = $('#vr'); r.src = `img/ren-${id}.webp`; r.alt = a[1] + ', imagem renderizada'; $('#vn').textContent = a[1]; $('#va').textContent = a[2]; $('#vt').textContent = a[3];
  $$('button', amb).forEach(b => b.setAttribute('aria-pressed', b.dataset.r === id));
  $$('#pl g[data-r]').forEach(g => g.classList.toggle('on', g.dataset.r === id));
};
AMB.forEach(a => { const b = document.createElement('button'); b.type = 'button'; b.dataset.r = a[0]; b.textContent = a[1]; b.onclick = () => entra(a[0]); amb.append(b); });
$$('#pl g[data-r]').forEach(g => g.addEventListener('click', () => entra(g.dataset.r)));
entra('geral');

/* outros trabalhos */
const MAIS = [
  ['loja', 'Conjunto de 3 lojas', 'Fachada em 3D'], ['garagem', 'Garagem para carros clássicos', 'Interior em 3D'],
  ['fachada', 'Fachada residencial', 'Estudo em 3D'], ['complexo', 'Complexo de educação', '1.450 m², 3 edificações'],
  ['galpao', 'Galpão de poedeiras', '506 m², estrutura metálica'], ['galeria', 'Galeria comercial', '8 lojas, 2 pavimentos'],
  ['consultorio', 'Consultório médico', '5 consultórios'], ['escola', 'Escola indígena', '259 m², 3 salas'],
  ['cozinha', 'Cozinha comercial', '137 m² mais varanda'], ['auditorio', 'Auditório', '105 m², para a Prefeitura'],
  ['spda', 'SPDA de posto de combustível', '940 m² protegidos']
];
const ml = $('#ml');
const mostra = m => { $('#mi').src = `img/mais-${m[0]}.webp`; $('#mi').alt = m[1]; $('#mc').textContent = `${m[1]}. ${m[2]}.`; $$('button', ml).forEach(b => b.setAttribute('aria-pressed', b.dataset.m === m[0])); };
MAIS.forEach(m => {
  const li = document.createElement('li'), b = document.createElement('button'), n = document.createElement('b'), s = document.createElement('span');
  b.type = 'button'; b.dataset.m = m[0]; n.textContent = m[1]; s.textContent = m[2]; b.append(n, s); li.append(b); ml.append(li);
  b.onclick = b.onfocus = () => mostra(m); b.onpointerenter = e => e.pointerType === 'mouse' && mostra(m);
});
mostra(MAIS[0]);

/* abas da entrega */
const abas = $$('.ab [role=tab]');
const aba = b => abas.forEach(x => { const on = x === b; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; $('#' + x.getAttribute('aria-controls')).hidden = !on; });
abas.forEach((b, i) => {
  b.onclick = () => aba(b);
  b.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { const n = abas[(i + d + 3) % 3]; aba(n); n.focus(); } };
});

/* zoom de pranchas e imagens */
function lupa(el) {
  const im = $('img', el); let z = 1, x = 0, y = 0; const pts = new Map(); let d0 = 0, z0 = 1, andou = 0;
  const poe = () => { const w = el.clientWidth, h = el.clientHeight; x = lim(x, w - w * z, 0); y = lim(y, h - h * z, 0); im.style.transform = `translate(${x}px,${y}px) scale(${z})`; el.classList.toggle('z', z > 1.01); };
  const vai = (n, cx = el.clientWidth / 2, cy = el.clientHeight / 2) => { n = lim(n, 1, 7); x = cx - (cx - x) * n / z; y = cy - (cy - y) * n / z; z = n; poe(); };
  const pos = e => { const r = el.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const [me, ma] = $$('.zb button', el); me.onclick = () => vai(z / 1.6); ma.onclick = () => vai(z * 1.6);
  el.addEventListener('pointerdown', e => { if (e.target.closest('.zb')) return; pts.set(e.pointerId, pos(e)); andou = 0; if (z > 1.01 || e.pointerType === 'mouse') el.setPointerCapture(e.pointerId); if (pts.size === 2) { const [a, b] = [...pts.values()]; d0 = Math.hypot(a[0] - b[0], a[1] - b[1]); z0 = z; } });
  el.addEventListener('pointermove', e => {
    if (!pts.has(e.pointerId)) return; const p = pos(e), o = pts.get(e.pointerId); pts.set(e.pointerId, p);
    if (pts.size === 2) { const [a, b] = [...pts.values()]; vai(z0 * Math.hypot(a[0] - b[0], a[1] - b[1]) / d0, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); }
    else if (z > 1.01) { x += p[0] - o[0]; y += p[1] - o[1]; poe(); }
  });
  for (const t of ['pointerup', 'pointercancel']) el.addEventListener(t, e => pts.delete(e.pointerId));
  let ult = 0; el.addEventListener('click', e => { if (e.target.closest('.zb')) return; const n = performance.now(), p = pos(e); if (n - ult < 350) { vai(z > 1.5 ? 1 : 2.8, ...p); ult = 0; } else ult = n; });
  el.addEventListener('wheel', e => { if (!e.ctrlKey && el.id !== 'dz') return; e.preventDefault(); vai(z * Math.exp(-e.deltaY * .0022), ...pos(e)); }, { passive: false });
  return { abre(src, alt, n = 1) { im.src = src; im.alt = alt; z = 1; x = y = 0; poe(); if (n > 1) vai(n, 0, 0); } };
}
const PR = [['p1', 'Área gourmet', 'Planta executiva, layout e perspectivas'], ['p2', 'Estrutura metálica', 'Locação, treliças e nó do pilar em 3D'], ['p4', 'Reforma residencial', 'Planta reformada, layout e esquadrias'], ['p3', 'Alojamento e refeitório', 'Layout e quadro de áreas']];
const zm = lupa($('#zm')), pls = $('#pls');
const pran = p => { zm.abre(`img/${p[0]}.webp`, `Prancha: ${p[1]}. ${p[2]}`); $$('button', pls).forEach(b => b.setAttribute('aria-pressed', b.dataset.p === p[0])); };
PR.forEach(p => { const b = document.createElement('button'), n = document.createElement('b'); b.type = 'button'; b.dataset.p = p[0]; n.textContent = p[1]; b.append(n, p[2]); b.onclick = () => pran(p); pls.append(b); });
pran(PR[0]);
const dg = $('#dg'), dz = lupa($('#dz'));
const poeEstado = (s, u) => { try { history.pushState(s, '', u); return true; } catch { return false; } };
const volta = f => { if (history.state && history.state.jan) { try { return history.back(); } catch {} } f(); };
const amplia = (src, alt) => { dg.showModal(); dz.abre(src, alt); poeEstado({ jan: 'img' }); };
$('#dx').onclick = () => volta(() => dg.close());
dg.addEventListener('cancel', e => { e.preventDefault(); volta(() => dg.close()); });

/* janelas: cada assunto abre por cima da pagina; o voltar do celular fecha */
const jans = $$('dialog.jn'), fechaJ = () => jans.forEach(j => { if (!j.open) return; $$('video', j).forEach(v => v.pause()); j.close(); });
const mostraJ = j => { fechaJ(); j.showModal(); j.scrollTop = 0; $('.fx', j)?.scrollTo(0, 0); };
const listaMat = () => { aba($('#t3')); $('.ab').scrollIntoView({ block: 'start', behavior: calmo ? 'auto' : 'smooth' }); };
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return; const id = a.getAttribute('href').slice(1), j = jans.find(x => x.id === id);
  if (j) { e.preventDefault(); const dentro = jans.some(x => x.open); mostraJ(j); try { history[dentro ? 'replaceState' : 'pushState']({ jan: id }, '', '#' + id); } catch {} }
  else if (id === 'lista') { e.preventDefault(); fechaJ(); try { history.replaceState(null, '', '#entrega'); } catch {} listaMat(); }
});
jans.forEach(j => {
  const f = () => volta(fechaJ);
  $('[data-x]', j).onclick = f; j.addEventListener('cancel', e => { if (e.target !== j) return; e.preventDefault(); f(); });
  j.addEventListener('pointerdown', e => { if (e.target !== j) return; const r = j.getBoundingClientRect(); if (e.clientY < r.top || e.clientX < r.left || e.clientX > r.right || e.clientY > r.bottom) f(); });
});
addEventListener('popstate', () => { if (dg.open) return dg.close(); const j = jans.find(x => '#' + x.id === location.hash); if (j) { if (!j.open) mostraJ(j); } else fechaJ(); });
{ const j = jans.find(x => '#' + x.id === location.hash); if (j) { try { history.replaceState(null, '', location.pathname); } catch {} mostraJ(j); poeEstado({ jan: j.id }, '#' + j.id); } }
const fala = x => ('Olá, Guilherme! Vi o site da VALENÇA e preciso de ' + x + '.').replace('preciso de regularizar', 'preciso regularizar').replace('preciso de organizar', 'preciso organizar').replace('preciso de o ', 'preciso do ');
$$('[data-m]').forEach(a => a.href = 'https://wa.me/5599982663558?text=' + encodeURIComponent(fala(a.dataset.m)));
$$('.gd button').forEach(b => b.onclick = () => { const i = $('img', b); amplia(i.getAttribute('src'), i.alt); });

/* caderno */
const PG = ['Capa', 'Como usar', 'Cada pedido e a resposta', 'A casa hoje', 'O que sai e o que entra', 'Nova planta', 'Vista de cima', 'Sem o telhado', 'Garagem', 'Sala de estar', 'Suíte', 'Jantar e cozinha', 'Quarto', 'Fundos', 'Telhado', 'Corte', 'Materiais da fachada', 'Armário da cozinha', 'Como o armário é feito', 'Portas e janelas', 'Ordem da obra', 'Contracapa'];
const N = PG.length, src = i => `cad/${String(i + 1).padStart(2, '0')}.webp`, liv = $('#liv'), TI = 12;
liv.innerHTML = `<div class="mio"><img class="pg" alt="" draggable="false"><div class="somb"></div></div><div class="fol" hidden></div><svg class="esp" viewBox="0 0 40 1160" preserveAspectRatio="none" aria-hidden="true">${Array.from({ length: 34 }, (_, i) => { const y = 12 + i * 34; return `<circle cx="29" cy="${y + 5}" r="5.2" fill="#2a2f45"/><path d="M29 ${y + 5}C20 ${y - 8} 4 ${y - 6} 4 ${y + 3}S18 ${y + 13} 27 ${y + 8}" fill="none" stroke="#14161f" stroke-width="4.4"/><path d="M24 ${y}C17 ${y - 5} 7 ${y - 4} 6 ${y + 2}" fill="none" stroke="#7f869c" stroke-width="1.4"/>`; }).join('')}</svg>`;
const mio = $('.mio', liv), base = $('.pg', liv), somb = $('.somb', liv), fol = $('.fol', liv), cap = $('#cap');
let at = 0, vira = null;
/* folha em tiras encaixadas: cada tira dobra um pouco mais que a anterior e o papel curva */
fol.innerHTML = (function tira(i) { return i === TI ? '' : `<div class="s" style="left:${i ? 100 : 0}%;width:${i ? 100 : 100 / TI}%"><u></u><u></u>${tira(i + 1)}</div>`; })(0);
const S = $$('.s', fol), F = S.map(s => s.children[0]);
F.forEach((u, i) => { u.style.backgroundSize = `${TI * 100}% 100%`; u.style.backgroundPosition = `${i / (TI - 1) * 100}% 0`; });
const carga = i => { if (i >= 0 && i < N) { const m = new Image(); m.src = src(i); } };
const pilha = () => { const r = Math.ceil((N - 1 - at) / 4), o = []; for (let i = 1; i <= r; i++) o.push(`${i * 1.6}px ${i * 1.6}px 0 ${i % 2 ? '#c9c5e0' : '#fff'}`); mio.style.setProperty('--pilha', o.join() || '0 0 0 #0000'); };
const dobra = a => { /* a: 0 fechada, 1 virada */
  const g = a * 180, c = Math.sin(a * Math.PI) * 62;
  S.forEach((s, i) => { const r = i ? -c / (TI - 1) * 1 : -(g - c * .5); s.style.transform = `rotateY(${r}deg)`; const ang = lim(g - c * .5 + c * i / (TI - 1), 0, 180); s.children[0].style.setProperty('--k', (Math.sin(ang * Math.PI / 180) * .2).toFixed(3)); s.children[1].style.setProperty('--k', (.04 + Math.sin(ang * Math.PI / 180) * .13).toFixed(3)); });
  somb.style.opacity = (.2 * (1 - a) * Math.min(1, a * 8)).toFixed(3);
  fol.style.opacity = a > .8 ? ((1 - a) / .2).toFixed(3) : 1;
};
const estado = () => {
  base.src = src(at); base.alt = `Página ${at + 1} do caderno: ${PG[at]}`; $('#pn').textContent = `Página ${at + 1} de ${N}`; cap.value = at;
  $('#ant').disabled = at === 0; $('#pro').disabled = at === N - 1; pilha(); carga(at + 1); carga(at + 2); carga(at - 1);
};
const comeca = d => {
  if (vira || at + d < 0 || at + d > N - 1) return false;
  const topo = d > 0 ? at : at - 1; F.forEach(u => u.style.backgroundImage = `url(${src(topo)})`);
  vira = { d, a: d > 0 ? 0 : 1 }; dobra(vira.a); fol.hidden = false; if (d > 0) base.src = src(at + 1); return true;
};
const termina = (ok, ms = 780) => {
  const v = vira; if (!v || v.solto) return; v.solto = true; const de = v.a, ate = (v.d > 0) === ok ? 1 : 0, dur = Math.max(160, ms * Math.abs(ate - de)), t0 = performance.now();
  const q = t => { const k = lim((t - t0) / dur, 0, 1), e = v.arr ? 1 - Math.pow(1 - k, 3) : k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; dobra(de + (ate - de) * e); if (k < 1) requestAnimationFrame(q); else { if (ok) at += v.d; estado(); const fim = () => { fol.hidden = true; somb.style.opacity = 0; vira = null; }; base.decode ? base.decode().then(fim, fim) : fim(); } };
  requestAnimationFrame(q);
};
const passa = d => { if (calmo) { if (at + d >= 0 && at + d < N && !vira) { at += d; estado(); } return; } if (comeca(d)) termina(true); };
PG.forEach((p, i) => { const o = document.createElement('option'); o.value = i; o.textContent = `${i + 1}. ${p}`; cap.append(o); });
cap.onchange = () => { if (vira) return; const n = +cap.value; if (Math.abs(n - at) === 1) return passa(n - at); at = n; estado(); };
$('#ant').onclick = () => passa(-1); $('#pro').onclick = () => passa(1); $('#amp').onclick = () => amplia(src(at), `Página ${at + 1}: ${PG[at]}`);
liv.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); passa(d); } };
let pega = null;
liv.addEventListener('pointerdown', e => { if (e.button || vira) return; pega = { x: e.clientX, y: e.clientY, t: performance.now(), m: false }; liv.setPointerCapture(e.pointerId); });
liv.addEventListener('pointermove', e => {
  if (!pega) return; const dx = e.clientX - pega.x, w = liv.clientWidth; pega.v = e.movementX;
  if (!pega.m) { if (Math.abs(dx) < 7) return; pega.m = true; if (calmo || !comeca(dx < 0 ? 1 : -1)) { pega.n = true; return; } vira.arr = true; }
  if (pega.n || !vira) return; vira.a = lim(vira.d > 0 ? -dx / (w * 1.15) : 1 - dx / (w * 1.15), 0, 1); dobra(vira.a);
});
const larga = e => {
  if (!pega) return; const p = pega; pega = null;
  if (!p.m) { if (e.type === 'pointerup') { const r = liv.getBoundingClientRect(); passa(e.clientX - r.left < r.width * .32 ? -1 : 1); } return; }
  if (p.n || !vira) return; const k = vira.d > 0 ? vira.a : 1 - vira.a, rap = Math.abs(p.v || 0) > 5 && Math.sign(p.v) === -vira.d; termina(k > .3 || rap);
};
liv.addEventListener('pointerup', larga); liv.addEventListener('pointercancel', larga);
estado();
/* a capa levanta um pouco quando o caderno aparece, para mostrar que vira */
if (!calmo) { const dica = new IntersectionObserver(es => { if (!es[0].isIntersecting) return; dica.disconnect(); setTimeout(() => { if (at || vira || !comeca(1)) return; const t0 = performance.now(), v = vira; const q = t => { if (vira !== v || v.arr) return; const k = (t - t0) / 1500; if (k >= 1) { base.src = src(at); fol.hidden = true; somb.style.opacity = 0; vira = null; return; } dobra(Math.sin(k * Math.PI) * .2); requestAnimationFrame(q); }; requestAnimationFrame(q); }, 500); }, { threshold: .6 }); dica.observe(liv); }

/* lista de materiais */
const PISO = [['Porcelanato amadeirado 20 × 120', 'Antiderrapante, a opção do projeto', '16 sacos de argamassa AC-III e 8 kg de rejunte'], ['Porcelanato 60 × 60', 'Acetinado externo, menos recortes', '16 sacos de argamassa AC-III e 8 kg de rejunte'], ['Cerâmica PEI 4', 'Antiderrapante, opção econômica', '10 sacos de argamassa AC-II']];
const lin = (tipo, nome, id, a, b, c) => { const l = document.createElement('label'), i = document.createElement('input'), s = document.createElement('span'), m = document.createElement('small'), e = document.createElement('em'); i.type = tipo; i.name = nome; i.id = id; s.textContent = a; m.textContent = b; s.append(m); e.textContent = c; l.append(i, s, e); return l; };
const piso = $('#piso'); PISO.forEach((p, i) => piso.append(lin('radio', 'piso', 'piso' + i, p[0], p[1], '23,5 m²')));
const contaP = () => { const i = $$('input', piso).findIndex(x => x.checked); $('#pres').textContent = `Junto com esse piso vão ${PISO[i][2]}.`; };
$('#piso0').checked = true; piso.onchange = contaP; contaP();
const MAT = [['Cimento CP II, 50 kg', 'Fundação, pilares, contrapiso e empena', '30 sacos'], ['Areia média lavada', 'Concreto e argamassas', '3 m³'], ['Brita 1', 'Pilares e sapatas', '1,5 m³'], ['Tijolo maciço', 'Plataforma da área gourmet', '1.170 un'], ['Tijolo de 8 furos', 'Bancadas, ilha e empena', '300 un'], ['Barra de aço 10 mm', 'Pilares', '6 barras'], ['Tubo 50 × 30 × 1,50 mm', 'Terças e treliças', '16 barras'], ['Parafuso autobrocante', 'Fixação das telhas', '200 un']];
const mat = $('#mat'); MAT.forEach((m, i) => mat.append(lin('checkbox', 'mat', 'mat' + i, ...m)));
const contaM = () => { const n = $$('input:checked', mat).length; $('#bi').style.width = n / MAT.length * 100 + '%'; $('#bt').textContent = `${n} de ${MAT.length} itens comprados`; };
$('#mat0').checked = $('#mat1').checked = true; mat.onchange = contaM; contaM();

/* orçamento pelo WhatsApp */
const OP = [['Construir', 'um projeto para construir'], ['Reformar', 'um projeto de reforma'], ['Regularizar', 'regularizar um imóvel'], ['Orçar uma obra', 'o orçamento de uma obra'], ['Organizar minha empresa', 'organizar os processos e documentos da minha empresa']];
const op = $('#op'), cid = $('#cid');
OP.forEach((o, i) => { const l = document.createElement('label'), r = document.createElement('input'), s = document.createElement('span'); r.type = 'radio'; r.name = 'op'; r.id = 'op' + i; r.value = i; s.textContent = o[0]; l.append(r, s); op.append(l); });
const msg = () => {
  const o = OP[$('#op input:checked')?.value], c = cid.value.trim();
  const t = `Olá, Guilherme! Vi o site da VALENÇA e preciso de ${o ? o[1] : 'um orçamento'}${c ? `. A cidade é ${c}` : ''}.`;
  $('#wa').href = 'https://wa.me/5599982663558?text=' + encodeURIComponent(t.replace('preciso de regularizar', 'preciso regularizar').replace('preciso de organizar', 'preciso organizar').replace('preciso de o ', 'preciso do '));
  $('#ms').textContent = 'Mensagem pronta: “' + decodeURIComponent($('#wa').href.split('text=')[1]) + '”';
};
op.onchange = cid.oninput = msg; $('#op0').checked = true; msg();
$('#fo').onsubmit = e => { e.preventDefault(); $('#wa').click(); };
}
