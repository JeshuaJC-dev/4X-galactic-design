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

s = open('src/shell.html', encoding='utf-8').read()
art_js = 'const ART=' + json.dumps(load_art(), separators=(',', ':')) + ';'
s = s.replace('/*ART*/', art_js)
s = s.replace('/*LOGIC*/', open('src/i18n.js', encoding='utf-8').read() + '\n' + open('src/parches.js', encoding='utf-8').read() + '\n/*LOGIC*/')
for k, f in [('/*LOGIC*/', 'src/logic.js'), ('/*META*/', 'src/meta.js'), ('/*UI*/', 'src/ui.js')]:
    s = s.replace(k, open(f, encoding='utf-8').read())
open('index.html', 'w', encoding='utf-8').write(s)
print(f'index.html generado ({os.path.getsize("index.html") // 1024} KB)')
