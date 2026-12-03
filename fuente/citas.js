/* ===== Citas, recordatorios, reposición de la sesión en vivo y brechas ===== */
const DIAS_REPO = 7;
const DIAS_N = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const MESES_N = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
function fechaLarga(f, h) {
  if (!f) return '';
  const [y, m, d] = f.split('-').map(Number), x = new Date(y, m - 1, d);
  return DIAS_N[x.getDay()] + ' ' + d + ' de ' + MESES_N[m - 1] + (h ? ', ' + h + ' h (hora de México)' : '');
}
function citaDe(d, k) {
  return k === 's'
    ? { k, t: 'Sesión en vivo', f: d.fechaSesion, h: d.horaSesion, min: 60, que: 'Videollamada de 60 minutos con el facilitador. Es obligatoria: ahí se hacen los módulos 2 y 3 en equipo.' }
    : { k, t: 'Reunión de entrega', f: d.fechaEntrega, h: d.horaEntrega, min: 45, que: 'Videollamada de 45 minutos con el dueño o socio: reporte, plan de 30 días, prueba de restauración y encuesta.' };
}
const enlaceVideoOk = d => /^https:\/\/[^\s]+$/i.test((d && d.enlaceVideo) || '');
function icsCita(d, k) {
  const c = citaDe(d, k), z = s => s.replace(/-/g, ''), h = (c.h || '09:00').replace(':', '') + '00';
  const fin = new Date(0); const [H, M] = (c.h || '09:00').split(':').map(Number); fin.setHours(H, M + c.min, 0, 0);
  const hf = String(fin.getHours()).padStart(2, '0') + String(fin.getMinutes()).padStart(2, '0') + '00';
  const desc = c.que + (enlaceVideoOk(d) ? '\\nEnlace: ' + d.enlaceVideo : '');
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Equipo DELTA//Ciber Resiliencia//ES', 'CALSCALE:GREGORIAN', 'BEGIN:VEVENT', 'UID:' + d.id + '-' + k + '@equipo-delta', 'DTSTAMP:' + z(hoy()) + 'T000000', 'DTSTART:' + z(c.f) + 'T' + h, 'DTEND:' + z(c.f) + 'T' + hf,
    'SUMMARY:' + c.t + ' · Ciber Resiliencia', 'DESCRIPTION:' + desc, enlaceVideoOk(d) ? 'URL:' + d.enlaceVideo : '', 'BEGIN:VALARM', 'TRIGGER:-PT1H', 'ACTION:DISPLAY', 'DESCRIPTION:' + c.t + ' en una hora', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].filter(Boolean).join('\r\n');
}
/* Reposición: quien no se conectó tiene 7 días naturales después de la sesión */
const repoLimite = d => d && d.fechaSesion ? sumaDias(d.fechaSesion, DIAS_REPO) : null;
const sesionHecha = p => !!((p.avance || [])[3] && (p.avance || [])[5]);
function repoEstado(d, p) {
  if (!d || !d.fechaSesion || hoy() < d.fechaSesion) return 'na';
  if (sesionHecha(p)) return 'ok';
  return hoy() <= repoLimite(d) ? 'pend' : 'venc';
}
const repoTxt = (d, p) => { const e = repoEstado(d, p); return e === 'ok' ? '✓ Hecha' : e === 'pend' ? 'Por reponer · vence ' + fechaMx(repoLimite(d)) : e === 'venc' ? 'Reposición vencida (' + fechaMx(repoLimite(d)) + ')' : '—'; };

function citaCard(d, p) {
  const cs = ['s', 'e'].map(k => citaDe(d, k)).filter(c => c.f);
  if (!cs.length) return '';
  const e = repoEstado(d, p);
  return `<section class="card citas" aria-labelledby="h-citas"><h2 id="h-citas">Tus citas</h2>
    ${cs.map(c => `<div class="cita"><div><b>${c.t}</b><span>${fechaLarga(c.f, c.h)}</span><small>${c.que}</small></div><div class="row">${enlaceVideoOk(d) ? `<a class="btn p sm" href="${esc(d.enlaceVideo)}" target="_blank" rel="noopener">Unirme a la videollamada</a>` : ''}<button class="btn sm" data-a="icscita" data-v="${c.k}">Agregar al calendario</button></div></div>`).join('')}
    <div class="fb ${e === 'venc' ? 'mal' : e === 'ok' ? 'bien' : ''}"><b>¿No pudiste conectarte a la sesión en vivo?</b> Tienes ${DIAS_REPO} días después de la fecha (hasta el ${fechaMx(repoLimite(d))}) para hacer por tu cuenta los módulos 2 y 3 aquí en la app, y un repaso de 15 minutos con el facilitador. Avisa al Equipo DELTA para agendarlo. ${e === 'ok' ? '<b>Tu sesión ya está hecha.</b>' : e === 'pend' ? '<b>Todavía estás a tiempo.</b>' : e === 'venc' ? '<b>El plazo ya pasó; avisa al Equipo DELTA.</b>' : ''}</div></section>`;
}
function recordatorios(d) {
  if (!d.fechaSesion) return '';
  const lnk = enlaceVideoOk(d) ? '\nEnlace: ' + d.enlaceVideo : '';
  const cuando = fechaLarga(d.fechaSesion, d.horaSesion);
  const msgs = [
    ['3 días antes', `Hola. Te recordamos que el ${cuando} es la sesión en vivo de ciberseguridad (60 min, por videollamada). Es obligatoria. Antes, entra a la app, haz la autoevaluación, el quiz inicial y el Módulo 1 (unos 30 min).${lnk}\nSi no puedes conectarte, avísanos: tienes ${DIAS_REPO} días para reponerla.`],
    ['1 día antes', `Mañana es la sesión en vivo: ${cuando}. Ten a la mano tu celular o computadora con cámara y micrófono. ¿Ya hiciste el quiz inicial y el Módulo 1?${lnk}`],
    ['1 hora antes', `En una hora empieza la sesión en vivo (${d.horaSesion || 'hora indicada'}).${lnk}\nTe esperamos. Si no puedes conectarte, avísanos hoy mismo.`]
  ];
  return `<details class="recs"><summary>Recordatorios para el personal (WhatsApp)</summary><p class="mini">La app no manda notificaciones: copia el mensaje y envíalo tú, en la fecha que dice cada uno.</p>${msgs.map(m => `<div class="rec"><div><b>${m[0]}</b><p>${esc(m[1]).replace(/\n/g, '<br>')}</p></div><button class="btn sm" data-a="copiart" data-v="${esc(m[1])}">Copiar</button></div>`).join('')}</details>`;
}

