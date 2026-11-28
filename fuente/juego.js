/* ===== Gamificación: puntos, sellos (insignias) y celebración. Todo se calcula con lo que ya guarda la app. ===== */
const _rEj = (p, k) => (p.ej && p.ej[k] && p.ej[k].r) || [];
const _aciertos = (p, k) => _rEj(p, k).filter((v, i) => v != null && ITEMS[k] && ITEMS[k][i] && v === ITEMS[k][i].c).length;
const SELLOS = [
  { id: 'folio', t: 'Primer folio', g: 'folio', d: 'Contestaste el quiz inicial.', ok: p => !!p.quizInicial },
  { id: 'ojo', t: 'Ojo de auditor', g: 'ojo', d: 'Clasificaste bien 11 o más mensajes en el simulador del Módulo 1.', ok: (p, st) => st.ph.ok >= 11 },
  { id: 'calma', t: 'Sangre fría', g: 'reloj', d: 'Tomaste casi todas las decisiones correctas en el simulacro de ransomware.', ok: (p, st) => st.rs.completo && st.rs.ok >= ITEMS.rs.length - 1 },
  { id: 'tachon', t: 'Tachón perfecto', g: 'tachon', d: 'Anonimizaste todos los datos sensibles sin tachar de más.', ok: (p, st) => !!st.an && st.an.ok === st.an.n && st.an.sobra === 0 },
  { id: 'criterio', t: 'IA con criterio', g: 'chat', d: 'Acertaste 8 o más casos de "así sí o así no" con la IA.', ok: (p, st) => st.ej8.ok >= 8 },
  { id: 'sello', t: 'Sin sello no hay factura', g: 'sello', d: 'Seguiste el mejor camino en el simulador «Un día sin sello».', ok: p => _aciertos(p, 'sello') === ITEMS.sello.length },
  { id: 'ruta', t: 'Ruta completa', g: 'bandera', d: 'Terminaste la ruta mínima de la capacitación.', ok: p => MINIMA.every(x => pasoHecho(p, x)) },
  { id: 'mejora', t: 'Salto de 20', g: 'sube', d: 'Mejoraste 20 puntos o más del quiz inicial al final.', ok: p => !!(p.quizInicial && p.quizFinal && p.quizFinal.pct - p.quizInicial.pct >= 20) },
  { id: 'explora', t: 'Explorador', g: 'brujula', d: 'Completaste los cuatro módulos complementarios.', ok: p => COMPL.every(x => pasoHecho(p, x)) },
  { id: 'memoria', t: 'Buena memoria', g: 'calendario', d: 'Hiciste el reto de repaso de los 7 días.', ok: p => retoHecho(p, 0) },
  { id: 'lector', t: 'Lector de biblioteca', g: 'libro', d: 'Leíste 4 cápsulas de la biblioteca.', ok: p => capsLeidas(p) >= 4 }
];
function sellosDe(p) { if (!p) return []; const st = stPersona(p); return SELLOS.filter(s => { try { return !!s.ok(p, st); } catch (e) { return false; } }).map(s => s.id); }
const PUNTOS = { quizInicial: 50, quizFinal: 50, modulo: 100, sello: 50, reto: 40, capsula: 20, habitos: 30, confianza: 10 };
function puntosDe(p) {
  if (!p) return { total: 0, partes: [] };
  const av = (p.avance || []).filter(Boolean).length, ss = sellosDe(p).length, rt = (p.retos || []).length, cp = capsLeidas(p), hb = p.meta && p.meta.habitos && p.meta.habitos.length ? 1 : 0, cf = ['pre', 'post'].filter(k => p.conf && p.conf[k]).length;
  const partes = [
    ['Quiz inicial', p.quizInicial ? PUNTOS.quizInicial : 0],
    ['Quiz final', p.quizFinal ? PUNTOS.quizFinal + Math.round(p.quizFinal.pct / 2) : 0],
    ['Módulos completados (' + av + ')', av * PUNTOS.modulo],
    ['Sellos (' + ss + ')', ss * PUNTOS.sello],
    ['Retos de repaso (' + rt + ')', rt * PUNTOS.reto],
    ['Cápsulas leídas (' + cp + ')', cp * PUNTOS.capsula],
    ['Hábitos elegidos', hb * PUNTOS.habitos],
    ['Autoevaluaciones (' + cf + ')', cf * PUNTOS.confianza]
  ];
  return { total: partes.reduce((a, x) => a + x[1], 0), partes };
}
const GIROS = [-8, 6, -4, 9, -11, 3, -6, 7, -2, 10, -9];
function libretaHTML(p, compacta) {
  const ya = sellosDe(p);
  return `<div class="libreta ${compacta ? 'compacta' : ''}">${SELLOS.map((s, i) => { const ok = ya.includes(s.id); return `<div class="sello ${ok ? 'ok' : ''}" title="${esc(s.t + ': ' + s.d)}">${selloSVG(s, ok, GIROS[i % GIROS.length])}${compacta ? '' : `<b>${esc(s.t)}</b><small>${ok ? esc(s.d) : 'Por ganar: ' + esc(s.d.charAt(0).toLowerCase() + s.d.slice(1))}</small>`}</div>`; }).join('')}</div>`;
}
const estrella = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.7 6.3.9-4.6 4.4 1.1 6.3L12 17.1l-5.6 3 1.1-6.3L2.9 9.4l6.3-.9z" fill="currentColor"/></svg>`;
function chipPuntos(p) { const pt = puntosDe(p).total, nv = nivel(p).act; return `<a class="pts" href="#aprender" title="Tus puntos y tu nivel">${estrella}<b>${pt}</b><span>pts · nivel ${nv.n}</span></a>`; }

