/**
 * PyAz Akademiya — 11-ci Sinif və Abituriyentlər (DİM) üçün Tədris Proqramı
 */
window.CURRICULUM_MODULES = [
  {
    id: 'modul-1',
    number: 1,
    title: 'Modul 1: Python Əsasları və Məlumat Tipləri',
    shortTitle: 'Python Əsasları',
    description: 'Dəyişənlər, əsas məlumat tipləri (int, float, str, bool, list), riyazi və məntiqi operatorlar, həmçinin input() və print() formatlaması.',
    lessons: [
      {
        id: 'm1-l1',
        title: 'Dəyişənlər və Məlumat Tipləri',
        summary: 'Python-da dəyişənlərin adlandırılması qaydaları və 5 əsas məlumat tipi.',
        blocks: [
          {
            type: 'text',
            html: `
              <p><strong>Dəyişən</strong> — kompüterin yaddaşında məlumatı saxlamaq üçün istifadə olunan adlandırılmış sahədir. Python-da dəyişənə qiymət mənimsədilən anda onun tipi avtomatik müəyyən edilir.</p>
              <div class="callout">
                <strong>DİM Qaydası (Adlandırma):</strong> Dəyişən adı yalnız hərf (<code>a-z</code>, <code>A-Z</code>), rəqəm (<code>0-9</code>) və alt xətt (<code>_</code>) simvollarından ibarət ola bilər. <strong>Rəqəmlə başlaya bilməz</strong> və Python-un açar sözləri (<code>if</code>, <code>for</code>, <code>def</code>, <code>and</code> və s.) dəyişən adı kimi işlənə bilməz.
              </div>
            `
          },
          {
            type: 'table',
            headers: ['Tip', 'Açıqlama', 'Nümunə'],
            rows: [
              ['<code>int</code>', 'Tam ədədlər (müsbət, mənfi, sıfır)', '<code>x = -42</code>, <code>n = 2025</code>'],
              ['<code>float</code>', 'Həqiqi (kəsr) ədədlər', '<code>pi = 3.14</code>, <code>a = 5.0</code>'],
              ['<code>str</code>', 'Sətir (mətn) məlumatları', '<code>ad = "Bakı"</code>, <code>s = \'123\'</code>'],
              ['<code>bool</code>', 'Məntiqi tip (yalnız 2 qiymət)', '<code>True</code> (Doğru), <code>False</code> (Yalan)'],
              ['<code>list</code>', 'Siyahı — dəyişdirilə bilən elementlər ardıcıllığı', '<code>a = [10, 20, "salam", True]</code>']
            ]
          },
          {
            type: 'code',
            title: 'Məlumat tiplərinin yoxlanılması',
            code: `yas = 17                  # int
bal = 645.5               # float
ad = "Aysel"              # str
qebul_oldu = True         # bool
fennler = ["İnformatika", "Riyaziyyat", "Fizika"]  # list

print(type(yas))
print(type(bal))
print(type(ad))
print(type(qebul_oldu))
print(type(fennler))`
          }
        ]
      },
      {
        id: 'm1-l2',
        title: 'Riyazi və Məntiqi Operatorlar',
        summary: 'Tam bölmə (//), qalıq (%), qüvvət (**), müqayisə və məntiqi (and, or, not) operatorlar.',
        blocks: [
          {
            type: 'text',
            html: `
              <p>DİM imtahanlarında ən çox yoxlanılan hissələrdən biri <strong>bölmə operatorlarının fərqi</strong> və <strong>əməllərin icra ardıcıllığıdır</strong> (prioritet).</p>
            `
          },
          {
            type: 'table',
            headers: ['Operator', 'Mənası', 'Nümunə', 'Nəticə'],
            rows: [
              ['<code>/</code>', 'Adi bölmə (həmişə <code>float</code> qaytarır)', '<code>10 / 2</code>', '<code>5.0</code>'],
              ['<code>//</code>', 'Tam bölmə (qismətin tam hissəsi)', '<code>17 // 5</code>', '<code>3</code>'],
              ['<code>%</code>', 'Qalığın tapılması', '<code>17 % 5</code>', '<code>2</code>'],
              ['<code>**</code>', 'Qüvvətə yüksəltmə', '<code>2 ** 4</code>', '<code>16</code>'],
              ['<code>and</code>', 'Məntiqi VƏ (hər iki tərəf True olduqda True)', '<code>5 > 2 and 3 < 1</code>', '<code>False</code>'],
              ['<code>or</code>', 'Məntiqi VƏ YA (ən azı biri True olduqda True)', '<code>5 > 2 or 3 < 1</code>', '<code>True</code>'],
              ['<code>not</code>', 'Məntiqi İNKAR (qiyməti tərsinə çevirir)', '<code>not (5 > 2)</code>', '<code>False</code>']
            ]
          },
          {
            type: 'callout',
            variant: 'warning',
            html: '<strong>Diqqət (DİM Tələsi):</strong> Mənfi ədədlərdə tam bölmə aşağıya doğru yuvarlaqlaşdırılır! Məsələn, <code>-17 // 5 = -4</code>, qalıq isə <code>-17 % 5 = 3</code> olur (çünki <code>-4 * 5 + 3 = -17</code>).'
          },
          {
            type: 'code',
            title: 'Riyazi və məntiqi operatorların sınağı',
            code: `a = 17
b = 5
print("Adi bölmə:", a / b)
print("Tam bölmə:", a // b)
print("Qalıq:", a % b)
print("Qüvvət:", 2 ** 5)

# Məntiqi ifadə
x = 12
print("10 ilə 20 arasındadırmı?", x >= 10 and x <= 20)
print("Cüt və ya 5-ə bölünəndirmi?", x % 2 == 0 or x % 5 == 0)
print("İnkar:", not (x > 10))`
          }
        ]
      },
      {
        id: 'm1-l3',
        title: 'input() və print() Formatlaması',
        summary: 'Klaviaturadan məlumat daxil edilməsi, tip çevrilməsi, sep və end parametrləri.',
        blocks: [
          {
            type: 'text',
            html: `
              <p><code>input()</code> funksiyası klaviaturadan daxil edilən istənilən məlumatı həmişə <strong>sətir (<code>str</code>)</strong> tipində oxuyur. Riyazi hesablama aparmaq üçün onu <code>int()</code> və ya <code>float()</code> ilə çevirmək lazımdır.</p>
              <ul>
                <li><code>sep</code> (separator) — <code>print()</code> içində vergüllə ayrılmış elementlər arasına qoyulan simvol (susmaya görə boşluq <code>" "</code>).</li>
                <li><code>end</code> — <code>print()</code> icrasının sonunda qoyulan simvol (susmaya görə yeni sətir <code>"\\n"</code>).</li>
              </ul>
            `
          },
          {
            type: 'code',
            title: 'sep, end və input() istifadəsi',
            stdin: '12\n8',
            code: `a = int(input("Birinci ədəd: "))
b = int(input("İkinci ədəd: "))

print(a, b, a + b, sep=" + ", end=" = CƏM\\n")
print("2025", "05", "19", sep="-")
print("Salam", end=" ")
print("Abituriyent!")`
          }
        ]
      }
    ]
  },
  {
    id: 'modul-2',
    number: 2,
    title: 'Modul 2: Funksiyalar və Metodlar',
    shortTitle: 'Funksiyalar və Metodlar',
    description: 'Ədədlərlə, sətirlərlə və hər ikisi ilə işləyən funksiyalar/metodlar, kəsmə (slicing) və istifadəçi funksiyaları (def).',
    lessons: [
      {
        id: 'm2-l1',
        title: 'Ədədlərlə İşləyən Funksiyalar',
        summary: 'abs(), round(), pow(), max(), min(), sum(), int(), float(), math.sqrt().',
        blocks: [
          {
            type: 'text',
            html: `
              <p>Python-da ədədlər üzərində əməliyyatlar aparmaq üçün daxili funksiyalardan və <code>math</code> modulundan istifadə olunur.</p>
            `
          },
          {
            type: 'table',
            headers: ['Funksiya', 'Təyinatı', 'Nümunə → Nəticə'],
            rows: [
              ['<code>abs(x)</code>', 'Ədədin mütləq qiyməti (modulu)', '<code>abs(-15)</code> → <code>15</code>'],
              ['<code>round(x, n)</code>', 'Ədədi n kəsr mərtəbəsinə qədər yuvarlaqlaşdırır', '<code>round(3.146, 2)</code> → <code>3.15</code>'],
              ['<code>pow(x, y)</code>', 'x-in y-ci qüvvəti (x ** y)', '<code>pow(3, 4)</code> → <code>81</code>'],
              ['<code>max(...)</code> / <code>min(...)</code>', 'Ən böyük / ən kiçik elementi tapır', '<code>max(4, 9, 2)</code> → <code>9</code>'],
              ['<code>sum(siyahı)</code>', 'Siyahıdakı ədədlərin cəmini hesablayır', '<code>sum([2, 5, 8])</code> → <code>15</code>'],
              ['<code>int(x)</code> / <code>float(x)</code>', 'Tam və ya həqiqi ədədə çevirir', '<code>int(4.9)</code> → <code>4</code>'],
              ['<code>math.sqrt(x)</code>', 'Kvadrat kök alır (<code>import math</code> tələb edir)', '<code>math.sqrt(49)</code> → <code>7.0</code>']
            ]
          },
          {
            type: 'code',
            title: 'Ədədlərlə işləyən funksiyalar',
            code: `import math

ededler = [12, -5, 8, 25, 3]
print("Modul:", abs(ededler[1]))
print("Yuvarlaq:", round(7.456, 1))
print("Qüvvət:", pow(2, 6))
print("Ən böyük:", max(ededler), "Ən kiçik:", min(ededler))
print("Cəm:", sum(ededler))
print("Kök:", math.sqrt(81))`
          }
        ]
      },
      {
        id: 'm2-l2',
        title: 'Sətirlərlə İşləyən Funksiyalar və Metodlar',
        summary: 'İndeksləmə, kəsmə (slicing) və bütün əsas DİM sətir metodları.',
        blocks: [
          {
            type: 'text',
            html: `
              <p>Sətirlər (<code>str</code>) simvollar ardıcıllığıdır. Hər simvolun soldan <code>0</code>-dan başlayan müsbət indeksi, sağdan isə <code>-1</code>-dən başlayan mənfi indeksi var.</p>
              <p><strong>Kəsmə (Slicing):</strong> <code>s[start:stop:step]</code> — <code>start</code> daxildir, <code>stop</code> isə <strong>daxil deyil</strong>! <code>s[::-1]</code> sətri tərsinə çevirir.</p>
            `
          },
          {
            type: 'table',
            headers: ['Metod / Sintaksis', 'İzahı', 'Nümunə'],
            rows: [
              ['<code>.upper()</code> / <code>.lower()</code>', 'Bütün hərfləri böyüdür / kiçildir', '<code>"Bakı".upper()</code> → <code>"BAKI"</code>'],
              ['<code>.capitalize()</code>', 'Yalnız ilk hərfi böyüdür, qalanlarını kiçildir', '<code>"python dili".capitalize()</code> → <code>"Python dili"</code>'],
              ['<code>.title()</code>', 'Hər sözün ilk hərfini böyüdür', '<code>"yeni il".title()</code> → <code>"Yeni Il"</code>'],
              ['<code>.count(sub)</code>', 'Alt sətirin neçə dəfə rast gəldiyini sayır', '<code>"banana".count("a")</code> → <code>3</code>'],
              ['<code>.find(sub)</code>', 'İlk rast gəlinən indeksi qaytarır (tapılmasa <code>-1</code>)', '<code>"informatika".find("for")</code> → <code>2</code>'],
              ['<code>.replace(a, b)</code>', 'a alt sətrini b ilə əvəz edir', '<code>"2024".replace("4", "5")</code> → <code>"2025"</code>'],
              ['<code>.split(sep)</code>', 'Sətri ayırıcıya görə siyahıya bölür', '<code>"a-b-c".split("-")</code> → <code>["a","b","c"]</code>'],
              ['<code>sep.join(list)</code>', 'Siyahı elementlərini sətirdə birləşdirir', '<code>"-".join(["a","b"])</code> → <code>"a-b"</code>'],
              ['<code>.strip()</code>', 'Başlanğıc və sondakı boşluqları silir', '<code>"  salam  ".strip()</code> → <code>"salam"</code>'],
              ['<code>.isdigit()</code> / <code>.isalpha()</code>', 'Yalnız rəqəmlərdən / hərflərdən ibarətdirmi?', '<code>"123".isdigit()</code> → <code>True</code>']
            ]
          },
          {
            type: 'code',
            title: 'Sətir metodları və kəsmə (slicing)',
            code: `s = "  İnformatika 2025  "
temiz = s.strip()
print("Təmiz:", temiz)
print("Böyük:", temiz.upper())
print("Başlıq:", "azərbaycan respublikası".title())
print("'a' sayı:", temiz.count("a"))
print("'2025' indeksi:", temiz.find("2025"))
print("Əvəzləmə:", temiz.replace("2025", "DİM"))

sozler = "Python Java C++".split(" ")
print("Siyahı:", sozler)
print("Birləşmiş:", " | ".join(sozler))

metn = "ABİTURİYENT"
print("İlk 3 hərf:", metn[:3])
print("Tərsinə:", metn[::-1])
print("Rəqəmdir?:", "2025".isdigit(), "| Hərfdir?:", "Bakı".isalpha())`
          }
        ]
      },
      {
        id: 'm2-l3',
        title: 'Hər İkisi ilə İşləyən Ümumi Funksiyalar və Operatorlar',
        summary: 'Həm sətir, həm də siyahı/ədədlər ilə işləyən len(), type(), str(), sorted(), reversed(), in, +, *.',
        blocks: [
          {
            type: 'text',
            html: `
              <p>Aşağıdakı funksiya və operatorlar <strong>həm sətirlər (<code>str</code>), həm də siyahılar (<code>list</code>)</strong> üzərində eyni məntiqlə işləyir (bəziləri ədədlərlə də işləyir):</p>
            `
          },
          {
            type: 'table',
            headers: ['Funksiya / Operator', 'Təyinatı', 'Sətirdə və Siyahıda nümunə'],
            rows: [
              ['<code>len(x)</code>', 'Uzunluğu (simvol və ya element sayını) tapır', '<code>len("Bakı") → 4</code>, <code>len([1,2,3]) → 3</code>'],
              ['<code>type(x)</code>', 'Obyektin tipini göstərir', '<code>type("a") → str</code>, <code>type(5) → int</code>'],
              ['<code>str(x)</code>', 'İstənilən obyekti sətrə çevirir', '<code>str(123) → "123"</code>, <code>str([1,2]) → "[1, 2]"</code>'],
              ['<code>sorted(x)</code>', 'Elementləri artan sıra ilə yeni siyahıda qaytarır', '<code>sorted("cba") → ["a","b","c"]</code>, <code>sorted([3,1,2]) → [1,2,3]</code>'],
              ['<code>reversed(x)</code>', 'Ardıcıllığı tərsinə çevirən iterator qaytarır', '<code>list(reversed([1,2,3])) → [3,2,1]</code>'],
              ['<code>in</code> / <code>not in</code>', 'Elementin olub-olmadığını yoxlayır', '<code>"a" in "alma" → True</code>, <code>5 not in [1,2] → True</code>'],
              ['<code>+</code> (birləşdirmə)', 'İki sətri və ya iki siyahını birləşdirir', '<code>"Py"+"thon"</code>, <code>[1,2]+[3]</code>'],
              ['<code>*</code> (təkrarlama)', 'Sətri və ya siyahını n dəfə təkrarlayır', '<code>"Ha"*3 → "HaHaHa"</code>, <code>[0]*4 → [0,0,0,0]</code>']
            ]
          },
          {
            type: 'code',
            title: 'Ümumi funksiyalar və operatorlar',
            code: `s = "python"
arr = [40, 10, 30, 20]

print("Uzunluqlar:", len(s), len(arr))
print("Sıralanmış sətir:", sorted(s))
print("Sıralanmış siyahı:", sorted(arr))
print("Tərsinə sətir:", "".join(reversed(s)))
print("Tərsinə siyahı:", list(reversed(arr)))

print("'th' var?:", "th" in s)
print("50 yoxdur?:", 50 not in arr)
print("Birləşdirmə:", s + "3", arr + [50])
print("Təkrarlama:", "Az" * 3, [1, 0] * 3)`
          }
        ]
      },
      {
        id: 'm2-l4',
        title: 'İstifadəçi Funksiyaları (def)',
        summary: 'Funksiya təyini, parametrlər, arqumentlər, return vs print(), lokal və qlobal dəyişənlər.',
        blocks: [
          {
            type: 'text',
            html: `
              <p><strong>İstifadəçi funksiyası</strong> <code>def</code> açar sözü ilə təyin olunur. DİM tapşırıqlarında <code>return</code> və <code>print()</code> fərqi çox vacibdir:</p>
              <ul>
                <li><code>print()</code> — nəticəni yalnız ekrana çap edir, funksiya isə <code>None</code> qaytarır.</li>
                <li><code>return</code> — nəticəni funksiyanı çağıran yerə qaytarır və funksiyanın işini bitirir.</li>
                <li><strong>Lokal dəyişən</strong> — funksiyanın daxilində yaradılır və yalnız orada görünür. <strong>Qlobal dəyişən</strong> — əsas proqramda yaradılır (dəyişmək üçün <code>global</code> yazılır).</li>
              </ul>
            `
          },
          {
            type: 'code',
            title: 'def, return, lokal və qlobal dəyişənlər',
            code: `saygac = 100  # Qlobal dəyişən

def duzbucaqli_sahe(eni, uzunu):
    sahe = eni * uzunu  # Lokal dəyişən
    return sahe

def artir():
    global saygac
    saygac += 1

netice = duzbucaqli_sahe(5, 8)
print("Sahə:", netice)

artir()
print("Qlobal sayğac:", saygac)`
          }
        ]
      }
    ]
  },
  {
    id: 'modul-3',
    number: 3,
    title: 'Modul 3: Hər Üç Alqoritm Növü',
    shortTitle: 'Alqoritm Növləri',
    description: 'Xətti, Budaqlanan (blok-sxem müqayisəsi ilə) və Dövri (for, while, break, continue, cəm/hasil/sayğac) alqoritmlər.',
    lessons: [
      {
        id: 'm3-l1',
        title: 'Xətti Alqoritmlər',
        summary: 'Ardıcıl yerinə yetirilən hesablamalar (perimetr, sahə, ölçü vahidlərinin çevrilməsi).',
        blocks: [
          {
            type: 'text',
            html: `
              <p><strong>Xətti alqoritm</strong> — bütün əmrlərin yazıldığı ardıcıllıqla, heç bir şərt və ya təkrar olmadan bir dəfə icra olunduğu alqoritm növüdür.</p>
            `
          },
          {
            type: 'code',
            title: 'Düzbucaqlının perimetri, sahəsi və saniyə çevrilməsi',
            stdin: '6\n4\n3665',
            code: `# 1. Perimetr və sahə
a = float(input("Eni: "))
b = float(input("Uzunu: "))
P = 2 * (a + b)
S = a * b
print("Perimetr:", P, "Sahə:", S)

# 2. Saniyəni saat, dəqiqə, saniyəyə çevirmə
saniye = int(input("Ümumi saniyə: "))
saat = saniye // 3600
deqiqe = (saniye % 3600) // 60
qaliq_san = saniye % 60
print(f"{saat} saat, {deqiqe} dəqiqə, {qaliq_san} saniyə")`
          }
        ]
      },
      {
        id: 'm3-l2',
        title: 'Budaqlanan Alqoritmlər (if / elif / else)',
        summary: 'Şərt operatorları və blok-sxem məntiqi ilə müqayisə.',
        blocks: [
          {
            type: 'text',
            html: `
              <p><strong>Budaqlanan alqoritm</strong> — müəyyən şərtdən asılı olaraq icra istiqamətinin seçildiyi alqoritmdir. Python-da <code>if</code>, <code>elif</code>, <code>else</code> operatorları ilə qurulur.</p>
            `
          },
          {
            type: 'svg',
            caption: 'Budaqlanan alqoritmin blok-sxem məntiqi (Ədədin işarəsinin yoxlanılması)',
            svg: `
              <svg width="460" height="230" viewBox="0 0 460 230" xmlns="http://www.w3.org/2000/svg" style="font-family: Inter, sans-serif;">
                <defs>
                  <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
                  </marker>
                </defs>
                <!-- Şərt rombu -->
                <polygon points="230,15 315,55 230,95 145,55" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
                <text x="230" y="60" text-anchor="middle" font-size="13" font-weight="700" fill="#1e3a8a">x &gt; 0 ?</text>
                <!-- Hə qolu -->
                <line x1="145" y1="55" x2="75" y2="55" stroke="#64748b" stroke-width="2"/>
                <line x1="75" y1="55" x2="75" y2="115" stroke="#64748b" stroke-width="2" marker-end="url(#arrow)"/>
                <text x="105" y="47" font-size="12" font-weight="700" fill="#059669">Hə (True)</text>
                <rect x="20" y="120" width="110" height="40" rx="6" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
                <text x="75" y="145" text-anchor="middle" font-size="12" font-weight="600" fill="#065f46">"Müsbət"</text>
                <!-- Yox qolu -> ikinci şərt -->
                <line x1="315" y1="55" x2="380" y2="55" stroke="#64748b" stroke-width="2"/>
                <line x1="380" y1="55" x2="380" y2="95" stroke="#64748b" stroke-width="2" marker-end="url(#arrow)"/>
                <text x="345" y="47" font-size="12" font-weight="700" fill="#dc2626">Yox</text>
                <polygon points="380,100 445,132 380,164 315,132" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
                <text x="380" y="137" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">x &lt; 0 ?</text>
                <line x1="315" y1="132" x2="255" y2="132" stroke="#64748b" stroke-width="2"/>
                <line x1="255" y1="132" x2="255" y2="178" stroke="#64748b" stroke-width="2" marker-end="url(#arrow)"/>
                <text x="285" y="124" font-size="11" font-weight="700" fill="#059669">Hə</text>
                <rect x="205" y="182" width="100" height="36" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>
                <text x="255" y="205" text-anchor="middle" font-size="12" font-weight="600" fill="#991b1b">"Mənfi"</text>
                <line x1="380" y1="164" x2="380" y2="178" stroke="#64748b" stroke-width="2" marker-end="url(#arrow)"/>
                <rect x="330" y="182" width="100" height="36" rx="6" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>
                <text x="380" y="205" text-anchor="middle" font-size="12" font-weight="600" fill="#334155">"Sıfır"</text>
              </svg>
            `
          },
          {
            type: 'code',
            title: 'Budaqlanan alqoritm — DİM Bal qiymətləndirməsi',
            stdin: '615',
            code: `bal = int(input("İmtahan balı (0-700): "))

if bal < 0 or bal > 700:
    print("Yanlış bal!")
elif bal >= 600:
    print("Əla nəticə! (Prezident təqaüdü şansı)")
elif bal >= 400:
    print("Yaxşı nəticə!")
elif bal >= 200:
    print("Keçid balı toplandı.")
else:
    print("Təəssüf, bal yetərli deyil.")`
          }
        ]
      },
      {
        id: 'm3-l3',
        title: 'Dövri Alqoritmlər (for, while, break, continue)',
        summary: 'range(), for və while dövrləri, break/continue, cəm (s=0), hasil (p=1) və sayğac (k=0) şablonları.',
        blocks: [
          {
            type: 'text',
            html: `
              <p><strong>Dövri alqoritm</strong> — müəyyən əmrlər ardıcıllığının bir neçə dəfə təkrar icra olunmasıdır.</p>
              <ul>
                <li><code>range(start, stop, step)</code> — <code>stop</code> qiyməti daxil deyil!</li>
                <li><code>break</code> — dövrü dərhal dayandırır və dövrdən çıxır.</li>
                <li><code>continue</code> — cari addımı ötürüb dövrün növbəti addımına keçir.</li>
                <li><strong>Akumulyator və Sayğac şablonları:</strong> Cəm üçün <code>s = 0</code>, hasil üçün <code>p = 1</code>, sayğac üçün <code>k = 0</code> başlanğıc qiymətləri verilir.</li>
              </ul>
            `
          },
          {
            type: 'code',
            title: 'Cəm (s=0), Hasil (p=1), Sayğac (k=0) və break/continue',
            code: `# 1-dən 10-a qədər cüt ədədlərin cəmi, hasili və sayı
s = 0
p = 1
k = 0

for i in range(1, 11):
    if i % 2 != 0:
        continue  # tək ədədləri ötür
    s += i
    p *= i
    k += 1

print("Cəm:", s, "| Hasil:", p, "| Say:", k)

# while və break nümunəsi
n = 1
while n <= 10:
    if n == 5:
        break
    print(n, end=" ")
    n += 1`
          }
        ]
      }
    ]
  },
  {
    id: 'modul-4',
    number: 4,
    title: 'Modul 4: Klassik DİM Alqoritmik Məsələləri',
    shortTitle: 'Klassik DİM Məsələləri',
    description: 'DİM imtahanlarında mütəmadi düşən 6 klassik alqoritmin dəyişən izləmə cədvəli və icra olunan Python kodu.',
    lessons: [
      {
        id: 'm4-l1',
        title: '1. Kvadrat Tənliyin Diskriminantı və Kökləri',
        summary: 'ax² + bx + c = 0 tənliyinin həlli (D > 0, D == 0, D < 0 halları).',
        blocks: [
          {
            type: 'text',
            html: `
              <p>Kvadrat tənlikdə diskriminant <code>D = b² - 4ac</code> düsturu ilə tapılır:</p>
              <ul>
                <li><code>D > 0</code> olduqda 2 müxtəlif həqiqi kök var: <code>x1 = (-b + √D) / (2a)</code>, <code>x2 = (-b - √D) / (2a)</code></li>
                <li><code>D == 0</code> olduqda 1 (iki bərabər) kök var: <code>x = -b / (2a)</code></li>
                <li><code>D < 0</code> olduqda həqiqi kök yoxdur.</li>
              </ul>
            `
          },
          {
            type: 'trace',
            title: 'İzləmə cədvəli (a = 1, b = -5, c = 6 üçün)',
            headers: ['Dəyişən', 'Hesablama', 'Qiymət'],
            rows: [
              ['<code>D</code>', '<code>(-5)**2 - 4*1*6 = 25 - 24</code>', '<code>1</code>'],
              ['<code>D > 0</code>', '<code>1 > 0</code> (Doğru)', '<code>True</code>'],
              ['<code>x1</code>', '<code>(5 + 1) / 2</code>', '<code>3.0</code>'],
              ['<code>x2</code>', '<code>(5 - 1) / 2</code>', '<code>2.0</code>']
            ]
          },
          {
            type: 'code',
            title: 'Kvadrat tənliyin həlli',
            stdin: '1\n-5\n6',
            code: `import math

a = float(input("a = "))
b = float(input("b = "))
c = float(input("c = "))

D = b ** 2 - 4 * a * c
print("Diskriminant D =", D)

if D > 0:
    x1 = (-b + math.sqrt(D)) / (2 * a)
    x2 = (-b - math.sqrt(D)) / (2 * a)
    print("İki kök var:", x1, "və", x2)
elif D == 0:
    x = -b / (2 * a)
    print("Bir kök var:", x)
else:
    print("Həqiqi kökü yoxdur.")`
          }
        ]
      },
      {
        id: 'm4-l2',
        title: '2. Faktorialın Hesablanması (for və while)',
        summary: 'n! = 1 × 2 × ... × n hasilinin hər iki dövr növü ilə hesablanması.',
        blocks: [
          {
            type: 'trace',
            title: 'İzləmə cədvəli (n = 4 üçün for dövrü)',
            headers: ['Addım', 'i', 'f = f * i'],
            rows: [
              ['Başlanğıc', '—', '<code>1</code>'],
              ['1', '<code>1</code>', '<code>1 * 1 = 1</code>'],
              ['2', '<code>2</code>', '<code>1 * 2 = 2</code>'],
              ['3', '<code>3</code>', '<code>2 * 3 = 6</code>'],
              ['4', '<code>4</code>', '<code>6 * 4 = 24</code>']
            ]
          },
          {
            type: 'code',
            title: 'Faktorial (for və while versiyaları)',
            stdin: '5',
            code: `n = int(input("n = "))

# 1. for dövrü ilə
f_for = 1
for i in range(1, n + 1):
    f_for *= i
print("for ilə:", f_for)

# 2. while dövrü ilə
f_while = 1
k = 1
while k <= n:
    f_while *= k
    k += 1
print("while ilə:", f_while)`
          }
        ]
      },
      {
        id: 'm4-l3',
        title: '3. Ədədi Orta, Həndəsi Orta və Rəqəmlərin Ayrılması',
        summary: 'Siyahı üzərində ədədi/həndəsi orta və % 10, // 10 ilə ədədin rəqəmlərinin cəmi və hasili.',
        blocks: [
          {
            type: 'text',
            html: `
              <p>Natural ədədin rəqəmlərini ayırmaq üçün DİM-in standart alqoritmi: <code>n % 10</code> sonuncu rəqəmi verir, <code>n //= 10</code> isə sonuncu rəqəmi atır.</p>
            `
          },
          {
            type: 'trace',
            title: 'İzləmə cədvəli (n = 245 üçün rəqəmlərin cəmi və hasili)',
            headers: ['Addım', 'n (əvvəl)', 'reqem = n % 10', 'cem', 'hasil', 'n = n // 10'],
            rows: [
              ['1', '<code>245</code>', '<code>5</code>', '<code>0 + 5 = 5</code>', '<code>1 * 5 = 5</code>', '<code>24</code>'],
              ['2', '<code>24</code>', '<code>4</code>', '<code>5 + 4 = 9</code>', '<code>5 * 4 = 20</code>', '<code>2</code>'],
              ['3', '<code>2</code>', '<code>2</code>', '<code>9 + 2 = 11</code>', '<code>20 * 2 = 40</code>', '<code>0</code> (Dövr bitir)']
            ]
          },
          {
            type: 'code',
            title: 'Rəqəmlərin cəmi, hasili, ədədi və həndəsi ortası',
            stdin: '245',
            code: `n = int(input("Natural ədəd: "))
temp = n
cem = 0
hasil = 1
say = 0

while temp > 0:
    reqem = temp % 10
    cem += reqem
    hasil *= reqem
    say += 1
    temp //= 10

ededi_orta = cem / say
hendesi_orta = hasil ** (1 / say)

print("Rəqəmlərin cəmi:", cem)
print("Rəqəmlərin hasili:", hasil)
print("Ədədi orta:", round(ededi_orta, 2))
print("Həndəsi orta:", round(hendesi_orta, 2))`
          }
        ]
      },
      {
        id: 'm4-l4',
        title: '4. Fibonaççi Ardıcıllığı',
        summary: 'Hər sonrakı həddi özündən əvvəlki iki həddin cəminə bərabər olan ardıcıllıq.',
        blocks: [
          {
            type: 'trace',
            title: 'İzləmə cədvəli (İlk 6 hədd: a = 1, b = 1)',
            headers: ['Addım', 'Çap (a)', 'Yeni a, b = b, a + b'],
            rows: [
              ['1', '<code>1</code>', '<code>a=1, b=2</code>'],
              ['2', '<code>1</code>', '<code>a=2, b=3</code>'],
              ['3', '<code>2</code>', '<code>a=3, b=5</code>'],
              ['4', '<code>3</code>', '<code>a=5, b=8</code>'],
              ['5', '<code>5</code>', '<code>a=8, b=13</code>'],
              ['6', '<code>8</code>', '<code>a=13, b=21</code>']
            ]
          },
          {
            type: 'code',
            title: 'İlk n Fibonaççi ədədinin tapılması',
            stdin: '8',
            code: `n = int(input("Neçə Fibonaççi həddi çap olunsun? "))
a, b = 1, 1

for i in range(n):
    print(a, end=" ")
    a, b = b, a + b`
          }
        ]
      },
      {
        id: 'm4-l5',
        title: '5. Armstronq Ədədləri və Sadə/Mürəkkəb Ədədlər',
        summary: 'Rəqəmlərinin n-ci dərəcədən qüvvətləri cəmi özünə bərabər olan ədədlər və bölənlərin sayına görə sadəlik yoxlanışı.',
        blocks: [
          {
            type: 'trace',
            title: 'İzləmə cədvəli (153 Armstronq ədədidirmi? k = 3 rəqəm)',
            headers: ['Addım', 'temp', 'reqem', 'cem += reqem ** 3'],
            rows: [
              ['1', '<code>153</code>', '<code>3</code>', '<code>0 + 27 = 27</code>'],
              ['2', '<code>15</code>', '<code>5</code>', '<code>27 + 125 = 152</code>'],
              ['3', '<code>1</code>', '<code>1</code>', '<code>152 + 1 = 153 == 153 (Bəli!)</code>']
            ]
          },
          {
            type: 'code',
            title: 'Armstronq və Sadə/Mürəkkəb ədəd yoxlanışı',
            stdin: '153\n29',
            code: `# 1. Armstronq ədədi yoxlanışı
num = int(input("Armstronq üçün ədəd: "))
k = len(str(num))
temp = num
cem = 0
while temp > 0:
    cem += (temp % 10) ** k
    temp //= 10
print(num, "Armstronqdur" if cem == num else "Armstronq deyil")

# 2. Sadə / Mürəkkəb ədəd yoxlanışı
p = int(input("Sadəlik üçün ədəd: "))
if p < 2:
    print("Nə sadə, nə mürəkkəbdir")
else:
    sadedir = True
    for i in range(2, int(p ** 0.5) + 1):
        if p % i == 0:
            sadedir = False
            break
    print(p, "Sadə ədəddir" if sadedir else "Mürəkkəb ədəddir")`
          }
        ]
      },
      {
        id: 'm4-l6',
        title: '6. ƏBOB və ƏKOB Alqoritmləri',
        summary: 'Evklid alqoritmi ilə ƏBOB və ƏBOB(a,b) * ƏKOB(a,b) = a * b düsturu.',
        blocks: [
          {
            type: 'trace',
            title: 'Evklid Alqoritmi İzləmə Cədvəli (a = 48, b = 18)',
            headers: ['Addım', 'a', 'b', 'a, b = b, a % b'],
            rows: [
              ['1', '<code>48</code>', '<code>18</code>', '<code>a=18, b=12</code>'],
              ['2', '<code>18</code>', '<code>12</code>', '<code>a=12, b=6</code>'],
              ['3', '<code>12</code>', '<code>6</code>', '<code>a=6, b=0</code> (Dayanır, ƏBOB = 6)']
            ]
          },
          {
            type: 'code',
            title: 'Evklid alqoritmi ilə ƏBOB və ƏKOB',
            stdin: '48\n18',
            code: `a = int(input("a = "))
b = int(input("b = "))

x, y = a, b
while y != 0:
    x, y = y, x % y

ebob = x
ekob = (a * b) // ebob

print("ƏBOB:", ebob)
print("ƏKOB:", ekob)`
          }
        ]
      }
    ]
  }
];
