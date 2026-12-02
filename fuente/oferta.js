/* ===== Oferta de respaldo y escalera de venta (precios de referencia, consultados el 1 dic 2026) =====
   Datos tomados de «Consideraciones para el proyecto» y de «Instrucciones para la app». No son una cotización:
   el partner da el precio final. Solo el nivel 1 de la escalera lleva precio de referencia. */
const FX = 19.6598; // MXN por USD, Banxico, 1 dic 2026
const REF = {
  apex: { usd: 1440, mxn: 28310, mes: 2359, mxn20: 56620, url: 'https://aws.amazon.com/marketplace/pp/prodview-c65a5f44edhp2' },
  me5024: { mxn: 252077, url: 'https://ventacomputadoras.com.mx/producto/dell-powervault-me5024-10gb-iscsi-base-t-arreglo-de-almacenamiento-con-controladores-duales-y-sas/' },
  dd: { usd: 24386, mxn: 479424, url: 'https://icgintl.com/dell-emc-powerprotect-data-domain-price-calculator' },
  total: 731501,
  multa: { min: 2050, max: 25360, esc: [202000, 989800], url1: 'https://praxiumconsultores.com/blog/multas-del-sat-2026-montos-actualizados', url2: 'https://www.excelsior.com.mx/finanzas/sat-cuanto-es-multa-por-no-presentar-declaracion-anual-2026' },
  banxico: 'https://www.banxico.org.mx/tipcamb/tipCamMIAction.do?idioma=sp'
};
const aL = (u, t) => `<a href="${u}" target="_blank" rel="noopener noreferrer">${t}<span class="sr"> (abre en otra pestaña)</span></a>`;
const PIE_REF = 'Precio de referencia de fuentes públicas, consultado el 1 dic 2026. El partner da la cotización final.';
const TXT_CSC = 'El partner puede hacer una demostración en el Customer Solution Center de Dell en la Ciudad de México (Torre Mayor).';
const TXT_ACAD = 'Proyecto académico, sin respaldo de Dell.';
const FRASE_EQUIPO = 'Los equipos Dell Pro incluyen protección en el procesador y el BIOS (SafeBIOS, SafeID, Hardware Shield y Memory Guard, según el modelo).';

/* Paso 4 de la capacitación (calculadora «Un día sin operar»): costo de prevenir vs. costo de recuperarse */
function prevenirVsRecuperarHTML() {
  return `<section class="card pvr" aria-labelledby="h-pvr"><h3 id="h-pvr" class="parte">Costo de prevenir vs. costo de recuperarse</h3>
    <div class="pvr-w"><table class="t pvr-t"><thead><tr><th scope="col"><span class="sr">Concepto</span></th><th scope="col">Prevenir</th><th scope="col">Recuperarse</th></tr></thead><tbody>
      <tr><th scope="row">Qué es</th><td data-l="Prevenir">Respaldo de Microsoft 365 y equipos con APEX Backup Services, 10 personas.</td><td data-l="Recuperarse">Perder los datos en el cierre fiscal y no presentar declaraciones a tiempo.</td></tr>
      <tr><th scope="row">Costo</th><td data-l="Prevenir">USD 1,440 al año ≈ <b>${mxn(REF.apex.mxn)} al año</b> (${mxn(REF.apex.mes)} al mes). Para 20 personas, si el precio escala por persona: ≈ ${mxn(REF.apex.mxn20)} al año.</td><td data-l="Recuperarse">Multa de <b>${mxn(REF.multa.min)} a ${mxn(REF.multa.max)}</b> por declaración no presentada. Escenario de 20 clientes: <b>${mxn(REF.multa.esc[0])} a ${mxn(REF.multa.esc[1])}</b> en multas.</td></tr>
      <tr><th scope="row">Fuente</th><td data-l="Prevenir">${aL(REF.apex.url, 'AWS Marketplace, vendido por Dell')} y ${aL(REF.banxico, 'Banxico')} (${FX} MXN por USD).</td><td data-l="Recuperarse">${aL(REF.multa.url1, 'Praxium, montos 2026')} (CFF art. 82) y ${aL(REF.multa.url2, 'Excélsior')}.</td></tr></tbody></table></div>
    <ul class="mini">
      <li>El escenario de 20 clientes es un supuesto del equipo: una declaración no presentada y un envío de contabilidad electrónica (de $8,050 a $24,130) por cliente.</li>
      <li>Dato regional: un incidente en una PyME de América Latina cuesta en promedio USD 93,000 a 155,000 (≈ $1.8 a $3.0 millones MXN). Fuente: Kaspersky, citado por ${aL('https://mediapyme.substack.com/p/las-perdidas-por-hackeos-a-pymes', 'Media Pyme')}. Es un dato de 2020.</li></ul>
    <p class="mini">Precios de referencia de fuentes públicas, consultados el 1 dic 2026. No son una cotización. Los montos de multas fueron revisados con un contador (declaración no presentada para 2026; buzón tributario, vigente desde el 1 de enero de 2027).</p></section>`;
}

