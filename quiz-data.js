/**
 * PyAz Akademiya — DİM Tipli İnteraktiv Test Tapşırıqları (28 Sual)
 * Qapalı (Multiple Choice) və Açıq (Open-Ended) suallar, addım-addım izləmə izahı ilə.
 */
window.QUIZ_QUESTIONS = [
  {
    id: 1,
    type: 'mcq',
    topic: 'Operatorlar',
    question: 'Proqramın icrasından sonra ekrana nə çap olunar?',
    code: `a = 17
b = 5
print(a // b + a % b)`,
    options: ['5', '5.4', '3.4', '6'],
    correctIndex: 0,
    explanation: '17 // 5 = 3 (tam bölmə), 17 % 5 = 2 (qalıq). Cəm: 3 + 2 = 5.'
  },
  {
    id: 2,
    type: 'mcq',
    topic: 'Operatorlar',
    question: 'Aşağıdakı ifadənin nəticəsi nə olacaq?',
    code: `print(-17 // 5, -17 % 5)`,
    options: ['-3 -2', '-4 3', '-3 2', '-4 -2'],
    correctIndex: 1,
    explanation: 'Python-da tam bölmə aşağıya doğru yuvarlaqlaşdırılır: -17 // 5 = -4. Çünki -4 * 5 + 3 = -17, ona görə qalıq 3 olur.'
  },
  {
    id: 3,
    type: 'mcq',
    topic: 'Sətirlər',
    question: 'Proqramın icrasından sonra ekrana nə çap olunar?',
    code: `s = "INFORMATIKA"
print(s[2:7:2])`,
    options: ['FRM', 'FRA', 'FRMA', 'FOA'],
    correctIndex: 1,
    explanation: 'İndekslər: s[2]="F", s[3]="O", s[4]="R", s[5]="M", s[6]="A". 2-dən 7-yə (7 daxil deyil) 2 addımla: s[2]="F", s[4]="R", s[6]="A". Nəticə: "FRA".'
  },
  {
    id: 4,
    type: 'mcq',
    topic: 'Sətirlər',
    question: 'Proqramın icrasından sonra ekrana nə çap olunar?',
    code: `s = "abituriyent"
print(s.count("i") + s.find("y"))`,
    options: ['7', '8', '9', '6'],
    correctIndex: 2,
    explanation: '"abituriyent" sözündə "i" hərfi 2 dəfə var (indeks 2 və 6). "y" hərfinin indeksi 7-dir. 2 + 7 = 9.'
  },
  {
    id: 5,
    type: 'open',
    topic: 'Dövrlər',
    question: 'Proqramın icrasından sonra ekrana hansı ədəd çap olunar? (Yalnız ədədi yazın)',
    code: `s = 0
for i in range(2, 10, 3):
    s += i
print(s)`,
    answer: '15',
    explanation: 'range(2, 10, 3) ardıcıllığı: 2, 5, 8. Cəmi: 2 + 5 + 8 = 15.'
  },
  {
    id: 6,
    type: 'mcq',
    topic: 'Sətirlər',
    question: 'Proqramın icrasından sonra ekrana nə çap olunar?',
    code: `s = "Bakı-2025-DİM"
a = s.split("-")
print(len(a), a[1])`,
    options: ['3 2025', '13 2025', '3 Bakı', '2 2025'],
    correctIndex: 0,
    explanation: 'split("-") sətri ["Bakı", "2025", "DİM"] siyahısına bölür. len(a) = 3, a[1] = "2025".'
  },
  {
    id: 7,
    type: 'mcq',
    topic: 'Budaqlanma',
    question: 'x = 15 olduqda ekrana nə çap olunar?',
    code: `x = 15
if x > 20:
    print("A")
elif x > 10:
    print("B")
elif x > 12:
    print("C")
else:
    print("D")`,
    options: ['A', 'B', 'B və C', 'C'],
    correctIndex: 1,
    explanation: 'if-elif zəncirində ilk doğru olan şərt icra edilir və qalanları yoxlanılmır. x > 10 doğru olduğu üçün "B" çap olunur.'
  },
  {
    id: 8,
    type: 'open',
    topic: 'while dövrü',
    question: 'Proqramın icrasından sonra ekrana nə çap olunar?',
    code: `n = 483
k = 0
while n > 0:
    if (n % 10) % 2 == 0:
        k += n % 10
    n //= 10
print(k)`,
    answer: '12',
    explanation: 'Addım 1: son rəqəm 3 (tək), k=0, n=48. Addım 2: son rəqəm 8 (cüt), k=8, n=4. Addım 3: son rəqəm 4 (cüt), k=8+4=12, n=0. Nəticə: 12.'
  },
  {
    id: 9,
    type: 'mcq',
    topic: 'Funksiyalar',
    question: 'Proqramın icrasından sonra ekrana nə çap olunar?',
    code: `def f(x):
    print(x * 2)

a = f(5)
print(a)`,
    options: ['10 və 10', '10 və None', 'Yalnız 10', 'Xəta baş verər'],
    correctIndex: 1,
    explanation: 'f(5) daxilində print(10) icra olunur (ekrana 10 yazılır), lakin return olmadığı üçün funksiya None qaytarır. a = None olur və ikinci print None çap edir.'
  },
  {
    id: 10,
    type: 'mcq',
    topic: 'Siyahılar və Ümumi Funksiyalar',
    question: 'Proqramın icrasından sonra ekrana nə çap olunar?',
    code: `a = [4, 1, 7, 2]
b = sorted(a)
print(a[0] + b[0])`,
    options: ['2', '5', '8', '3'],
    correctIndex: 1,
    explanation: 'sorted(a) orijinal a siyahısını dəyişmir, yeni sıralanmış [1, 2, 4, 7] siyahısı qaytarır. a[0] = 4, b[0] = 1. Cəm: 4 + 1 = 5.'
  },
  {
    id: 11,
    type: 'open',
    topic: 'break / continue',
    question: 'Proqramın icrasından sonra s dəyişəninin qiyməti neçə olacaq?',
    code: `s = 0
for i in range(1, 7):
    if i == 3:
        continue
    if i == 5:
        break
    s += i
print(s)`,
    answer: '7',
    explanation: 'i=1 -> s=1; i=2 -> s=3; i=3 -> continue (ötürülür); i=4 -> s=3+4=7; i=5 -> break (dövr dayanır). Nəticə: 7.'
  },
  {
    id: 12,
    type: 'mcq',
    topic: 'print() formatlaması',
    question: 'Proqramın icrasından sonra ekrana nə çap olunar?',
    code: `print("A", "B", "C", sep="-", end="!")
print("D")`,
    options: ['A-B-C!D', 'A-B-C!\nD', 'A B C!D', 'A-B-C-D!'],
    correctIndex: 0,
    explanation: 'sep="-" elementlər arasına tire qoyur, end="!" isə yeni sətir əvəzinə nida qoyur, ona görə "D" eyni sətirdə davam edir: A-B-C!D.'
  },
  {
    id: 13,
    type: 'mcq',
    topic: 'Məntiqi Operatorlar',
    question: 'İfadənin qiyməti nədir?',
    code: `x = 10
y = 5
print(not (x < 10 or y == 5) and x > 0)`,
    options: ['True', 'False', '1', '0'],
    correctIndex: 1,
    explanation: 'x < 10 (False), y == 5 (True). False or True = True. not True = False. False and True = False.'
  },
  {
    id: 14,
    type: 'open',
    topic: 'Sətirlər',
    question: 'Proqramın icrasından sonra ekrana nə çap olunar?',
    code: `s = "python"
print(s[::-1][:3].upper())`,
    answer: 'NOH',
    explanation: 's[::-1] = "nohtyp". [:3] ilk 3 simvolu götürür: "noh". .upper() böyüdür: "NOH".'
  },
  {
    id: 15,
    type: 'mcq',
    topic: 'Xəta Tapma',
    question: 'Aşağıdakı kod parçasında hansı xəta baş verəcək?',
    code: `a = "15"
b = 5
print(a + b)`,
    options: ['SyntaxError', 'ValueError', 'TypeError', '155 çap olunar'],
    correctIndex: 2,
    explanation: 'Sətir ("15") ilə tam ədədi (5) + operatoru ilə toplamaq olmaz, Python TypeError verir.'
  },
  {
    id: 16,
    type: 'mcq',
    topic: 'Xəta Tapma',
    question: 'Kodun düzgün işləməsi üçün hansı sətirdə səhv var?',
    code: `1: n = int(input())
2: if n % 2 = 0:
3:     print("Cüt")
4: else:
5:     print("Tək")`,
    options: ['1-ci sətirdə', '2-ci sətirdə (= əvəzinə == olmalıdır)', '3-cü sətirdə', '4-cü sətirdə'],
    correctIndex: 1,
    explanation: 'Şərt yoxlamasında bərabərlik müqayisəsi üçün tək = (mənimsətmə) deyil, qoşa == yazılmalıdır.'
  },
  {
    id: 17,
    type: 'open',
    topic: 'İstifadəçi Funksiyaları',
    question: 'Proqramın icrasından sonra ekrana nə çap olunar?',
    code: `def hesabla(a, b=3):
    return a * b + 1

print(hesabla(4) + hesabla(2, 5))`,
    answer: '24',
    explanation: 'hesabla(4) -> 4*3+1 = 13. hesabla(2, 5) -> 2*5+1 = 11. Cəm: 13 + 11 = 24.'
  },
  {
    id: 18,
    type: 'mcq',
    topic: 'Ədəd Funksiyaları',
    question: 'Proqramın icrasından sonra ekrana nə çap olunar?',
    code: `a = [abs(-5), round(3.7), pow(2, 3)]
print(max(a) - min(a))`,
    options: ['3', '4', '5', '8'],
    correctIndex: 1,
    explanation: 'abs(-5)=5, round(3.7)=4, pow(2,3)=8. Siyahı: [5, 4, 8]. max=8, min=4. Fərq: 8 - 4 = 4.'
  },
  {
    id: 19,
    type: 'mcq',
    topic: 'Sətir Metodları',
    question: 'Proqramın icrasından sonra ekrana nə çap olunar?',
    code: `s = "  salam baki  "
print(len(s.strip().replace(" ", "")))`,
    options: ['9', '10', '14', '11'],
    correctIndex: 0,
    explanation: 's.strip() -> "salam baki". replace(" ", "") -> "salambaki" (9 simvol).'
  },
  {
    id: 20,
    type: 'open',
    topic: 'İç-içə Dövrlər',
    question: 'Proqramın icrasından sonra k dəyişəninin qiyməti neçə olacaq?',
    code: `k = 0
for i in range(1, 4):
    for j in range(i):
        k += 1
print(k)`,
    answer: '6',
    explanation: 'i=1 -> j:0 (1 dəfə); i=2 -> j:0,1 (2 dəfə); i=3 -> j:0,1,2 (3 dəfə). Cəmi: 1 + 2 + 3 = 6.'
  },
  {
    id: 21,
    type: 'mcq',
    topic: 'Siyahılar və Operatorlar',
    question: 'Proqramın icrasından sonra ekrana nə çap olunar?',
    code: `a = [1, 2] * 2 + [3]
print(len(a), 2 in a)`,
    options: ['5 True', '3 True', '5 False', '4 True'],
    correctIndex: 0,
    explanation: '[1, 2] * 2 = [1, 2, 1, 2]. Üstəgəl [3] = [1, 2, 1, 2, 3]. Uzunluğu 5, 2 elementinə malik olduğu üçün True.'
  },
  {
    id: 22,
    type: 'open',
    topic: 'Klassik Alqoritmlər',
    question: 'a = 36, b = 24 olduqda dövr bitdikdən sonra a-nın qiyməti neçə olar?',
    code: `a, b = 36, 24
while b != 0:
    a, b = b, a % b
print(a)`,
    answer: '12',
    explanation: 'Bu Evklid alqoritmidir (ƏBOB). Addım 1: a=24, b=12. Addım 2: a=12, b=0. Dövr dayanır, ƏBOB(36, 24) = 12.'
  },
  {
    id: 23,
    type: 'mcq',
    topic: 'Lokal və Qlobal Dəyişənlər',
    question: 'Proqramın icrasından sonra ekrana nə çap olunar?',
    code: `x = 10
def deyis():
    x = 25
deyis()
print(x)`,
    options: ['25', '10', 'None', 'Xəta'],
    correctIndex: 1,
    explanation: 'deyis() funksiyasında global x yazılmadığı üçün x = 25 lokal dəyişən yaradır, qlobal x = 10 dəyişməz qalır.'
  },
  {
    id: 24,
    type: 'mcq',
    topic: 'Sətir Metodları',
    question: 'Hansı ifadənin nəticəsi True olacaq?',
    options: ['"2025a".isdigit()', '"Bakı2025".isalpha()', '"Abituriyent".isalpha()', '"12.5".isdigit()'],
    correctIndex: 2,
    explanation: '.isalpha() bütün simvollar hərf olduqda True qaytarır. "Abituriyent" yalnız hərflərdən ibarətdir.'
  },
  {
    id: 25,
    type: 'open',
    topic: 'Fibonaççi',
    question: 'Proqramın icrasından sonra ekrana hansı ədəd çap olunar?',
    code: `a, b = 1, 1
for i in range(4):
    a, b = b, a + b
print(a)`,
    answer: '5',
    explanation: 'Başlanğıc: a=1,b=1. i=0: a=1,b=2. i=1: a=2,b=3. i=2: a=3,b=5. i=3: a=5,b=8. Nəticə: 5.'
  },
  {
    id: 26,
    type: 'mcq',
    topic: 'join() və reversed()',
    question: 'Proqramın icrasından sonra ekrana nə çap olunar?',
    code: `s = "abc"
print("-".join(reversed(s)))`,
    options: ['a-b-c', 'c-b-a', 'cba', '["c", "b", "a"]'],
    correctIndex: 1,
    explanation: 'reversed("abc") simvolları tərsinə ("c", "b", "a") verir, "-".join(...) onları tire ilə birləşdirir: c-b-a.'
  },
  {
    id: 27,
    type: 'open',
    topic: 'Rəqəmlərlə İş',
    question: '352 ədədi üçün proqramın nəticəsi neçə olar?',
    code: `n = 352
p = 1
while n > 0:
    p *= n % 10
    n //= 10
print(p)`,
    answer: '30',
    explanation: 'Rəqəmlərin hasili hesablanır: 2 * 5 * 3 = 30.'
  },
  {
    id: 28,
    type: 'mcq',
    topic: 'Məlumat Tipləri',
    question: 'Aşağıdakı kodun nəticəsi nədir?',
    code: `print(type(10 / 2), type(10 // 2))`,
    options: ["<class 'int'> <class 'int'>", "<class 'float'> <class 'int'>", "<class 'float'> <class 'float'>", "<class 'int'> <class 'float'>"],
    correctIndex: 1,
    explanation: 'Adi bölmə (/) həmişə float (5.0), tam bölmə (//) isə tam ədədlər üzərində int (5) qaytarır.'
  }
];
