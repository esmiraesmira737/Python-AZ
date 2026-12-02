/**
 * PyAz Akademiya — İnteraktiv Yaddaş Vərəqi (Cheat-Sheet)
 */
window.CHEATSHEET_ITEMS = [
  // Sətir metodları
  { cat: 'setir', name: '.upper()', desc: 'Sətrin bütün simvollarını böyük hərfə çevirir.', example: 'print("Bakı".upper())' },
  { cat: 'setir', name: '.lower()', desc: 'Sətrin bütün simvollarını kiçik hərfə çevirir.', example: 'print("BAKI".lower())' },
  { cat: 'setir', name: '.capitalize()', desc: 'Yalnız ilk simvolu böyüdür, qalanlarını kiçildir.', example: 'print("python dili".capitalize())' },
  { cat: 'setir', name: '.title()', desc: 'Sətirdəki hər sözün ilk hərfini böyüdür.', example: 'print("azərbaycan dili".title())' },
  { cat: 'setir', name: '.count(sub)', desc: 'Alt sətrin neçə dəfə təkrarlandığını qaytarır.', example: 'print("informatika".count("i"))' },
  { cat: 'setir', name: '.find(sub)', desc: 'Alt sətrin ilk rast gəlinən indeksini qaytarır (tapılmasa -1).', example: 'print("python".find("th"))' },
  { cat: 'setir', name: '.replace(a, b)', desc: 'Sətirdəki bütün a alt sətirlərini b ilə əvəz edir.', example: 'print("2024-cü il".replace("4", "5"))' },
  { cat: 'setir', name: '.split(sep)', desc: 'Sətri ayırıcıya görə sözlər siyahısına bölür.', example: 'print("a,b,c".split(","))' },
  { cat: 'setir', name: 'sep.join(list)', desc: 'Siyahıdakı sətirləri sep ayırıcısı ilə birləşdirir.', example: 'print("-".join(["11", "ci", "sinif"]))' },
  { cat: 'setir', name: '.strip()', desc: 'Sətrin əvvəlindəki və sonundakı boşluqları silir.', example: 'print("  salam  ".strip())' },
  { cat: 'setir', name: '.isdigit()', desc: 'Sətrin bütün simvolları rəqəmdirsə True qaytarır.', example: 'print("2025".isdigit())' },
  { cat: 'setir', name: '.isalpha()', desc: 'Sətrin bütün simvolları hərfdirsə True qaytarır.', example: 'print("Bakı".isalpha())' },
  { cat: 'setir', name: 's[start:stop:step]', desc: 'Sətri və ya siyahını kəsmə (slicing). stop daxil deyil.', example: 's = "PYTHON"\nprint(s[1:5], s[::-1])' },

  // Siyahı metodları
  { cat: 'siyahi', name: '.append(x)', desc: 'Siyahının sonuna yeni x elementi əlavə edir.', example: 'a = [1, 2]\na.append(3)\nprint(a)' },
  { cat: 'siyahi', name: '.insert(i, x)', desc: 'Siyahının i-ci indeksinə x elementini əlavə edir.', example: 'a = [10, 30]\na.insert(1, 20)\nprint(a)' },
  { cat: 'siyahi', name: '.remove(x)', desc: 'Siyahıdan ilk rast gəlinən x elementini silir.', example: 'a = [1, 2, 3, 2]\na.remove(2)\nprint(a)' },
  { cat: 'siyahi', name: '.pop(i)', desc: 'i-ci indeksdəki elementi silir və qaytarır (boşsa sonuncunu).', example: 'a = [10, 20, 30]\nx = a.pop()\nprint(x, a)' },
  { cat: 'siyahi', name: '.sort()', desc: 'Siyahını yerindəcə artan sıra ilə sıralayır.', example: 'a = [5, 1, 4]\na.sort()\nprint(a)' },
  { cat: 'siyahi', name: '.reverse()', desc: 'Siyahının elementlərini yerindəcə tərsinə çevirir.', example: 'a = [1, 2, 3]\na.reverse()\nprint(a)' },
  { cat: 'siyahi', name: '.index(x)', desc: 'x elementinin siyahıdakı ilk indeksini qaytarır.', example: 'print(["a", "b", "c"].index("b"))' },
  { cat: 'siyahi', name: '.count(x)', desc: 'x elementinin siyahıda neçə dəfə olduğunu sayır.', example: 'print([1, 2, 2, 3].count(2))' },

  // Daxili funksiyalar
  { cat: 'funksiya', name: 'len(x)', desc: 'Sətir və ya siyahının uzunluğunu (element sayını) qaytarır.', example: 'print(len("Bakı"), len([10, 20, 30]))' },
  { cat: 'funksiya', name: 'type(x)', desc: 'Obyektin məlumat tipini qaytarır.', example: 'print(type(5), type(5.0), type("5"))' },
  { cat: 'funksiya', name: 'int() / float() / str()', desc: 'Məlumat tiplərini tam, həqiqi ədədə və ya sətrə çevirir.', example: 'print(int("15") + 5, str(20) + "25")' },
  { cat: 'funksiya', name: 'abs(x)', desc: 'Ədədin mütləq qiymətini (modulunu) qaytarır.', example: 'print(abs(-25))' },
  { cat: 'funksiya', name: 'round(x, n)', desc: 'Ədədi n kəsr mərtəbəsinə qədər yuvarlaqlaşdırır.', example: 'print(round(3.14159, 2))' },
  { cat: 'funksiya', name: 'pow(x, y)', desc: 'x-in y-ci qüvvətini hesablayır (x ** y).', example: 'print(pow(2, 10))' },
  { cat: 'funksiya', name: 'max() / min() / sum()', desc: 'Ən böyük, ən kiçik elementi və ya elementlərin cəmini tapır.', example: 'a = [4, 9, 2]\nprint(max(a), min(a), sum(a))' },
  { cat: 'funksiya', name: 'sorted(x)', desc: 'Orijinalı dəyişmədən sıralanmış yeni siyahı qaytarır.', example: 'print(sorted("python"))' },
  { cat: 'funksiya', name: 'reversed(x)', desc: 'Ardıcıllığı tərsinə çevirən iterator qaytarır.', example: 'print(list(reversed([1, 2, 3])))' },
  { cat: 'funksiya', name: 'math.sqrt(x)', desc: 'Ədədin kvadrat kökünü qaytarır (import math lazımdır).', example: 'import math\nprint(math.sqrt(144))' },
  { cat: 'funksiya', name: 'range(start, stop, step)', desc: 'Tam ədədlər ardıcıllığı yaradır (stop daxil deyil).', example: 'print(list(range(1, 10, 2)))' },

  // Escape ardıcıllıqları və operatorlar
  { cat: 'escape', name: '\\n', desc: 'Yeni sətirə keçid simvolu (Newline).', example: 'print("Birinci sətir\\nİkinci sətir")' },
  { cat: 'escape', name: '\\t', desc: 'Üfüqi tabulyasiya (boşluq məsafəsi).', example: 'print("Ad\\tBal\\nAysel\\t680")' },
  { cat: 'escape', name: '\\\\', desc: 'Tərs sleş (\\) simvolunun özünü çap edir.', example: 'print("C:\\\\Users\\\\Desktop")' },
  { cat: 'escape', name: '\\" və \\\'', desc: 'Dırnaq işarəsini sətir daxilində çap etmək üçün.', example: 'print("O dedi: \\"Salam!\\"")' },
  { cat: 'escape', name: '// və %', desc: 'Tam bölmə (qismət) və bölmədən alınan qalıq.', example: 'print(17 // 5, 17 % 5)' },
  { cat: 'escape', name: 'in / not in', desc: 'Elementin sətir və ya siyahıda olub-olmadığını yoxlayır.', example: 'print("a" in "Bakı", 5 not in [1, 2])' }
];