/* Pantalla de oportunidad Dell (vista del Equipo DELTA): paquetes, escalera de venta y pendientes */
function paquetesDellHTML() {
  return `<section class="card" aria-labelledby="h-paq"><h2 id="h-paq">Paquetes de respaldo</h2>
    <div class="grid2 paq2">
      <div class="paq-c basico"><span class="pill ok">Básico</span><h3>APEX Backup Services</h3>
        <ul><li>Respaldo en la nube por suscripción, sin comprar equipo.</li><li>Cubre Microsoft 365, laptops y equipos.</li></ul>
        <p class="precio">${mxn(REF.apex.mxn)} <small>MXN al año</small></p><p class="mini">Precio de referencia, 10 personas: USD 1,440 al año (Microsoft 365 USD 480 + equipos USD 960), contrato de 12 meses. Fuente: ${aL(REF.apex.url, 'AWS Marketplace, vendido por Dell')}. Consultado el 1 dic 2026.</p></div>
      <div class="paq-c robusto"><span class="pill">Robusto</span><h3>PowerVault ME5024 + PowerProtect Data Domain</h3>
        <ul><li>Para despachos grandes, de 15 a 20 personas con servidor propio.</li><li>PowerVault ME5024: ${mxn(REF.me5024.mxn)} MXN sin IVA. Fuente: ${aL(REF.me5024.url, 'Venta Computadoras')}.</li><li>PowerProtect Data Domain, hasta 1 TB, 3 años de soporte: USD 24,386 ≈ ${mxn(REF.dd.mxn)} MXN. Fuente: ${aL(REF.dd.url, 'Calculadora ICG')}.</li></ul>
        <p class="precio">${mxn(REF.total)} <small>MXN sin IVA, total de referencia</small></p><p class="mini">Consultado el 1 dic 2026.</p></div></div>
    <p class="nota">${PIE_REF}</p><p class="nota">${TXT_CSC}</p><p class="nota"><b>${TXT_ACAD}</b></p>
    <details><summary>Lo que no se confirmó (no lo presentes como hecho)</summary><ul class="mini">
      <li>Dell no publica el precio de APEX en sus páginas. El de AWS Marketplace es de contrato a 12 meses.</li>
      <li>No hay periodo de retención ni mínimo de compra confirmados.</li>
      <li>ICG no dice si su precio incluye impuestos.</li>
      <li>En México el partner puede cotizar distinto.</li></ul></details></section>`;
}
function escaleraDellHTML() {
  const fila = (n, t, q, p) => `<tr><th scope="row">${n}. ${t}</th><td>${q}</td><td>${p}</td></tr>`;
  const cot = 'El partner cotiza.';
  return `<section class="card" aria-labelledby="h-esc"><h2 id="h-esc">Escalera de venta</h2>
    <p class="lead">Cuatro niveles, de menos a más inversión. Solo el nivel 1 lleva precio de referencia: Dell no publica precio de los demás.</p>
    <div class="scroll" tabindex="0" role="region" aria-label="Tabla: escalera de venta"><table class="t esc"><thead><tr><th scope="col">Nivel</th><th scope="col">Qué es</th><th scope="col">Precio</th></tr></thead><tbody>
      ${fila(1, 'Básico', 'Respaldo con APEX Backup Services.', `Referencia, 10 personas: ≈ ${mxn(REF.apex.mxn)} MXN al año.`)}
      ${fila(2, 'Equipos con seguridad integrada', 'Dell Pro con procesadores seguros.', cot)}
      ${fila(3, 'Dell Trusted Workspace', 'Conjunto de seguridad para equipos.', cot)}
      ${fila(4, 'MDR <small>(nivel a futuro)</small>', 'Monitoreo continuo para despachos que crecen.', cot)}</tbody></table></div>
    <p class="nota"><b>MDR no se promete en el piloto.</b> La hoja técnica de Dell lo dirige a organizaciones con 50 o más equipos, y nuestros despachos tienen de 2 a 20 personas. Nuestro servicio no es respuesta a ataques; MDR incluye respuesta a incidentes, así que se presenta solo como opción de otro proveedor.</p>
    <p class="nota">${FRASE_EQUIPO}</p>
    <p class="nota">Precio de referencia de fuentes públicas, consultado el 1 dic 2026, solo para el nivel 1. En los demás niveles el partner cotiza.</p>
    <details><summary>Preguntas para la entrevista con el partner Gold o superior</summary><ol>
      <li>¿Cuánto cuesta por equipo el MDR y Dell Trusted Workspace?</li><li>¿Qué margen te queda en cada uno?</li><li>¿Lo venderías a despachos de menos de 20 personas?</li><li>¿Qué software de Trusted Workspace viene con cada equipo Dell Pro y cuál se compra aparte?</li></ol></details>
    <p class="mini">Fuentes (consultadas el 1 dic 2026): ${aL('https://dell.com/en-us/lp/dt/managed-detection-response', 'Dell, MDR')}, ${aL('https://www.delltechnologies.com/en-us/collaterals/unauth/data-sheets/services/managed-detection-and-response-datasheet.pdf', 'hoja técnica de MDR')}, ${aL('https://www.dell.com/en-us/lp/intel-vpro-platform', 'Dell, Intel vPro')}, ${aL('https://www.delltechnologies.com/asset/es-mx/products/laptops-and-2-in-1s/briefs-summaries/dell-pro-laptops-family-brochure.pdf', 'folleto Dell Pro')} y ${aL('https://www.delltechnologies.com/asset/es-es/products/security/industry-market/achieving-pervasive-security-above-and-below-the-os-whitepaper.pdf', 'whitepaper de Trusted Workspace')}.</p></section>`;
}
/* Por despacho: aparece solo si el diagnóstico detectó equipos sin soporte o con Windows 10 (categoría RENOV) */
const seguridadEquipoHTML = ops => ops.some(h => h.d === 'RENOV') ? `<h3>Seguridad en el equipo</h3><p>Renovar con equipos con seguridad integrada. El partner cotiza.</p><p class="mini">${FRASE_EQUIPO}</p>` : '';
