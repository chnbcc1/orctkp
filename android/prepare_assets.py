"""Copy the exact checked-out web app into Android; do not change user storage keys."""
from pathlib import Path
import re, shutil, hashlib, json, subprocess
root=Path(__file__).resolve().parent.parent
android=root/'android'
assets=android/'app/src/main/assets'
www=assets/'www'
if www.exists(): shutil.rmtree(www)
www.mkdir(parents=True)
for p in root.iterdir():
    if p.is_file() and (p.suffix in {'.js','.css','.webmanifest'} or p.name=='index.html'):
        shutil.copy2(p,www/p.name)
for name in ('assets','icons','templates','risk314','schedule-ocr266','pdf-engine246'):
    shutil.copytree(root/name,www/name)
native=android/'native-assets'
for n in ('android-bridge.js','android-optic-original232.js'):
    shutil.copy2(native/n,www/n)
shutil.copy2(native/'android-pdf246.js',www/'pdf-engine246/android-pdf246.js')
shutil.copy2(native/'android-boot.html',assets/'android-boot.html')
icon=android/'app/src/main/res/drawable-nodpi/mm_brand.png'
icon.parent.mkdir(parents=True,exist_ok=True)
shutil.copy2(www/'icons/icon-512.png',icon)
index=www/'index.html'
html=index.read_text(encoding='utf-8')
assert 'v7.8.366' in html and 'odevTakipV1' in html and 'update363.js?v=7.8.366' in html
assert html.count('<script src="storage300.js?v=7.8.326"></script>')==1
tag='<script src="storage300.js?v=7.8.326"></script>'
extra='\n'.join('<script type="application/x-mm300" data-src300="'+p+'"></script>' for p in ['android-bridge.js','pdf-engine246/android-pdf246.js','android-optic-original232.js'])
html=html.replace(tag,extra+'\n'+tag)
# Native package supplies files, so PWA service workers must not mask new APK assets.
old='navigator.serviceWorker.register("./sw.js?v=7.8.271"'
assert old in html
html=html.replace(old,'!window.MualliMateAndroidNative && navigator.serviceWorker.register("./sw.js?v=7.8.271"')
# Ensure PDF loader never attempts a CDN. The native bridge overrides ensurePDFEngine.
html=re.sub(r'https://cdn\.jsdelivr\.net/npm/pdfjs-dist@[^\s"\']+/build/pdf\.worker\.min\.js','./pdf-engine246/pdf.worker.min.js',html)
html=re.sub(r'https://cdn\.jsdelivr\.net/npm/pdfjs-dist@[^\s"\']+/build/pdf\.min\.js','./pdf-engine246/pdf.min.js',html)
index.write_text(html,encoding='utf-8')
# Static dependency + syntax validation of all actual deferred scripts.
from html.parser import HTMLParser
class Checks(HTMLParser):
    def __init__(self): super().__init__();self.scripts=[];self.deps=[]
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag=='script' and a.get('data-src300',a.get('src')):
            self.deps.append(a.get('data-src300',a.get('src')))
        if tag=='link' and a.get('href'): self.deps.append(a['href'])
c=Checks();c.feed(html)
for r in c.deps:
    if '://' in r or r.startswith('data:'): continue
    p=www/r.split('?')[0].removeprefix('./')
    assert p.is_file(),r
for p in ['android-bridge.js','android-optic-original232.js','pdf-engine246/android-pdf246.js','update363.js','excel264.js']:
    subprocess.run(['node','--check',str(www/p)],check=True)
print(f'Android web assets: {len(list(www.rglob("*")))} entries; offline assets and scripts verified.')
