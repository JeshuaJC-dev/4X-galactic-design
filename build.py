# Junta src/ en index.html: python3 build.py
s=open('src/shell.html').read()
for k,f in [('/*LOGIC*/','src/logic.js'),('/*META*/','src/meta.js'),('/*UI*/','src/ui.js')]:
    s=s.replace(k,open(f).read())
open('index.html','w').write(s)
print('index.html generado')
