import pathlib
d = pathlib.Path(__file__).parent
import base64, sys
TEMA = (sys.argv[1] if len(sys.argv) > 1 else 'a')
SALIDA = (sys.argv[2] if len(sys.argv) > 2 else 'index.html')
b64 = lambda n: base64.b64encode((d / n).read_bytes()).decode()
fuente = base64.b64encode((d / 'titulos.woff2').read_bytes()).decode()
css = "@font-face{font-family:'Bricolage';src:url(data:font/woff2;base64," + fuente + ") format('woff2');font-weight:200 800;font-display:swap}\n" + (d / 'style.css').read_text(encoding='utf-8')
if TEMA != 'l':
    css = ("@font-face{font-family:'Archivo';src:url(data:font/woff2;base64," + b64('archivo.woff2') + ") format('woff2');font-weight:100 900;font-stretch:62% 125%;font-display:swap}\n"
           "@font-face{font-family:'JetBrains';src:url(data:font/woff2;base64," + b64('mono.woff2') + ") format('woff2');font-weight:700;font-display:swap}\n" + css + "\n" + (d / 'tecno.css').read_text(encoding='utf-8'))
js = '\n'.join((d / f).read_text(encoding='utf-8') for f in ['content.js', 'fiscal_contenido.js', 'core.js', 'ilustraciones.js', 'views.js', 'aprendizaje.js', 'citas.js', 'fiscal.js', 'simulaciones.js', 'oferta.js', 'resultados.js', 'juego.js', 'main.js'])
assert '</script' not in js
FUENTES_WEB = '' if TEMA != 'l' else '<link rel="preconnect" href="https://fonts.googleapis.com">\n<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet">\n'
html = f'''<!DOCTYPE html>
<html lang="es-MX" data-tema="{TEMA}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Ciber Resiliencia como Servicio</title>
<meta name="theme-color" content="{ {'a': '#3d3bd4', 'b': '#0f7668'}.get(TEMA, '#1d6b57') }">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Ciber DELTA">
{FUENTES_WEB}<style>
{css}
</style>
</head>
<body>
<div id="app"></div>
<div id="print-area"></div>
<div id="toast" role="status" aria-live="polite"></div>
<div id="modal"></div>
<div id="celebra" aria-live="polite"></div>
<script>
window.TEMA = '{TEMA}';
{js}
</script>
</body>
</html>
'''
out = d / 'dist'
out.mkdir(exist_ok=True)
(out / SALIDA).write_text(html, encoding='utf-8')
print(len(html), 'bytes')
