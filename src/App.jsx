const {useState,useRef,useEffect}=React;
// Links: edit them here, then run: python3 build.py
const MAP='https://maps.app.goo.gl/BdTrYr8Z15VudWxB6?g_st=aw';
const FB='https://www.facebook.com/share/1dUprz2vZe/';
const TT='https://www.tiktok.com/@agogo1998?_r=1&_t=ZS-9CTe13VHpKL';
const TEL='01041537994';
const PIC={burgers:'s_burgers',french:'s_french',syrfries:'s_syrfries',syrmix:'s_syrchk',syrchk:'s_syrchk',syrmeat:'s_syrmeat',special:'s_combo',bucket:'s_combo',combo:'s_combo'};
// Category photo for items without their own. img===false means no photo.
const picOf=(it,sec)=>it[3]===false?'':it[3]||(it[0]==='ميكس لحوم سوري'?PIC.syrmeat:PIC[sec.id]);
let lang='ar';
const L=(a,e)=>lang==='ar'?a:e, T=s=>lang==='ar'?s:(EN[s]||s), D=d=>lang==='ar'?d:parts(d).map(T).join(', ');
const norm=s=>s.toLowerCase().replace(/[\u064B-\u0652ـ]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/ميكس/g,'مكس').trim();
const go=id=>document.getElementById(id).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
const Price=({v,big})=><span className={`disp whitespace-nowrap ${big?'text-4xl':'text-2xl'}`}>{v}<small className="text-sm ms-1">{L('ج','EGP')}</small></span>;
const Prices=({it,sec})=>{const sizes=it[5]||sec.sizes;return <span className="flex gap-4 flex-wrap items-baseline">{it[2].map((p,i)=><span key={i} className="flex gap-1.5 items-baseline">{!sizes&&i>0&&<span className="opacity-40 text-xl me-2">/</span>}{sizes&&it[2].length>1&&<b className="text-sm text-hot"><bdi>{T(sizes[i])}</bdi></b>}<Price v={p}/></span>)}</span>};

function Row({it,sec,open}){
  const [name,desc,,img,tag]=it, pic=picOf(it,sec);
  return <li><button onClick={()=>open(it,sec)} className="row w-full text-start flex items-center gap-3 py-4">
    <span className="flex-1 min-w-0">
      <span className="block font-bold text-lg leading-snug">{T(name)}{tag&&<em className="not-italic text-xs bg-brand text-white px-2 py-0.5 ms-2 inline-block -rotate-3">{T(tag)}</em>}</span>
      {desc&&<span className="block text-sm opacity-70 leading-relaxed mt-0.5">{D(desc)}</span>}
      <span className="block mt-2"><Prices it={it} sec={sec}/></span>
    </span>
    {pic&&<img loading="lazy" src={IMG[pic]} alt={img?T(name):''} className={`dish shrink-0 ${!img?'w-24 h-24 object-contain':img==='s_cola'?'w-32 h-24 object-contain':'w-32 sm:w-40'}`}/>}
  </button></li>;
}

function Sheet({sel,close}){
  const ref=useRef(),[n,setN]=useState(0);
  useEffect(()=>{if(sel){setN(0);ref.current.showModal();document.body.style.overflow='hidden'}else{ref.current.open&&ref.current.close();document.body.style.overflow=''}},[sel]);
  const [it,sec]=sel||[];
  const pic=it&&picOf(it,sec), sizes=it&&(it[5]||sec.sizes);
  return <dialog ref={ref} onClose={close} onClick={e=>e.target===ref.current&&close()} className="sheet" aria-label={it?T(it[0]):''}>
    {it&&<div>
      <div className={`relative ${pic?'bg-cheese pt-14 pb-6 px-6':'p-3 h-16'}`}>
        <button onClick={close} aria-label={L('إغلاق','Close')} className="absolute top-3 left-3 w-11 h-11 rounded-full bg-coal text-white text-2xl">×</button>
        {pic&&<img src={IMG[pic]} alt={T(it[0])} className="dish w-full max-h-60 object-contain mx-auto"/>}
        {pic&&!it[3]&&<p className="text-center text-sm text-coal mt-3">{L('صورة توضيحية للقسم','Illustrative category photo')}</p>}
      </div>
      <div className="p-6">
        <p className="text-sm text-hot font-bold">{T(sec.t)}</p>
        <h3 className="disp text-4xl leading-tight">{T(it[0])}</h3>
        {it[1]&&<p className="mt-2 leading-loose opacity-80">{D(it[1])}</p>}
        {it[2].length>1&&<div className="grid grid-flow-col auto-cols-fr gap-2 mt-5" role="radiogroup" aria-label={L('الحجم','Size')}>
          {it[2].map((p,i)=><button key={i} role="radio" aria-checked={i===n} onClick={()=>setN(i)} className={`min-h-[52px] border-2 border-current rounded-xl font-bold ${i===n?'!border-brand bg-brand text-white':''}`} dir="auto">{sizes?T(sizes[i]):p+L(' ج',' EGP')}</button>)}
        </div>}
        <div className="flex justify-between items-center border-t-2 border-dashed border-gray-500/40 mt-5 pt-4">
          <span className="text-sm">{L('اطلبه من فريق المطعم','Order it from our staff')}</span><span aria-live="polite"><Price v={it[2][n]} big/></span>
        </div>
      </div>
    </div>}
  </dialog>;
}

