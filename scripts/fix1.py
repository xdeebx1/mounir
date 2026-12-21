import re

# --- components: drop lazy loading so images render in static screenshots ---
for p in ['/workspace/mounir-app/components/Albums.tsx', '/workspace/mounir-app/components/Stage.tsx']:
    s = open(p, encoding='utf-8').read()
    s = s.replace(' loading="lazy"', '')
    open(p, 'w', encoding='utf-8').write(s)

# --- css: hero placement + lighter veil ---
p = '/workspace/mounir-app/app/globals.css'
s = open(p, encoding='utf-8').read()
s = s.replace('.hero-inner{padding-bottom:clamp(40px,6vw,72px)}',
              '.hero-inner{padding-top:calc(var(--nav) + 4px);padding-bottom:clamp(28px,4vw,56px)}')
s = s.replace('.hero-portrait{height:46vh;bottom:31%;', '.hero-portrait{height:44vh;bottom:33%;')
s = s.replace('.hero-word{bottom:23%;font-size:clamp(140px,24vw,330px)}',
              '.hero-word{bottom:34%;font-size:clamp(120px,21vw,290px)}')
s = s.replace('''.hero-veil{position:absolute;inset:0;background:
  radial-gradient(120% 80% at 50% 8%,rgb(6 28 39 / .35),rgb(6 28 39 / .8) 70%),
  linear-gradient(to top,rgb(6 28 39 / .96) 6%,rgb(6 28 39 / .35) 46%,rgb(6 28 39 / .55) 100%),
  linear-gradient(105deg,rgb(6 28 39 / .8),rgb(6 28 39 / .1) 55%)}''','''.hero-veil{position:absolute;inset:0;background:
  radial-gradient(130% 90% at 50% 6%,rgb(6 28 39 / .12),rgb(6 28 39 / .55) 78%),
  linear-gradient(to top,rgb(6 28 39 / .92) 4%,rgb(6 28 39 / .18) 42%,rgb(6 28 39 / .3) 100%),
  linear-gradient(100deg,rgb(6 28 39 / .55),rgb(6 28 39 / 0) 58%)}''')
open(p, 'w', encoding='utf-8').write(s)
print('ok', 'bottom:34%' in s)