/* Portada del participante */
function heroParticipante(d, p) {
  const nv = nivel(p), pt = puntosDe(p).total, ya = sellosDe(p).length, hechos = MINIMA.filter(x => pasoHecho(p, x)).length, total = MINIMA.length;
  const reqs = nv.sig ? nv.sig.req : [], cumpl = reqs.filter(r => r[1]).length, pctNivel = nv.sig ? cumpl / reqs.length * 100 : 100;
  const minRest = MINIMA.filter(x => !pasoHecho(p, x)).reduce((a, x) => a + pasoMin(x), 0);
  return `<section class="portada"><div class="portada-tx">
      <p class="saludo">${esc(d.nombre)}</p><h1>Hola, ${esc(p.alias)}</h1>
      <div class="marcador">
        <div class="m-item"><span class="m-n">${pt}</span><span class="m-l">puntos</span></div>
        <div class="m-item"><span class="m-n">${ya}<small>/${SELLOS.length}</small></span><span class="m-l">sellos</span></div>
        <div class="m-item"><span class="m-n">${hechos}<small>/${total}</small></span><span class="m-l">ruta mínima</span></div>
      </div>
      <div class="nivelbar"><div class="nb-top"><span class="nb-badge">Nivel ${nv.act.n}</span><b>${nv.act.t}</b>${nv.sig ? `<span class="nb-sig">Siguiente: ${nv.sig.t}</span>` : '<span class="nb-sig">Nivel máximo</span>'}</div>
        <div class="xpbar" role="progressbar" aria-valuenow="${Math.round(pctNivel)}" aria-valuemin="0" aria-valuemax="100" aria-label="Avance hacia el siguiente nivel"><i style="width:${pctNivel}%"></i></div>
        <small>${nv.sig ? `${cumpl} de ${reqs.length} requisitos para subir de nivel` : 'Ya puedes orientar a tus compañeros'}${hechos < total ? ' · te faltan unos ' + minRest + ' min de la ruta mínima' : ''} · <button class="lnk" data-a="pid" data-v="">No soy ${esc(p.alias)}</button></small></div>
    </div><div class="portada-il">${ILUS.hero}</div></section>`;
}
function heroBienvenida(titulo, texto) {
  return `<section class="portada bienvenida"><div class="portada-tx"><p class="saludo">Piloto para despachos contables</p><h1>${titulo}</h1><p class="lead">${texto}</p>
    <ul class="promesas"><li>${estrella}Gana puntos y sellos en cada paso</li><li>${estrella}Simuladores con casos de despachos reales</li><li>${estrella}Sin datos de tus clientes</li></ul></div><div class="portada-il">${ILUS.hero}</div></section>`;
}
function libretaResumen(p) {
  const ya = sellosDe(p).length;
  return `<section class="card libreta-card"><div class="row between"><div><h2>Tu libreta de sellos</h2><p class="nota">${ya ? `Llevas ${ya} de ${SELLOS.length}. Cada sello suma ${PUNTOS.sello} puntos.` : `Gana tu primer sello contestando el quiz inicial. Cada sello suma ${PUNTOS.sello} puntos.`}</p></div><a class="btn sm" href="#aprender">Ver la libreta</a></div>${libretaHTML(p, true)}</section>`;
}

/* Celebración: un solo momento, cuando se gana un sello */
let _celebrando = false;
function revisarSellos() {
  try {
    if (S.ui.modo !== 'despacho') return; const p = P(); if (!p) return;
    const ya = sellosDe(p), vistos = p.sellosVistos || (p.sellosVistos = []), nuevos = ya.filter(id => !vistos.includes(id));
    if (!nuevos.length || _celebrando) return;
    nuevos.forEach(id => vistos.push(id)); save();
    const s = SELLOS.find(x => x.id === nuevos[nuevos.length - 1]);
    const el = document.getElementById('celebra'); if (!el) return;
    _celebrando = true;
    el.innerHTML = `<div class="cel-card" role="status"><div class="cel-sello">${selloSVG(s, true, -8)}</div><div><b>${nuevos.length > 1 ? '¡' + nuevos.length + ' sellos nuevos!' : '¡Sello nuevo!'}</b><span>${esc(s.t)} · +${PUNTOS.sello * nuevos.length} puntos</span><a href="#aprender" data-a="celcerrar">Ver mi libreta</a></div><button class="cel-x" data-a="celcerrar" aria-label="Cerrar">×</button></div>`;
    el.className = 'on';
    clearTimeout(revisarSellos._t); revisarSellos._t = setTimeout(() => { el.className = ''; _celebrando = false; }, 5200);
  } catch (e) {}
}
