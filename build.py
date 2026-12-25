import subprocess,shutil,json,sys,os,glob
def run(args,**kw):
    r=subprocess.run(args,capture_output=True,encoding='utf-8',**kw)
    if r.returncode: sys.exit('Build failed:\n'+r.stderr)
    return r.stdout
IMG={os.path.splitext(os.path.basename(p))[0]:'images/'+os.path.basename(p) for p in sorted(glob.glob('images/*'))}
menu=open('src/menu.js',encoding='utf-8').read().replace('export const MENU','const MENU')
js=run([shutil.which('npx'),'-y','esbuild@0.24.0','--loader=jsx','--charset=utf8'],input=menu+open('src/en.js',encoding='utf-8').read()+open('src/App.jsx',encoding='utf-8').read())
html='''<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>أجوجو | المنيو</title>
<meta name="description" content="منيو مطعم أجوجو: كريب وسوري وبرجر، بالأسعار. مول ألسن بلازا، مدينة نصر.">
<link rel="icon" href="__ICON__">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<link href="https://fonts.googleapis.com/css2?family=Lalezar&family=IBM+Plex+Sans+Arabic:wght@400;700&display=swap" rel="stylesheet">
<style>__TW__
:root{--paper:#FFFFFF;--card:#F1F1F3;--ink:#141414;--hot:#D7141A;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}
@media(prefers-color-scheme:dark){:root:not([data-theme=light]){--paper:#141414;--card:#26262A;--ink:#FFFFFF;--hot:#FF6B6B;color-scheme:dark}}
:root[data-theme=dark]{--paper:#141414;--card:#26262A;--ink:#FFFFFF;--hot:#FF6B6B;color-scheme:dark}
html{scroll-padding-top:env(safe-area-inset-top,0px)}
body{margin:0;background:var(--paper);color:var(--ink);font-family:'IBM Plex Sans Arabic',Tahoma,sans-serif}
.hero{background:#D7141A}:root[data-theme=dark] .hero{background:#141414}
:root[data-theme=dark] .tear{background:linear-gradient(135deg,#141414 50%,transparent 50%) 0 0/20px 14px,linear-gradient(225deg,#141414 50%,transparent 50%) 0 0/20px 14px,#26262A}
:root[data-theme=dark] #picks{background:#26262A}
.disp{font-family:Lalezar,'IBM Plex Sans Arabic',sans-serif;font-weight:400}
.dish{display:block;filter:drop-shadow(0 12px 10px rgba(0,0,0,.28));transition:transform .2s}
.row:active .dish{transform:scale(1.07) rotate(-3deg)}
li+li{border-top:2px dashed rgba(128,128,135,.4)}
.hero :focus-visible{outline-color:#fff}
.chip[aria-pressed=true]{background:#D7141A;color:#fff}
.noscroll{scrollbar-width:none}
:focus-visible{outline:3px solid var(--hot);outline-offset:2px}
.tear{height:14px;background:linear-gradient(135deg,#D7141A 50%,transparent 50%) 0 0/20px 14px,linear-gradient(225deg,#D7141A 50%,transparent 50%) 0 0/20px 14px,#141414}
.sheet{padding:0;border:0;width:100%;max-width:30rem;max-height:90dvh;margin:auto auto 0;border-radius:28px 28px 0 0;background:var(--paper);color:var(--ink);padding-bottom:env(safe-area-inset-bottom,0px)}
.sheet[open]{animation:up .28s ease-out}.sheet::backdrop{background:rgba(0,0,0,.65)}
@keyframes up{from{transform:translateY(60%)}}
@media(min-width:640px){.sheet{margin:auto;border-radius:28px}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
</style></head><body><div id="root"></div>
<script src="react.js"></script>\n<script>const IMG='''+json.dumps(IMG)+';\n(()=>{'+js+'})();</script></body></html>'
cfg="module.exports={content:['./src/*.{js,jsx}'],theme:{extend:{colors:{brand:'#D7141A',hot:'var(--hot)',coal:'#141414',cream:'#FFFFFF',cheese:'#FFD400',paper:'var(--paper)',card:'var(--card)'}}}}"
open('tailwind.config.js','w').write(cfg)
open('tw.css','w').write('@tailwind base;@tailwind components;@tailwind utilities;')
css=run([shutil.which('npx'),'-y','tailwindcss@3.4.17','-i','tw.css','--minify'])
html=html.replace('__TW__',css).replace('__ICON__',IMG['logo'])
shutil.rmtree('dist',ignore_errors=True)
shutil.copytree('images','dist/images')
shutil.copy('vendor/react.js','dist/react.js')
open('dist/index.html','w',encoding='utf-8').write(html)
print('Done: upload the contents of dist/')
