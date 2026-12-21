p = '/workspace/mounir-app/app/globals.css'
s = open(p, encoding='utf-8').read()
s = s.replace('.hero-inner{padding-top:0;padding-bottom:clamp(20px,3vw,36px)}',
              '.hero-inner{padding-top:0;padding-bottom:clamp(64px,8vw,92px)}')
s = s.replace('.hero-portrait{height:42vh;bottom:36%;', '.hero-portrait{height:52vh;bottom:33%;')
s = s.replace('.hero-word{bottom:37%;font-size:clamp(110px,19.5vw,270px)}',
              '.hero-word{bottom:35%;font-size:clamp(110px,20vw,280px)}')

s += '''
/* ---------- vinyl player ---------- */
.player{position:relative;display:flex;flex-direction:column;align-items:center;gap:clamp(16px,2vw,26px)}
.vinyl{position:relative;width:min(420px,80vw);aspect-ratio:1/1;border-radius:50%;
  background:radial-gradient(circle at 50% 50%,var(--nile-2) 0 30%,var(--nile-1) 30% 100%);
  box-shadow:0 30px 70px rgb(0 0 0 / .45), inset 0 0 0 1px rgb(232 211 173 / .12)}
.vinyl::before{content:"";position:absolute;inset:6%;border-radius:50%;
  background:repeating-radial-gradient(circle at 50% 50%,rgb(232 211 173 / .07) 0 1px,transparent 1px 7px)}
.vinyl .sleeve{position:absolute;inset:29%;border-radius:6px;overflow:hidden;box-shadow:0 10px 30px rgb(0 0 0 / .5)}
.vinyl .sleeve img{width:100%;height:100%;object-fit:cover}
.vinyl svg.arc{position:absolute;inset:0;width:100%;height:100%;transform:rotate(-90deg);pointer-events:none}
.player .meta-line{text-align:center}
.player .now{font-family:"Thmanyah Serif Display",serif;font-weight:900;font-size:clamp(18px,2vw,24px);color:var(--sand-2)}
.player .sub{font-size:12.5px;color:rgb(232 211 173 / .6);margin-top:4px}
.player .act{display:inline-flex;align-items:center;gap:10px;background:var(--sun);color:var(--ink);border:0;border-radius:999px;padding:12px 26px;font:inherit;font-weight:700;font-size:14.5px;cursor:pointer;transition:transform .3s var(--ease),background .3s}
.player .act:hover{transform:translateY(-2px);background:var(--sun-2)}
.player .act.ghost{background:transparent;color:rgb(232 211 173 / .55);border:1px solid rgb(232 211 173 / .25);cursor:default}
.player .act.ghost:hover{transform:none;background:transparent}
.player .dot{width:8px;height:8px;border-radius:50%;background:var(--ink)}
.player .dot.live{background:var(--terra)}

/* album page */
.album-page{min-height:100vh;background:var(--nile-0);color:var(--sand-2);padding:calc(var(--nav) + clamp(32px,5vw,64px)) 0 var(--sec)}
.album-page .grid{display:grid;grid-template-columns:.9fr 1fr;gap:clamp(32px,5vw,80px);align-items:start}
.album-page .topbar{display:flex;justify-content:space-between;align-items:center;margin-bottom:clamp(28px,4vw,48px);font-size:13px;color:rgb(232 211 173 / .7)}
.album-page h1{font-size:clamp(30px,4.4vw,62px);margin:0;color:#fff;line-height:1.14}
.album-page .year{font-family:"Thmanyah Serif Display",serif;font-weight:700;color:var(--sun);font-size:clamp(15px,1.5vw,20px);margin-top:10px}
.album-page .eyebrow{color:rgb(232 211 173 / .7)}
.tracks{margin-top:clamp(24px,3vw,40px);border-top:1px solid rgb(232 211 173 / .16)}
.track{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:14px;width:100%;background:none;border:0;border-bottom:1px solid rgb(232 211 173 / .12);padding:14px 2px;font:inherit;color:inherit;text-align:right;cursor:pointer;transition:background .3s}
.track:hover{background:rgb(254 171 0 / .06)}
.track .g{color:var(--sun);font-size:11px;width:14px}
.track .t{font-size:15px;font-weight:500}
.track .state{font-size:11.5px;color:rgb(232 211 173 / .5)}
.track.missing{cursor:default;color:rgb(232 211 173 / .55)}
.track.missing:hover{background:none}
.track.missing .g{color:rgb(232 211 173 / .35)}
@media (max-width:900px){ .album-page .grid{grid-template-columns:1fr} }
'''
open(p, 'w', encoding='utf-8').write(s)
print('css ok')
