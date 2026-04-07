export interface Lesson {
  id: string;
  title: string;
  topic: string;
  grade: '5' | '6';
  content: string;
  proof: string;
  realLifeExample: string;
  interactiveType: 'angle' | 'area-parallelogram' | 'area-triangle' | 'circle' | 'unit-converter' | 'land-converter' | 'prism-surface' | 'prism-volume' | 'liquid-volume' | 'vertical-angles' | 'geo-basics' | 'angle-types' | 'triangle-types' | 'quad-props' | 'interior-angles';
  quiz: Question[];
}

export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export const lessons: Lesson[] = [
  // 5. SINIF KONULARI
  {
    id: 'geo-basics',
    title: 'Temel Kavramlar: Doğru, Işın, Doğru Parçası',
    topic: 'Temel Geometrik Kavramlar',
    grade: '5',
    content: 'Geometrinin temel taşları olan nokta, doğru, ışın ve doğru parçasını tanıyoruz.',
    proof: 'Doğru her iki yöne sonsuza gider. Işın bir noktadan başlar sonsuza gider. Doğru parçası ise iki nokta arasında sınırlıdır.',
    realLifeExample: 'Ufuk çizgisi bir doğruya, bir fenerden çıkan ışık ışına, bir kalem ise doğru parçasına örnektir.',
    interactiveType: 'geo-basics',
    quiz: [
      {
        id: 'q_g1',
        question: 'İki ucu da sınırlı olan geometrik şekil hangisidir?',
        options: ['Doğru', 'Işın', 'Doğru Parçası', 'Nokta'],
        correctAnswer: 2,
        explanation: 'Doğru parçası iki nokta arasında sınırlıdır.'
      }
    ]
  },
  {
    id: 'angle-types',
    title: 'Açı Çeşitleri',
    topic: 'Temel Geometrik Kavramlar',
    grade: '5',
    content: 'Açıları ölçülerine göre dar, dik, geniş ve doğru açı olarak sınıflandırırız.',
    proof: '90° diktir. 90°\'den küçükse dar, büyükse geniş, 180° ise doğru açıdır.',
    realLifeExample: 'Dizüstü bilgisayarın kapağını açtığınızda farklı açı çeşitleri oluşturursunuz.',
    interactiveType: 'angle-types',
    quiz: [
      {
        id: 'q_at1',
        question: 'Ölçüsü 120° olan bir açı hangi çeşittir?',
        options: ['Dar Açı', 'Dik Açı', 'Geniş Açı', 'Doğru Açı'],
        correctAnswer: 2,
        explanation: '90° ile 180° arasındaki açılar geniş açıdır.'
      }
    ]
  },
  {
    id: 'triangle-types',
    title: 'Üçgen Çeşitleri',
    topic: 'Üçgen ve Dörtgenler',
    grade: '5',
    content: 'Üçgenleri kenarlarına (eşkenar, ikizkenar, çeşitkenar) ve açılarına (dar, dik, geniş açılı) göre ayırırız.',
    proof: 'Tüm kenarları eşitse eşkenar, iki kenarı eşitse ikizkenar, tüm kenarları farklıysa çeşitkenar üçgendir.',
    realLifeExample: 'Piramitlerin yüzeyleri ikizkenar üçgen şeklindedir.',
    interactiveType: 'triangle-types',
    quiz: [
      {
        id: 'q_tt1',
        question: 'Tüm kenar uzunlukları farklı olan üçgene ne denir?',
        options: ['Eşkenar Üçgen', 'İkizkenar Üçgen', 'Çeşitkenar Üçgen', 'Dik Üçgen'],
        correctAnswer: 2,
        explanation: 'Kenarları farklı olan üçgen çeşitkenardır.'
      }
    ]
  },
  {
    id: 'quad-props',
    title: 'Dörtgenlerin Özellikleri',
    topic: 'Üçgen ve Dörtgenler',
    grade: '5',
    content: 'Kare, dikdörtgen, paralelkenar, eşkenar dörtgen ve yamuğun temel özelliklerini inceliyoruz.',
    proof: 'Karenin tüm kenarları ve açıları eşittir. Dikdörtgenin karşılıklı kenarları eşit ve tüm açıları 90°\'dir.',
    realLifeExample: 'Televizyon ekranı dikdörtgen, bir zarın yüzeyi ise karedir.',
    interactiveType: 'quad-props',
    quiz: [
      {
        id: 'q_qp1',
        question: 'Tüm kenarları eşit ama açıları 90° olmayan dörtgen hangisi olabilir?',
        options: ['Kare', 'Dikdörtgen', 'Eşkenar Dörtgen', 'Yamuk'],
        correctAnswer: 2,
        explanation: 'Eşkenar dörtgenin tüm kenarları eşittir ancak açıları dik olmak zorunda değildir.'
      }
    ]
  },
  {
    id: 'interior-angles',
    title: 'İç Açılar Toplamı',
    topic: 'Üçgen ve Dörtgenler',
    grade: '5',
    content: 'Üçgenlerin ve dörtgenlerin iç açılarının toplamı sabittir.',
    proof: 'Üçgenin iç açılar toplamı her zaman 180°, dörtgenlerin ise 360°\'dir.',
    realLifeExample: 'Bir üçgen peynir diliminin köşelerindeki açıları toplarsanız 180° bulursunuz.',
    interactiveType: 'interior-angles',
    quiz: [
      {
        id: 'q_ia1',
        question: 'Bir üçgenin iki açısı 50° ve 60° ise üçüncü açısı kaçtır?',
        options: ['70°', '80°', '90°', '100°'],
        correctAnswer: 0,
        explanation: '180 - (50 + 60) = 180 - 110 = 70°.'
      }
    ]
  },
  // 6. SINIF KONULARI
  {
    id: 'angles',
    title: 'Tümler ve Bütünler Açılar',
    topic: 'Açılar',
    grade: '6',
    content: 'Toplamları 90° olan iki açıya tümler açılar, toplamları 180° olan iki açıya bütünler açılar denir.',
    proof: 'Bir dik açıyı (90°) ikiye bölerseniz tümler, bir doğru açıyı (180°) ikiye bölerseniz bütünler açılar elde edersiniz.',
    realLifeExample: 'Bir odanın köşesindeki süpürgelik ile duvar arasındaki açı tümlerdir. Düz bir yol üzerindeki bir yol ayrımı bütünler açılara örnektir.',
    interactiveType: 'angle',
    quiz: [
      {
        id: 'q1',
        question: 'Bütünler iki açıdan biri 70° ise diğeri kaçtır?',
        options: ['20°', '110°', '180°', '90°'],
        correctAnswer: 1,
        explanation: '180 - 70 = 110°.'
      }
    ]
  },
  {
    id: 'vertical-angles',
    title: 'Ters Açılar',
    topic: 'Açılar',
    grade: '6',
    content: 'Kesişen iki doğrunun oluşturduğu ve birbirine zıt yöne bakan açılara ters açılar denir.',
    proof: 'Ters açılar her zaman birbirine eşittir. Bu, bütünler açılar kuralının bir sonucudur.',
    realLifeExample: 'Açık bir makasın kollarının oluşturduğu karşılıklı açılar ters açılardır.',
    interactiveType: 'vertical-angles',
    quiz: [
      {
        id: 'q_v1',
        question: 'Kesişen iki doğrudan birinin oluşturduğu açılardan biri 50° ise, onun tam karşısındaki (ters) açı kaçtır?',
        options: ['40°', '50°', '130°', '180°'],
        correctAnswer: 1,
        explanation: 'Ters açılar birbirine eşittir.'
      }
    ]
  },
  {
    id: 'area-parallelogram',
    title: 'Paralelkenarın Alanı',
    topic: 'Alan Ölçme',
    grade: '6',
    content: 'Paralelkenarın alanı, bir kenar uzunluğu ile o kenara ait yüksekliğin çarpımıdır.',
    proof: 'Paralelkenarın bir ucundaki üçgeni kesip diğer uca eklediğimizde bir dikdörtgen oluşur. Bu yüzden Alan = a x h.',
    realLifeExample: 'Eğik duran bir kitabın yan yüzeyi bir paralelkenardır.',
    interactiveType: 'area-parallelogram',
    quiz: [
      {
        id: 'q2',
        question: 'Tabanı 12 cm, yüksekliği 5 cm olan paralelkenarın alanı kaçtır?',
        options: ['17', '30', '60', '120'],
        correctAnswer: 2,
        explanation: '12 x 5 = 60 cm².'
      }
    ]
  },
  {
    id: 'area-triangle',
    title: 'Üçgenin Alanı',
    topic: 'Alan Ölçme',
    grade: '6',
    content: 'Üçgenin alanı, taban ile o tabana ait yüksekliğin çarpımının yarısıdır.',
    proof: 'Her üçgen bir paralelkenarın yarısıdır. Bu yüzden (a x h) / 2 formülü kullanılır.',
    realLifeExample: 'Evlerin çatı alınlıkları genellikle üçgen şeklindedir.',
    interactiveType: 'area-triangle',
    quiz: [
      {
        id: 'q3',
        question: 'Tabanı 10 cm, yüksekliği 8 cm olan üçgenin alanı kaçtır?',
        options: ['80', '40', '20', '18'],
        correctAnswer: 1,
        explanation: '(10 x 8) / 2 = 40 cm².'
      }
    ]
  },
  {
    id: 'unit-converter',
    title: 'Alan Ölçme Birimleri',
    topic: 'Alan Ölçme',
    grade: '6',
    content: 'Alan ölçme temel birimi metrekaredir (m²). Birimler biner biner değil, yüzer yüzer büyür ve küçülür.',
    proof: '1 metre 10 desimetredir. 1 m² ise 10dm x 10dm = 100 dm² eder. Yani her adımda 100 ile çarpılır veya bölünür.',
    realLifeExample: 'Bir odanın alanı m² ile, bir tırnağın alanı mm² ile ölçülür.',
    interactiveType: 'unit-converter',
    quiz: [
      {
        id: 'q_u1',
        question: '5 m² kaç dm² eder?',
        options: ['50', '500', '5000', '0.5'],
        correctAnswer: 1,
        explanation: 'm²\'den dm²\'ye 1 adım aşağı inilir, 100 ile çarpılır.'
      }
    ]
  },
  {
    id: 'land-converter',
    title: 'Arazi Ölçme Birimleri',
    topic: 'Alan Ölçme',
    grade: '6',
    content: 'Tarla, bahçe gibi yerlerin alanını ölçmek için Ar, Dekar (Dönüm) ve Hektar kullanılır.',
    proof: '1 Ar = 100 m², 1 Dekar = 1000 m², 1 Hektar = 10.000 m².',
    realLifeExample: 'Çiftçiler tarlalarının büyüklüğünü genellikle "dönüm" (dekar) olarak ifade ederler.',
    interactiveType: 'land-converter',
    quiz: [
      {
        id: 'q_l1',
        question: '2 Hektar kaç Dekar eder?',
        options: ['2', '20', '200', '2000'],
        correctAnswer: 1,
        explanation: 'Hektar, Dekar, Ar sıralamasında her adımda 10 ile çarpılır.'
      }
    ]
  },
  {
    id: 'circle',
    title: 'Çemberin Çevresi',
    topic: 'Çember',
    grade: '6',
    content: 'Çemberin çevre uzunluğunun çapına oranı her zaman Pi (π) sayısıdır.',
    proof: 'Çevre = 2 x π x r (r: yarıçap). π genellikle 3 veya 3,14 alınır.',
    realLifeExample: 'Bir bisiklet tekerleğinin bir tam turda aldığı yol, tekerleğin çevresi kadardır.',
    interactiveType: 'circle',
    quiz: [
      {
        id: 'q4',
        question: 'Yarıçapı 10 cm olan çemberin çevresi kaçtır? (π = 3)',
        options: ['30', '60', '90', '100'],
        correctAnswer: 1,
        explanation: '2 x 3 x 10 = 60 cm.'
      }
    ]
  },
  {
    id: 'prism-surface',
    title: 'Prizmaların Yüzey Alanı',
    topic: 'Geometrik Cisimler',
    grade: '6',
    content: 'Dikdörtgenler prizmasının yüzey alanı, 6 yüzünün alanları toplamıdır.',
    proof: 'Karşılıklı yüzler birbirine eşittir. Alan = 2 x (ab + bc + ac).',
    realLifeExample: 'Bir hediye paketini kaplamak için gereken kağıt miktarı, kutunun yüzey alanı kadardır.',
    interactiveType: 'prism-surface',
    quiz: [
      {
        id: 'q_ps1',
        question: 'Ayrıtları 2, 3 ve 4 cm olan bir prizmanın yüzey alanı kaçtır?',
        options: ['24', '48', '52', '60'],
        correctAnswer: 2,
        explanation: '2 x (2x3 + 3x4 + 2x4) = 2 x (6 + 12 + 8) = 2 x 26 = 52 cm².'
      }
    ]
  },
  {
    id: 'prism-volume',
    title: 'Prizmaların Hacmi',
    topic: 'Geometrik Cisimler',
    grade: '6',
    content: 'Prizmanın hacmi, taban alanı ile yüksekliğin çarpımıdır.',
    proof: 'Hacim, bir cismin boşlukta kapladığı yerdir. Hacim = En x Boy x Yükseklik.',
    realLifeExample: 'Bir akvaryumun ne kadar su alacağı hacmi ile ilgilidir.',
    interactiveType: 'prism-volume',
    quiz: [
      {
        id: 'q_pv1',
        question: 'Taban ayrıtları 5 cm and 4 cm, yüksekliği 10 cm olan prizmanın hacmi kaçtır?',
        options: ['20', '100', '200', '400'],
        correctAnswer: 2,
        explanation: '5 x 4 x 10 = 200 cm³.'
      }
    ]
  },
  {
    id: 'liquid-volume',
    title: 'Hacim ve Sıvı Ölçme',
    topic: 'Sıvı Ölçme',
    grade: '6',
    content: 'Hacim ölçüleri ile sıvı ölçüleri arasında doğrudan bir ilişki vardır.',
    proof: '1 desimetreküp (dm³) = 1 Litre. Ayrıca 1 cm³ = 1 mililitre (ml).',
    realLifeExample: 'Süt kutularının üzerinde hem litre hem de bazen hacim bilgisi yer alır.',
    interactiveType: 'liquid-volume',
    quiz: [
      {
        id: 'q_lv1',
        question: '5000 cm³ hacmindeki bir kap kaç litre su alır?',
        options: ['0.5', '5', '50', '500'],
        correctAnswer: 1,
        explanation: '5000 cm³ = 5 dm³ = 5 Litre.'
      }
    ]
  }
];