/* ---------- Brechas por módulo (quiz inicial → final) ---------- */
function brechas(p) {
  const f = z => { const o = {}; if (!z) return o; forma(z).forEach((q, i) => { o[q.m] = o[q.m] || { n: 0, ok: 0 }; o[q.m].n++; if (z.resp[i] === q.c) o[q.m].ok++; }); return o; };
  const a = f(p.quizInicial), b = f(p.quizFinal);
  return MODS_ORD.filter(m => (b[m.n] || a[m.n])).map(m => ({ m, a: a[m.n], b: b[m.n], falla: b[m.n] ? b[m.n].n - b[m.n].ok : 0 }));
}
const TEMAS_INT = ['Fraude', 'Accesos', 'Equipos', 'IA'];
function vBrechas(p) {
  if (!p.quizFinal) return '';
  const br = brechas(p), pend = br.filter(x => x.falla > 0).sort((x, y) => y.falla - x.falla);
  const m = p.meta || {}, ints = m.intereses || [];
  const caps = CAPSULAS.filter(c => !(p.caps || {})[c.id]).sort((x, y) => (ints.includes(y.tema) ? 1 : 0) - (ints.includes(x.tema) ? 1 : 0)).slice(0, 4);
  return `<section class="card brechas" aria-labelledby="h-brechas"><h2 id="h-brechas">Tus brechas y qué sigue</h2>
    <p class="mini">Aciertos por módulo, del quiz inicial al final. Es para que tú sepas dónde reforzar.</p>
    <div class="scroll"><table class="t det num"><thead><tr><th>Módulo</th><th>Inicial</th><th>Final</th><th></th></tr></thead><tbody>${br.map(x => `<tr><th>${dn(x.m.n)}. ${esc(corto(x.m.titulo, 48))}</th><td>${x.a ? x.a.ok + ' de ' + x.a.n : '—'}</td><td>${x.b ? x.b.ok + ' de ' + x.b.n : '—'}</td><td>${x.falla > 0 ? `<button class="btn sm" data-a="mod" data-v="${x.m.n}">Repasar</button>` : '<span class="ok-t">✓</span>'}</td></tr>`).join('')}</tbody></table></div>
    <h3>Qué sigue</h3>${pend.length ? `<ol class="lista">${pend.map(x => `<li>Repasa el <b>Módulo ${dn(x.m.n)}</b>: fallaste ${x.falla} en el quiz final.</li>`).join('')}</ol>` : '<p>No tuviste fallas en el quiz final. Sigue con los retos de repaso y las cápsulas.</p>'}
    <h3>Temas que te interesan</h3><div class="habs">${TEMAS_INT.map(t => `<label class="chk"><input type="checkbox" data-int="${t}" ${ints.includes(t) ? 'checked' : ''}><span>${t}</span></label>`).join('')}</div>
    ${caps.length ? `<p class="mini">Cápsulas sugeridas${ints.length ? ' según tus temas' : ''}:</p><div class="caps">${caps.map(c => `<button class="capb" data-a="cap" data-v="${c.id}"><span class="eyebrow">${c.tema}</span><b>${c.titulo}</b><em>${c.min} min</em></button>`).join('')}</div>` : ''}
    <p class="mini">Para temas que van más allá del piloto, pídele al titular o al Equipo DELTA el siguiente programa de capacitación.</p></section>`;
}

/* Banner al final de cada módulo: recuerda lo obligatorio (no manda nada, solo se ve en la app) */
function bannerRecordatorio(d, p) {
  const ss = d && d.fechaSesion ? `La <b>sesión en vivo</b> es el ${fechaLarga(d.fechaSesion, d.horaSesion)}.` : 'La <b>sesión en vivo</b> (60 min) es obligatoria; el Equipo DELTA te dirá la fecha.';
  const ex = d && d.fechaEntrega ? ` El <b>examen final</b> es por Zoom con el facilitador, antes del ${fechaMx(d.fechaEntrega)}.` : ' El <b>examen final</b> es por Zoom con el facilitador, con la cámara encendida.';
  const rep = d && d.fechaSesion ? ` Si no te conectas, tienes hasta el ${fechaMx(repoLimite(d))} para reponerla.` : ` Si no te conectas, tienes ${DIAS_REPO} días después para reponerla.`;
  return `<aside class="banner-rec" role="note"><b>Recuerda lo obligatorio.</b> ${ss}${ex}${rep}${d && enlaceVideoOk(d) ? ` <a href="${esc(d.enlaceVideo)}" target="_blank" rel="noopener">Abrir Zoom</a>` : ''}</aside>`;
}
