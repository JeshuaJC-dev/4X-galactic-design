# Junta src/ y assets/ en index.html: python3 build.py
import base64, json, os

def load_art():
    art = {}
    if not os.path.isdir('assets'):
        return art
    files = sorted(os.listdir('assets'))
    # Preferir .webp; usar .png solo si no existe el .webp correspondiente
    picked = {}
    for f in files:
        stem, ext = os.path.splitext(f)
        ext = ext.lower()
        if ext == '.webp':
            picked[stem] = (f, 'image/webp')
        elif ext == '.png' and stem not in picked:
            picked[stem] = (f, 'image/png')
    for stem, (f, mime) in sorted(picked.items()):
        with open(os.path.join('assets', f), 'rb') as fp:
            b64 = base64.b64encode(fp.read()).decode('ascii')
        art[stem] = f'data:{mime};base64,{b64}'
    return art

def read_text(path):
    with open(path, encoding='utf-8') as fp:
        return fp.read()

ui_files = ['ui-base.js', 'ui-caras.js', 'ui-lideres.js', 'ui-paneles.js', 'ui-ciencia.js', 'ui-flotas.js', 'ui-precursores.js', 'ui-situaciones.js', 'ui-companias.js', 'ui-deudas.js', 'ui-megaproyectos.js', 'ui-acciones.js', 'ui-mapa.js', 'ui-portada.js', 'ui-inicio.js', 'ui-batalla.js', 'ui-desembarco.js']
s = read_text('src/shell.html')
art_js = 'const ART=' + json.dumps(load_art(), separators=(',', ':')) + ';'
s = s.replace('/*ART*/', art_js)
s = s.replace('/*LOGIC*/', read_text('src/i18n.js') + '\n' + read_text('src/parches.js') + '\n' + read_text('src/logic.js'))
s = s.replace('/*META*/', read_text('src/meta.js') + '\n' + read_text('src/sucesos.js') + '\n' + read_text('src/federaciones.js') + '\n' + read_text('src/flotas.js') + '\n' + read_text('src/precursores.js') + '\n' + read_text('src/situaciones.js') + '\n' + read_text('src/companias.js') + '\n' + read_text('src/deudas.js') + '\n' + read_text('src/megaproyectos.js') + '\n' + read_text('src/lideres.js') + '\n' + read_text('src/desembarco.js'))
s = s.replace('/*UI*/', '\n'.join(read_text('src/' + f) for f in ui_files))
with open('index.html', 'w', encoding='utf-8') as fp:
    fp.write(s)
print(f'index.html generado ({os.path.getsize("index.html") // 1024} KB)')