function App(){
  const [lg,setLg]=useState(()=>{try{return localStorage.getItem('lang')==='en'?'en':'ar'}catch(e){return 'ar'}});
  lang=lg;
  useEffect(()=>{const h=document.documentElement;h.lang=lg;h.dir=lg==='ar'?'rtl':'ltr';document.title=lg==='ar'?'أجوجو | المنيو':'Agogo | Menu'},[lg]);
  const swap=()=>{const n=lg==='ar'?'en':'ar';setLg(n);setQ('');try{localStorage.setItem('lang',n)}catch(e){}};
  const [cat,setCat]=useState('all'),[q,setQ]=useState(''),[sel,setSel]=useState(null),bar=useRef();
  const open=(it,sec)=>setSel([it,sec]);
  const [dark,setDark]=useState(()=>{try{const t=localStorage.getItem('theme');if(t)return t==='dark'}catch(e){}const d=document.documentElement.dataset.theme;return d?d==='dark':matchMedia('(prefers-color-scheme: dark)').matches});
  useEffect(()=>{document.documentElement.dataset.theme=dark?'dark':'light'},[dark]);
  const toggle=()=>{setDark(!dark);try{localStorage.setItem('theme',dark?'light':'dark')}catch(e){}};
  const k=norm(q);
  const shown=MENU.filter(s=>k||cat==='all'||s.id===cat).map(s=>{const hit=t=>norm(t).includes(k), all=hit(s.t)||hit(EN[s.t]||'');return {...s,items:s.items.filter(i=>all||[i[0],EN[i[0]]||'',i[1],parts(i[1]).map(p=>EN[p]||'').join(' ')].some(hit))}}).filter(s=>s.items.length);
  const pick=id=>{setCat(id);setQ('');go('menu')};
  useEffect(()=>{const b=bar.current.querySelector('[aria-pressed=true]');b&&bar.current.scrollBy({left:lg==='ar'?b.getBoundingClientRect().right-bar.current.getBoundingClientRect().right+16:b.getBoundingClientRect().left-bar.current.getBoundingClientRect().left-16,behavior:'smooth'})},[cat,lg]);
  const find=n=>{for(const s of MENU){const i=s.items.find(x=>x[0]===n);if(i)return [i,s]}};
  const feat=['كريب سوبر فاير','كريب مجنام','كريب كاو بوي','ميكس لحوم'].map(find);
  return <>
    <header className="hero text-white">
      <div className="max-w-5xl mx-auto flex items-center justify-between px-4 py-2">
        <img src={IMG.logo} alt="Agogo أجوجو" className="h-12 min-[360px]:h-14"/>
        <nav className="flex items-center font-bold text-sm">{[['menu',L('المنيو','Menu')],['picks',L('مختارات','Picks')],['visit',L('العنوان','Visit')]].map(([i,l])=><button key={i} onClick={()=>go(i)} className={`px-1.5 min-[360px]:px-2 min-h-[44px] ${i==='picks'?'max-[359px]:hidden':''}`}>{l}</button>)}
          <button onClick={toggle} aria-label={dark?L('الوضع الفاتح','Light mode'):L('الوضع الداكن','Dark mode')} className="w-11 h-11 ms-1 rounded-full border-2 border-current text-xl">{dark?'☀':'☾'}</button>
          <button onClick={swap} aria-label={L('Switch to English','التحويل للعربي')} className="min-w-[44px] h-11 ms-1.5 rounded-full bg-white text-coal px-2">{L('EN','ع')}</button></nav>
      </div>
    </header>

    <section className="hero text-white">
      <div className="max-w-2xl mx-auto px-3 pt-1 pb-7">
        <h1 className="sr-only">{L('أجوجو','Agogo')}</h1>
        <img src={IMG.banner} alt="AgoGo: For food and cheese lovers" width="1024" height="682" className="w-full h-auto rounded-3xl shadow-2xl"/>
        <p className="disp text-[1.6rem] min-[360px]:text-3xl text-center mt-5">{L('كريب ولا سوري؟ الاتنين موت!','Crepe or Syrian wrap? Both are amazing!')}</p>
        <button onClick={()=>go('menu')} className="disp text-2xl bg-cheese text-coal rounded-full w-full max-w-xs block mx-auto mt-4 py-3">{L('شوف المنيو','See the menu')}</button>
      </div>
    </section>
    <div className="tear" aria-hidden="true"/>

    <section id="picks" className="bg-coal text-cream py-10">
      <div className="max-w-5xl mx-auto">
        <h2 className="disp text-5xl px-4">{L('اختار من دول','Pick one of these')}</h2>
        <div className="flex gap-4 overflow-x-auto snap-x px-4 mt-6 pb-2 noscroll">
          {feat.map(([it,s],i)=><button key={it[0]} onClick={()=>open(it,s)} className={`snap-start shrink-0 w-[78%] sm:w-72 text-start rounded-t-[999px] rounded-b-2xl px-4 pt-14 pb-5 ${['bg-brand text-white','bg-cheese text-coal'][i%2]}`}>
            <img src={IMG[it[3]]} alt={T(it[0])} className="dish w-full"/>
            <span className="disp block text-3xl mt-4">{T(it[0])}</span>
            <span className="block text-sm leading-relaxed min-h-[3rem]">{D(it[1])}</span>
            <span className="disp text-2xl">{L('من','From')} {it[2][0]} {L('ج','EGP')}</span>
          </button>)}
        </div>
      </div>
    </section>

    <main id="menu">
      <div className="sticky z-20 bg-paper border-b-2 border-brand" style={{top:'env(safe-area-inset-top,0px)'}}>
        <div className="max-w-5xl mx-auto py-3">
          <div className="px-4"><input type="search" value={q} onChange={e=>{setQ(e.target.value);const m=document.getElementById('menu');m.getBoundingClientRect().top<0&&m.scrollIntoView()}} placeholder={L('دوّر بالاسم أو المكونات','Search name or ingredient')} aria-label={L('بحث في المنيو','Search the menu')} className="w-full h-12 rounded-full px-5 bg-card text-base border-2 border-transparent focus:border-brand outline-none"/></div>
          <div ref={bar} className="flex gap-2 overflow-x-auto px-4 pt-3 noscroll">
            {[{id:'all',t:L('الكل','All')},...MENU].map(s=><button key={s.id} aria-pressed={!k&&cat===s.id} onClick={()=>pick(s.id)} className="chip disp whitespace-nowrap text-xl px-4 min-h-[44px] rounded-full bg-card">{s.id==='all'?s.t:T(s.t)}</button>)}
          </div>
        </div>
      </div>
      <div className="max-w-5xl mx-auto px-4 pb-12 min-h-[60vh]">
        {shown.map(s=><section key={s.id} className="pt-8">
          <h2 className="disp text-4xl bg-brand text-white inline-block px-4 py-1 -rotate-1">{T(s.t)}</h2>
          {PIC[s.id]&&<p className="text-sm opacity-60 mt-2">{L('الصور هنا توضيحية للقسم','Photos here are illustrative')}</p>}
          <ul className="md:grid md:grid-cols-2 md:gap-x-10">{s.items.map(it=><Row key={it[0]} it={it} sec={s} open={open}/>)}</ul>
        </section>)}
        {!shown.length&&<p className="text-center py-16">{L('مفيش صنف كده. جرّب كلمة تانية أو ','No matching item. Try another word or ')}<button className="underline font-bold" onClick={()=>setQ('')}>{L('امسح البحث','clear the search')}</button></p>}
      </div>
    </main>

    <footer id="visit" className="bg-coal text-cream px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h2 className="disp text-5xl text-center">{L('تعالى لنا','Visit us')}</h2>
        <div className="mt-6 md:grid md:grid-cols-2 md:gap-8 md:items-center">
          <img src={IMG.shop} alt={L('واجهة محل أجوجو','The Agogo storefront')} loading="lazy" className="w-full aspect-[4/5] object-cover object-top rounded-3xl"/>
          <div className="relative -mt-16 mx-3 md:m-0 bg-white text-coal rounded-3xl p-5 text-center shadow-2xl">
            <p className="disp text-2xl leading-snug">{L('مول ألسن بلازا، مدينة نصر','Al Alsun Plaza Mall, Nasr City')}</p>
            <p className="mt-1 leading-relaxed">{L('بجوار معهد الألسن العالي للسياحة و الفنادق','Next to the Higher Institute of Al Alsun for Tourism and Hotels')}</p>
            <a href={MAP} target="_blank" rel="noopener" className="disp text-2xl block bg-brand text-white rounded-full py-3 mt-4">{L('وصّلني للمحل','Get directions')}</a>
            <a href={'tel:'+TEL} className="block border-2 border-coal rounded-full py-2 mt-3 font-bold">{L('دليفري','Delivery')} <span dir="ltr" className="disp text-2xl ms-1">{TEL.slice(0,4)+' '+TEL.slice(4)}</span></a>
          </div>
        </div>
        <p className="text-center mt-10">{L('تابعنا','Follow us')}</p>
        <div className="flex justify-center gap-3 mt-3" dir="ltr">
          {[['Facebook',FB],['TikTok',TT]].map(([n,u])=><a key={n} href={u} target="_blank" rel="noopener" className="disp text-2xl min-w-[9rem] text-center border-2 border-cheese text-cheese rounded-full py-2">{n}</a>)}
        </div>
        <div className="flex flex-col items-center gap-2 mt-10"><img src={IMG.logo} alt="" className="h-16"/><span dir="ltr" className="text-sm">For food and cheese lovers</span></div>
      </div>
    </footer>
    <Sheet sel={sel} close={()=>setSel(null)}/>
  </>;
}
ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
