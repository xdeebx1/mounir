p = '/workspace/mounir-app/app/globals.css'
s = open(p, encoding='utf-8').read()
s += '''
/* ---------- player: «الأسطوانة» (board 11) ---------- */
.vp{position:fixed;bottom:clamp(18px,2.6vw,34px);inset-inline-start:clamp(18px,2.6vw,34px);z-index:80;
  display:flex;align-items:center;gap:clamp(10px,1.2vw,16px)}
.vp-disc{position:relative;width:clamp(132px,13vw,168px);aspect-ratio:1/1;flex:0 0 auto}
.vp-arc{position:absolute;inset:-6px;width:calc(100% + 12px);height:calc(100% + 12px);transform:rotate(-90deg)}
.vp-plate{position:absolute;inset:0;border-radius:50%;
  background:radial-gradient(circle at 50% 50%,var(--nile-2) 0 34%,var(--nile-1) 34% 100%);
  box-shadow:0 18px 40px rgb(0 0 0 / .35), inset 0 0 0 1px rgb(232 211 173 / .16)}
.vp-plate::before{content:"";position:absolute;inset:5%;border-radius:50%;
  background:repeating-radial-gradient(circle at 50% 50%,rgb(232 211 173 / .13) 0 1px,transparent 1px 8px)}
.vp-label{position:absolute;inset:24%;border-radius:50%;overflow:hidden;box-shadow:0 6px 18px rgb(0 0 0 / .45)}
.vp-label img{width:100%;height:100%;object-fit:cover}
.vp-label span{display:block;width:100%;height:100%;background:var(--nile-3)}
.vp-meta{display:flex;flex-direction:column;gap:2px;min-width:0}
.vp-title{font-family:"Thmanyah Serif Display",serif;font-weight:900;font-size:clamp(13px,1.1vw,16px);color:var(--ink);white-space:nowrap}
.vp-sub{font-size:11.5px;color:var(--ink-3);white-space:nowrap}
.vp-act{width:clamp(34px,3.2vw,42px);aspect-ratio:1/1;border-radius:50%;border:0;background:var(--sun);color:var(--ink);
  display:grid;place-items:center;cursor:pointer;flex:0 0 auto;transition:transform .3s var(--ease),background .3s}
.vp-act:hover{transform:translateY(-2px);background:var(--sun-2)}
.vp--idle .vp-act{background:transparent;border:1.4px solid rgb(27 21 17 / .28);cursor:default}
.vp--off .vp-act{background:transparent;border:1.4px dashed rgb(27 21 17 / .3);cursor:default}
.vp--off .vp-plate{opacity:.55}
.vp--off .vp-label img{filter:grayscale(1)}
.dark .vp-title,.album-page .vp-title{color:var(--sand-2)}
.dark .vp-sub,.album-page .vp-sub{color:rgb(232 211 173 / .62)}
.dark .vp--idle .vp-act,.album-page .vp--idle .vp-act{border-color:rgb(232 211 173 / .4)}
.dark .vp--off .vp-act,.album-page .vp--off .vp-act{border-color:rgb(232 211 173 / .38)}
body{padding-bottom:clamp(36px,4vw,60px)}
@media (max-width:900px){
  .vp-disc{width:104px}
  .vp-meta{max-width:38vw}
  .vp-title{font-size:12.5px;overflow:hidden;text-overflow:ellipsis}
  .vp-sub{font-size:10.5px;overflow:hidden;text-overflow:ellipsis}
}
'''
open(p, 'w', encoding='utf-8').write(s)

p = '/workspace/mounir-app/app/layout.tsx'
s = open(p, encoding='utf-8').read()
s = s.replace('        <Player />\n        {children}', '        <Player />\n        <Player dock />\n        {children}')
open(p, 'w', encoding='utf-8').write(s)

p = '/workspace/mounir-app/app/album/[slug]/page.tsx'
s = open(p, encoding='utf-8').read()
s = s.replace('import Player from "@/components/Player";\n', '')
s = s.replace('            <Player inline />\n', '')
open(p, 'w', encoding='utf-8').write(s)
print('ok')
