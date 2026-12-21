p = '/workspace/mounir-app/app/globals.css'
s = open(p, encoding='utf-8').read()

s = s.replace('.hero-inner{padding-top:calc(var(--nav) + 4px);padding-bottom:clamp(28px,4vw,56px)}',
              '.hero-inner{padding-top:0;padding-bottom:clamp(20px,3vw,36px)}')

s = s.replace('''.hero-bottom{display:flex;justify-content:space-between;align-items:flex-end;gap:var(--s3);margin-top:var(--s6)}''',
'''.hero-bottom{position:absolute;inset-inline:var(--gutter);bottom:clamp(20px,3.4vw,38px);display:flex;justify-content:space-between;align-items:flex-end;gap:var(--s3);z-index:4}''')

s = s.replace('.hero-portrait{height:44vh;bottom:33%;', '.hero-portrait{height:42vh;bottom:36%;')
s = s.replace('.hero-word{bottom:34%;font-size:clamp(120px,21vw,290px)}',
              '.hero-word{bottom:37%;font-size:clamp(110px,19.5vw,270px)}')
open(p, 'w', encoding='utf-8').write(s)

# hero markup: tag first (left), pill second (right->left order in RTL: tag on right?)
p = '/workspace/mounir-app/components/Hero.tsx'
h = open(p, encoding='utf-8').read()
start = h.index('        <div className="hero-bottom">')
end = h.index('        </div>\n      </div>\n    </section>')
block = h[start:end]
# swap order: put the tag first, pill second
newblock = '''        <div className="hero-bottom">
          <div className="hero-tag">{HERO.tag}</div>
          <button
            className="pill"
            data-placeholder="audio-player"
            onClick={() => playSong("top")}
            title="المشغّل لسه مستني التصميم بتاعه"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
              <path d="M3 9.5V6.5" stroke="#1b1511" strokeWidth="1.6" strokeLinecap="round" />
              <path d="M6.3 11.5v-7" stroke="#1b1511" strokeWidth="1.6" strokeLinecap="round" />
              <path d="M9.6 13V3" stroke="#1b1511" strokeWidth="1.6" strokeLinecap="round" />
              <path d="M12.9 10.5v-5" stroke="#1b1511" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            {HERO.cta}
          </button>
'''
h = h[:start] + newblock + h[end:]
open(p, 'w', encoding='utf-8').write(h)

# sources: provenance rows for the design package images
p = '/workspace/mounir-app/app/sources/page.tsx'
t = open(p, encoding='utf-8').read()
old_start = t.index('    rows: [\n      {\n        label: "بورتريه الواجهة"')
old_end = t.index('  {\n    title: "أغلفة الألبومات"')
new_rows = '''    rows: [
      {
        label: "بورتريه الواجهة",
        note: "مقطوع على الخلفية — من ملفات التصميم. مصدر الصورة الأصلية بيتأكد قبل النشر",
        meta: "ملفات التصميم",
      },
      { label: "خلفية النيل", note: "صورة مولّدة", meta: "ملفات التصميم" },
      { label: "صورة القرية النوبية", note: "صورة مولّدة", meta: "ملفات التصميم" },
    ],
  },
'''
t = t[:old_start] + new_rows + t[old_end:]
t = t.replace('''    intro: "الصور الحقيقية على الموقع من ويكيميديا كومنز، وكل واحدة معاها ترخيصها. الصور اللي مش متاح أصلها بتتعرض بعلامة واضحة.",''',
              '''    intro: "الخلفيتين مولّدتين وباين عليهما علامة «صورة توضيحية». البورتريه مقطوع على الخلفية من ملفات التصميم، ومصدره الأصلي بيتأكد قبل ما الموقع ينشر.",''')
t = t.replace('count: "٣ صور"', 'count: "٣ صور"')
open(p, 'w', encoding='utf-8').write(t)
print('done')
