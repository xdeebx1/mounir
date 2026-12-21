import re
p='/workspace/mounir-app/lib/content.ts'
s=open(p,encoding='utf-8').read()

old_start = s.index('  grid: [')
old_end = s.index('  ] as AlbumCard[],')
new_grid = '''  grid: [
    { title: "علموني عنيكي", year: "١٩٧٧", kind: "designed", slug: "alamouni-eneiky" },
    { title: "بنتولد", year: "١٩٨٠", kind: "designed", slug: "bentweled" },
    { title: "إتكلمي", year: "١٩٨٤", kind: "real", slug: "etkallemi", img: "/img/covers/اتكلمي.jpg" },
    { title: "برئ", year: "١٩٨٢", kind: "real", slug: "baree", img: "/img/covers/برئ.jpg" },
    { title: "وسط الدايرة", year: "١٩٨٧", kind: "real", slug: "wist-el-dayra", img: "/img/covers/وسط_الدايرة.jpg" },
    { title: "شوكولاتة", year: "١٩٨٩", kind: "real", slug: "chocolate", img: "/img/covers/شوكولاتة.jpg" },
    { title: "أسامينا", year: "١٩٩١", kind: "designed", slug: "asameena" },
    { title: "الطول واللون والحرية", year: "١٩٩٢", kind: "real", slug: "el-tool-wel-loon", img: "/img/covers/الطول.jpg" },
    { title: "إفتح قلبك", year: "١٩٩٤", kind: "real", slug: "eftah-albak", img: "/img/covers/افتح_قلبك.jpg" },
    { title: "الفرحة", year: "١٩٩٩", kind: "designed", slug: "el-farha" },
    { title: "في عشق البنات", year: "٢٠٠٣", kind: "real", slug: "fi-eshq-el-banat", img: "/img/covers/عشق_البنات.jpg" },
'''
s = s[:old_start] + new_grid + s[old_end:]

s = s.replace('''export type AlbumCard = {
  title: string;
  year: string;
  kind: "real" | "designed";
  slug: string;
};''','''export type AlbumCard = {
  title: string;
  year: string;
  kind: "real" | "designed";
  slug: string;
  img?: string;
};''')

imgs = {
 "حدوتة مصرية":"حدوتة-مصرية.jpg","اليوم السادس":"اليوم-السادس.jpg","يوم مر ويوم حلو":"يوم-مر-ويوم-حلو.jpg",
 "شباب ع كف عفريت":"شباب-ع-كف-عفريت.jpg","اشتباه":"اشتباه.jpg","حكايات الغريب":"حكايات-الغريب.jpg",
 "ليه يا هرم":"ليه-يا-هرم.jpg","البحث عن توت عنخ آمون":"البحث-عن-توت-عنخ-آمون.jpg","المصير":"المصير.jpg",
 "دنيا":"دنيا.jpg","مفيش غير كده":"مفيش-غير-كده.jpg","الملك هو الملك":"الملك-هو-الملك.jpg",
 "ملك الشحاتين":"ملك-الشحاتين.jpg","علي عليوة":"علي-عليوة.jpg","جمهورية زفتى":"جمهورية-زفتى.jpg","المغني":"المغني.jpg",
}
for title, f in imgs.items():
    s = s.replace('{ title: "%s",' % title, '{ title: "%s", img: "/img/stage/%s",' % (title, f), 1)

s = s.replace('export type Film = { title: string; year: string; workId: string };',
              'export type Film = { title: string; year: string; workId: string; img?: string };')

# hero sleeve cover
s = s.replace('''  hero: {
    title: "شبابيك",''','''  hero: {
    title: "شبابيك",
    img: "/img/covers/شبابيك.jpg",''')

open(p,'w',encoding='utf-8').write(s)
print("patched")
