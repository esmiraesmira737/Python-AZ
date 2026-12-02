/**
 * PyAz Akademiya — DİM Tipli Situasiya Məsələləri (5 Situasiya, hər biri 3 alt-tapşırıqla)
 */
window.SITUATION_TASKS = [
  {
    id: 'sit-1',
    number: 1,
    title: 'Situasiya 1: Abituriyentlərin Sınaq İmtahanı Nəticələri',
    context: 'Təhsil mərkəzində 11-ci sinif şagirdlərinin sınaq imtahanından topladığı ballar siyahı şəklində saxlanılır (məsələn: <code>ballar = [420, 615, 290, 580, 670, 185]</code>). Mərkəz rəhbərliyi 500 və daha yuxarı bal toplayan şagirdlərin sayını və onların orta balını hesablamaq istəyir.',
    subquestions: [
      {
        label: '1-ci alt-sual (Alqoritmin təhlili)',
        prompt: 'Bu məsələnin həlli üçün hansı alqoritm strukturlarından istifadə olunmalıdır və sayğac dəyişəninin başlanğıc qiyməti neçə götürülməlidir?',
        answerHint: 'Dövri (for) və budaqlanan (if) alqoritm strukturları birlikdə istifadə olunur. Sayğac (k = 0) və cəm (s = 0) başlanğıcda 0 götürülür.'
      },
      {
        label: '2-ci alt-sual (Buraxılmış sətirlərin tamamlanması)',
        prompt: 'Aşağıdakı kod parçasında <code>___1___</code> və <code>___2___</code> yerinə nə yazılmalıdır?',
        codeSnippet: `k = 0
s = 0
for b in ballar:
    if ___1___:
        s += b
        ___2___
print("Orta bal:", s / k)`,
        answerHint: '___1___ yerinə b >= 500, ___2___ yerinə isə k += 1 yazılmalıdır.'
      },
      {
        label: '3-cü alt-sual (Tam def funksiyasının yazılması)',
        prompt: 'Parametr kimi <code>ballar</code> siyahısını qəbul edən və 500-dən (500 daxil) yuxarı balların ədədi ortasını (2 onluq mərtəbəyə qədər yuvarlaqlaşdırılmış, əgər belə bal yoxdursa <code>0</code>) qaytaran <code>yuksek_orta(ballar)</code> funksiyasını yazın.'
      }
    ],
    functionName: 'yuksek_orta',
    starterCode: `def yuksek_orta(ballar):
    # Kodunuzu bura yazın
    pass`,
    testCases: [
      { call: 'yuksek_orta([420, 615, 290, 580, 670])', expected: '621.67' },
      { call: 'yuksek_orta([500, 600])', expected: '550.0' },
      { call: 'yuksek_orta([100, 300, 450])', expected: '0' }
    ],
    solutionCode: `def yuksek_orta(ballar):
    s = 0
    k = 0
    for b in ballar:
        if b >= 500:
            s += b
            k += 1
    if k == 0:
        return 0
    return round(s / k, 2)`,
    solutionExplanation: 'Siyahıdakı hər bir bal yoxlanılır: əgər b >= 500 olarsa, cəmə (s) əlavə edilir və sayğac (k) 1 vahid artırılır. Sonda sıfıra bölmə xətasının qarşısını almaq üçün k == 0 halı yoxlanılır, əks halda round(s / k, 2) qaytarılır.'
  },
  {
    id: 'sit-2',
    number: 2,
    title: 'Situasiya 2: Şifrə Təhlükəsizliyinin Yoxlanılması',
    context: 'Onlayn imtahan portalında qeydiyyat zamanı istifadəçinin daxil etdiyi şifrənin təhlükəsizliyi yoxlanılır. Qaydaya görə, etibarlı şifrə ən azı 8 simvoldan ibarət olmalı, tərkibində ən azı 1 böyük hərf və ən azı 1 rəqəm olmalıdır.',
    subquestions: [
      {
        label: '1-ci alt-sual (Alqoritmin təhlili)',
        prompt: 'Simvolun rəqəm və ya böyük hərf olub-olmadığını yoxlamaq üçün Python-da hansı sətir metodlarından istifadə etmək olar?',
        answerHint: 'Rəqəm üçün .isdigit(), böyük hərf üçün .isupper() (və ya c == c.upper() and c.isalpha()) metodlarından istifadə olunur.'
      },
      {
        label: '2-ci alt-sual (Buraxılmış sətirlərin tamamlanması)',
        prompt: 'Şifrənin uzunluğunu və rəqəm olub-olmadığını yoxlayan hissədə <code>___1___</code> və <code>___2___</code> yerinə uyğun ifadələri müəyyən edin:',
        codeSnippet: `if ___1___ < 8:
    return False
reqem_var = False
for ch in sifre:
    if ___2___:
        reqem_var = True`,
        answerHint: '___1___ yerinə len(sifre), ___2___ yerinə isə ch.isdigit() yazılmalıdır.'
      },
      {
        label: '3-cü alt-sual (Tam def funksiyasının yazılması)',
        prompt: 'Parametr kimi <code>sifre</code> sətrini qəbul edən və şifrə bütün qaydalara (uzunluq ≥ 8, ən azı 1 böyük hərf, ən azı 1 rəqəm) uyğundursa <code>True</code>, əks halda <code>False</code> qaytaran <code>etibarli_sifre(sifre)</code> funksiyasını yazın.'
      }
    ],
    functionName: 'etibarli_sifre',
    starterCode: `def etibarli_sifre(sifre):
    # Kodunuzu bura yazın
    pass`,
    testCases: [
      { call: 'etibarli_sifre("Baki2025")', expected: 'True' },
      { call: 'etibarli_sifre("baki2025")', expected: 'False' },
      { call: 'etibarli_sifre("Baki")', expected: 'False' },
      { call: 'etibarli_sifre("Azerbaycan")', expected: 'False' }
    ],
    solutionCode: `def etibarli_sifre(sifre):
    if len(sifre) < 8:
        return False
    boyuk_var = False
    reqem_var = False
    for ch in sifre:
        if ch.isupper():
            boyuk_var = True
        if ch.isdigit():
            reqem_var = True
    return boyuk_var and reqem_var`,
    solutionExplanation: 'Əvvəlcə len(sifre) < 8 şərti yoxlanılır. Daha sonra dövr vasitəsilə hər simvolun böyük hərf (ch.isupper()) və ya rəqəm (ch.isdigit()) olduğu yoxlanılıb məntiqi bayraqlar True edilir. Sonda hər iki bayrağın True olması qaytarılır.'
  },
  {
    id: 'sit-3',
    number: 3,
    title: 'Situasiya 3: Bankomat (ATM) Əsginas Hesablayıcısı',
    context: 'Bankomat istifadəçinin istədiyi məbləği (10-un misli olan natural ədəd) minimum sayda əsginasla verməlidir. Bankomatda yalnız <code>100</code>, <code>50</code>, <code>20</code> və <code>10</code> manatlıq əsginaslar mövcuddur.',
    subquestions: [
      {
        label: '1-ci alt-sual (Alqoritmin təhlili)',
        prompt: 'Məbləğdən müəyyən nominalda neçə əsginas düşdüyünü və qalan məbləği tapmaq üçün hansı riyazi operatorlar istifadə olunur?',
        answerHint: 'Əsginas sayını tapmaq üçün tam bölmə (//), qalan məbləği tapmaq üçün isə qalıq (%) operatoru istifadə olunur.'
      },
      {
        label: '2-ci alt-sual (Buraxılmış sətirlərin tamamlanması)',
        prompt: '100 və 50 manatlıqların hesablanması hissəsində boşluqları tamamlayın:',
        codeSnippet: `say_100 = mebleg ___1___ 100
mebleg = mebleg ___2___ 100`,
        answerHint: '___1___ yerinə //, ___2___ yerinə isə % yazılmalıdır.'
      },
      {
        label: '3-cü alt-sual (Tam def funksiyasının yazılması)',
        prompt: 'Parametr kimi <code>mebleg</code> qəbul edən və veriləcək <strong>ümumi minimum əsginas sayını</strong> qaytaran <code>esginas_sayi(mebleg)</code> funksiyasını yazın. (Əgər məbləğ 10-a bölünmürsə və ya ≤ 0-dırsa, <code>-1</code> qaytarsın).'
      }
    ],
    functionName: 'esginas_sayi',
    starterCode: `def esginas_sayi(mebleg):
    # Kodunuzu bura yazın
    pass`,
    testCases: [
      { call: 'esginas_sayi(280)', expected: '5' },
      { call: 'esginas_sayi(150)', expected: '2' },
      { call: 'esginas_sayi(75)', expected: '-1' }
    ],
    solutionCode: `def esginas_sayi(mebleg):
    if mebleg <= 0 or mebleg % 10 != 0:
        return -1
    say = 0
    for nom in [100, 50, 20, 10]:
        say += mebleg // nom
        mebleg %= nom
    return say`,
    solutionExplanation: '280 AZN üçün: 2 ədəd 100-lük (qalıq 80), 1 ədəd 50-lik (qalıq 30), 1 ədəd 20-lik (qalıq 10), 1 ədəd 10-luq -> cəmi 5 əsginas.'
  },
  {
    id: 'sit-4',
    number: 4,
    title: 'Situasiya 4: Elektrik Enerjisi Sərfiyyatı Tarifləri',
    context: 'Kommunal xidmət sistemi aylıq elektrik enerjisi sərfiyyatına (kVt·saat) görə ödənişi pilləli tariflə hesablayır: ilk 200 kVt·saat üçün 1 kVt·saat = 0.08 AZN, 200-dən artıq olan hissə üçün isə 1 kVt·saat = 0.13 AZN hesablanır.',
    subquestions: [
      {
        label: '1-ci alt-sual (Alqoritmin təhlili)',
        prompt: 'Əgər istifadəçi ayda 250 kVt·saat enerji sərf edibsə, neçə kVt·saat 0.08 AZN, neçə kVt·saat 0.13 AZN tarifi ilə hesablanacaq?',
        answerHint: 'İlk 200 kVt·saat 0.08 AZN-dən (16 AZN), artıq qalan 250 - 200 = 50 kVt·saat isə 0.13 AZN-dən (6.5 AZN) hesablanacaq. Cəmi: 22.5 AZN.'
      },
      {
        label: '2-ci alt-sual (Buraxılmış sətirlərin tamamlanması)',
        prompt: '200-dən yuxarı sərfiyyat üçün düsturu tamamlayın:',
        codeSnippet: `if kvt <= 200:
    mebleg = kvt * 0.08
else:
    mebleg = 200 * 0.08 + (___1___) * 0.13`,
        answerHint: '___1___ yerinə kvt - 200 yazılmalıdır.'
      },
      {
        label: '3-cü alt-sual (Tam def funksiyasının yazılması)',
        prompt: 'Parametr kimi <code>kvt</code> qəbul edən və ödəniləcək məbləği (<code>round(..., 2)</code> ilə) qaytaran <code>isiq_pulu(kvt)</code> funksiyasını yazın.'
      }
    ],
    functionName: 'isiq_pulu',
    starterCode: `def isiq_pulu(kvt):
    # Kodunuzu bura yazın
    pass`,
    testCases: [
      { call: 'isiq_pulu(150)', expected: '12.0' },
      { call: 'isiq_pulu(250)', expected: '22.5' },
      { call: 'isiq_pulu(200)', expected: '16.0' }
    ],
    solutionCode: `def isiq_pulu(kvt):
    if kvt <= 200:
        mebleg = kvt * 0.08
    else:
        mebleg = 200 * 0.08 + (kvt - 200) * 0.13
    return round(mebleg, 2)`,
    solutionExplanation: 'kvt <= 200 olduqda birbaşa 0.08-ə vurulur. 200-dən böyük olduqda ilk 200 hissə 0.08-ə, artıq hissə (kvt - 200) isə 0.13-ə vurulub toplanır.'
  },
  {
    id: 'sit-5',
    number: 5,
    title: 'Situasiya 5: Elektron Gündəlikdə Söz və Rəqəm Statistikası',
    context: 'Müəllim şagirdlərin göndərdiyi mətn tapşırıqlarını avtomatik analiz etmək üçün kiçik bir proqram hazırlayır. Proqram cümlədəki sözlərin sayını və ən uzun sözün uzunluğunu tapmalıdır.',
    subquestions: [
      {
        label: '1-ci alt-sual (Alqoritmin təhlili)',
        prompt: 'Cümləni sözlərə ayırmaq üçün Python-da hansı metoddan istifadə edilir və artıq boşluqlar varsa necə davranır?',
        answerHint: 'Boş parametrsiz .split() metodu cümləni boşluqlara görə sözlər siyahısına bölür və artıq boşluqları avtomatik nəzərə almır.'
      },
      {
        label: '2-ci alt-sual (Buraxılmış sətirlərin tamamlanması)',
        prompt: 'Ən uzun sözün uzunluğunu tapan dövrü tamamlayın:',
        codeSnippet: `sozler = metn.split()
maks_uzunluq = 0
for s in sozler:
    if ___1___ > maks_uzunluq:
        maks_uzunluq = ___2___`,
        answerHint: '___1___ və ___2___ yerinə len(s) yazılmalıdır.'
      },
      {
        label: '3-cü alt-sual (Tam def funksiyasının yazılması)',
        prompt: 'Parametr kimi <code>metn</code> sətrini qəbul edən və <code>[soz_sayi, en_uzun_soz_uzunlugu]</code> şəklində 2 elementli siyahı qaytaran <code>metn_analiz(metn)</code> funksiyasını yazın.'
      }
    ],
    functionName: 'metn_analiz',
    starterCode: `def metn_analiz(metn):
    # Kodunuzu bura yazın
    pass`,
    testCases: [
      { call: 'metn_analiz("Python dili cox maraqlidir")', expected: '[4, 10]' },
      { call: 'metn_analiz("  Baki   Gence  ")', expected: '[2, 5]' },
      { call: 'metn_analiz("")', expected: '[0, 0]' }
    ],
    solutionCode: `def metn_analiz(metn):
    sozler = metn.split()
    maks = 0
    for s in sozler:
        if len(s) > maks:
            maks = len(s)
    return [len(sozler), maks]`,
    solutionExplanation: 'metn.split() boş sətir üçün [] qaytarır, buna görə len(sozler) = 0 və maks = 0 olur. Digər hallarda hər sözün uzunluğu müqayisə edilərək maksimum tapılır.'
  }
];
