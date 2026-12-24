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

# src/orden.json dice qué archivos van en cada marcador de shell.html y en qué orden (comparten un mismo ámbito)
with open('src/orden.json', encoding='utf-8') as fp:
    orden = json.load(fp)
s = read_text('src/shell.html')
s = s.replace('/*ART*/', 'const ART=' + json.dumps(load_art(), separators=(',', ':')) + ';')
for marca, archivos in orden.items():
    s = s.replace(f'/*{marca}*/', '\n'.join(read_text('src/' + f) for f in archivos))
with open('index.html', 'w', encoding='utf-8') as fp:
    fp.write(s)
print(f'index.html generado ({os.path.getsize("index.html") // 1024} KB)')
