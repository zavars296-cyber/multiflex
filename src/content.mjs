// All site copy, taken from powdermet.com.ua (UA + EN), lightly proofread.
export const CONTACT = {
  phone: '+38 (067) 61-777-16',
  phoneHref: 'tel:+380676177716',
  email: 'info@powdermet.com.ua',
  mapQuery: '69063 Запоріжжя, проспект Соборний, 24',
};

const LE = '≤';

export const T = {
  uk: {
    lang: 'uk', locale: 'uk_UA', other: 'en', otherLabel: 'EN', otherHref: 'en/',
    title: 'ТОВ «МУЛЬТІФЛЕКС» — виробництво сферичних металевих порошків',
    description: 'Сферичні порошки з титанових, нікелевих, цирконієвих, залізних і кобальтових сплавів для адитивних технологій, наплавлення та напилення. Технологія PREP, Запоріжжя.',
    company: 'ТОВ «МУЛЬТІФЛЕКС»',
    city: 'Запоріжжя, пр. Соборний, 24',
    address: '69063, м. Запоріжжя, проспект Соборний, 24',
    nav: { tech: 'Технологія', equip: 'Обладнання', materials: 'Матеріали', partners: 'Партнери', contacts: 'Контакти' },
    call: 'Зателефонувати',
    hero: {
      kicker: 'ТОВ «МУЛЬТІФЛЕКС» · Запоріжжя',
      h1a: 'Виробництво', h1b: 'сферичних порошків',
      lead: 'Виготовлення порошків з титанових, нікелевих, цирконієвих, залізних, кобальтових та інших сплавів для адитивних технологій, наплавлення і напилення.',
      cta1: 'Марки порошків', cta2: 'Зв’язатися з нами',
      scene: 'Plasma Rotating Electrode Process: плазма плавить торець пруткової заготовки, що обертається, і краплі металу застигають у ідеальні сфери.',
      stats: [
        ['10–200', 'мкм', 'розмір частинок'],
        ['0,05', '%', 'кисню в сплавах Ti'],
        ['0,005', '%', 'кисню в сплавах Ni'],
        ['50', 'шт', 'прутків Ø50 × 700 мм за завантаження'],
      ],
    },
    elements: 'Ti · Ni · Zr · Fe · Co та інші сплави',
    tech: {
      eyebrow: 'Адитивні технології',
      h2: 'Актуальність та критерії якості',
      p: [
        'Адитивна технологія (3D-друк) — технологія, де тривимірний об’єкт створюється шляхом накладання послідовних шарів матеріалу (друку, вирощування) за даними цифрової моделі. Друк здійснюється спеціальним пристроєм — 3D-принтером, який забезпечує створення фізичного об’єкта шляхом послідовного накладання матеріалу на основі 3D-моделі. Кожний виріб потребує своєї адаптованої технології.',
        'Якість та вартість продукції, що отримана за технологіями 3D-принтингу, перш за все залежить від основних витратних матеріалів — сферичних порошків металів.',
        'При виборі адитивного обладнання перевага надається тим виробникам, які дозволяють замовнику самостійно обирати постачальника порошкових матеріалів, включаючи локалізованих виробників, та тим, які вважають, що джерело походження порошків не має значення, якщо вимоги до їх параметрів дотримані.',
        'На підставі проведеного аналізу ринку 3D-принтерів, виходячи з порівняння технологій, матеріалу та області друку, вартості, продуктивності, здатності побудувати дрібні фрагменти, точності побудови та інших, ми проаналізували вимоги до сировини основних європейських виробників з Німеччини та Франції.',
      ],
      catsTitle: 'У загальному вигляді параметри порошків можуть бути класифіковані у 5 категорій:',
      cats: ['Хімічний склад', 'Геометрія', 'Механічні та фізичні властивості', 'Пакування і транспортування', 'Термін придатності'],
      outro: 'Виходячи з цих вимог, наша компанія виробила критерії якості до своїх порошків на рівні європейських стандартів.',
    },
    about: {
      h2: 'ТОВ «МУЛЬТІФЛЕКС»',
      p1: 'є виробником металевих порошків сферичної форми з різних сплавів.',
      p2: 'Основні напрямки діяльності охоплюють виготовлення порошків з титанових, нікелевих, цирконієвих, залізних, кобальтових та інших сплавів для адитивних технологій, наплавлення і напилення.',
      caption: 'Виробничі потужності ТОВ «МУЛЬТІФЛЕКС»',
    },
    equip: {
      eyebrow: 'Обладнання',
      h2: 'Виробничі потужності ТОВ «МУЛЬТІФЛЕКС»',
      ucr: {
        tag: 'Глибоко модернізована',
        h3: 'Установка УЦР-4',
        p: [
          'Установка служить для отримання сферичних порошків за технологією плавлення і одночасного розпилення циліндричної заготовки потоком іонізованого інертного газу — плазмою, за міжнародною класифікацією: Plasma Rotating Electrode Process (PREP).',
          'Продукт розпилення — порошки сферичної форми частинок із розмірами від 10 мкм до 200 мкм.',
        ],
        specs: [
          ['Технологія', 'PREP — плазмове розпилення заготовки, що обертається'],
          ['Розмір частинок', 'від 10 до 200 мкм'],
          ['Заготовка', 'прутки Ø 50 мм, довжиною 700 мм'],
          ['Завантаження', 'до 50 шт одночасно; литі та деформовані заготовки'],
          ['Плазмоутворювальний газ', 'суміш високочистих гелію та аргону'],
          ['Вміст кисню', 'до 0,05 % у сплавах Ti, до 0,005 % у жароміцних сплавах Ni'],
        ],
        gas: 'Використання чистих газів у купі з високопродуктивним вакуумним обладнанням дає можливість отримувати порошки з вмістом кисню до 0,05 % у сплавах на основі титану і до 0,005 % кисню в жароміцних сплавах на нікелевій основі.',
      },
      steps: [
        ['Заготовка', 'Пруток Ø 50 × 700 мм обертається з високою швидкістю'],
        ['Плазма', 'Струмінь іонізованого He + Ar плавить торець прутка'],
        ['Розпилення', 'Відцентрова сила зриває краплі металу з торця'],
        ['Сфера', 'Краплі застигають в інертному газі в ідеальні сфери'],
      ],
      advH: 'Переваги технології',
      adv: [
        'Порошки мають високу якість і можуть використовуватися в аерокосмічній промисловості, машинобудуванні, медицині.',
        'Порошки мають ідеальну сферичну форму, в них відсутні сателіти і внутрішні пори, які властиві для порошків, що отримані методом газової атомізації.',
        'Дана технологія дає можливість гарантовано забезпечити хімічний, гранулометричний склад та форму порошків.',
      ],
      sieveH: 'Багатофункціональне сито',
      sieve: 'Для диференціації готового порошку використовується багатофункціональне сито, яке має високу продуктивність та забезпечує розсів порошків за фракціями від 20 мкм та більше.',
      furnace: {
        h3: 'Вакуумна піч',
        p: 'Призначена для термічної обробки поверхнево-активних металів та їх сплавів у вакуумі або середовищі захисних газів.',
        opsH: 'Основні операції у вакуумній печі',
        ops: ['Відпал у вакуумі або захисному газі', 'Вакуумне старіння', 'Високотемпературне ізотермічне спікання виробів порошкової металургії', 'Дифузійна пайка', 'Термічна підготовка порошків різної форми і складів'],
      },
    },
    mat: {
      eyebrow: 'Продукція',
      h2: 'Порошкові матеріали виробництва ТОВ «МУЛЬТІФЛЕКС»',
      lead: 'Сферичні порошки є сировиною для адитивних технологій, наплавлення й напилювання виробів. Комплекс технологічних прийомів, що застосовується у виробництві, дозволяє отримувати будь-які склади порошків та контролювати їх чистоту. Номенклатура порошку різноманітна: від порошків конструкційної сталі до порошків титану високої чистоти.',
      tabs: ['Нікелеві сплави', 'Титанові сплави', 'Цирконій – титан – ніобій', 'Гранулометрія'],
      niGradesH: 'Порошки з жароміцних сталей на основі нікелю, які вже освоєні на нашому виробництві',
      grade: 'Марка', standard: 'Стандарт',
      niTopH: 'Найбільш затребувані марки порошків із жароміцних сталей на основі нікелю згідно з ТУ У 24.4-31914753-002:2020',
      chem: 'Хімічний склад, масова частка елементів, %',
      niChemH: 'Хімічний склад порошків, отриманих із сплавів на основі нікелю',
      niNote: 'Примітка. Масова частка легуючих хімічних елементів забезпечується технологією виготовлення порошків, допускається зниження вмісту елементів не більше ніж на 5 %.',
      tiGradesH: 'Порошки з титанових сплавів, вже освоєні на нашому виробництві',
      tiTopH: 'Найбільш затребувані марки порошків із сплавів на основі титану згідно з ТУ У 24.4-31914753-001:2018',
      tiChemH: 'Хімічний склад порошків, отриманих із сплавів на основі титану',
      no: 'Номер сплаву', analog: 'Сплави-аналоги', other: 'Інші домішки',
      tiNotes: [
        'Примітка 1. Масова частка елементів максимальна, якщо не наведено границь. Допускається на вимогу замовника інший вміст домішок. (Наприклад, Grade 5 із вмістом кисню не більше 0,15 %; азоту — 0,040 %; водню — 0,012 %; заліза — 0,25 %.)',
        'Примітка 2. Для порошків титанових сплавів за ГОСТ 19807 та ОСТ 1-90013 з розміром частинок менше 100 мкм допускається збільшення вмісту кисню до 0,20 %.',
      ],
      ztnH: 'Порошок зі сплаву на основі системи цирконій – титан – ніобій',
      ztnP: 'Порошок випускається спільно з ТОВ «НВО «ГЛОБАЛ ІНЖИНІРІНГ» за технічними умовами ТУ У 24.4-43658421-002:2021.',
      ztnNote: 'Примітка. Домішки, не більше: Fe — 0,1 %; C — 0,03 %; O — 0,15 %; N — 0,03 %.',
      ztnCols: ['Цирконій', 'Титан', 'Ніобій', 'Бор'],
      powderGrade: 'Марка порошку',
      granH: 'Гранулометричний склад',
      granCols: ['Група', 'Гранулометричний склад, мкм', 'Питома поверхня, м²/кг, не менше'],
      granRows: [['1','від 20 до 40 включ.','19'],['2','понад 40 до 53','3'],['3','понад 53 до 80','3'],['4','понад 80 до 100','3'],['5','понад 100 до 125','3'],['6','понад 125 до 160','3'],['7','понад 160 до 200','3'],['8','понад 200 до 250','3'],['9','понад 250 до 1000','0,8']],
      granNote: 'Відхилення: вміст часток порошку розміром більше верхньої і менше нижньої межі гранулометричного складу має бути не більше 10 % від маси партії.',
      base: 'основа', balance: 'баланс', rest: 'залишок',
      microH: 'Мікроструктура порошків',
      micro: 'Знімки частинок під оптичним та електронним мікроскопом',
      scroll: 'Гортайте таблицю →',
    },
    partners: { h2: 'Партнери', sub: 'та добрі друзі' },
    contact: {
      h2: 'Зв’яжіться з нами',
      lead: 'Підберемо марку та фракцію порошку під ваше обладнання і задачу. Можливе виготовлення порошків іншого складу та з іншим вмістом домішок на вимогу замовника.',
      phone: 'Телефон', email: 'Email', addr: 'Адреса',
      form: { h: 'Надіслати запит', name: 'Ім’я та компанія', contact: 'Телефон або email', grade: 'Марка / сплав', frac: 'Фракція, мкм', qty: 'Обсяг, кг', msg: 'Коментар', send: 'Надіслати запит', hint: 'Відкриється ваша пошта з готовим листом на info@powdermet.com.ua', subject: 'Запит з сайту' },
      route: 'Прокласти маршрут',
    },
    footer: { rights: 'Усі права захищено.' },
  },

  en: {
    lang: 'en', locale: 'en_GB', other: 'uk', otherLabel: 'UA', otherHref: '../',
    title: 'MULTIFLEX LLC — manufacture of spherical metal powders',
    description: 'Spherical powders of titanium, nickel, zirconium, iron and cobalt alloys for additive manufacturing, surfacing and spraying. PREP technology, Zaporizhzhia, Ukraine.',
    company: 'MULTIFLEX LLC',
    city: 'Zaporizhzhia, 24 Sobornyi Ave.',
    address: '24 Sobornyi Avenue, Zaporizhzhia, 69063, Ukraine',
    nav: { tech: 'Technology', equip: 'Equipment', materials: 'Materials', partners: 'Partners', contacts: 'Contacts' },
    call: 'Call us',
    hero: {
      kicker: 'MULTIFLEX LLC · Zaporizhzhia, Ukraine',
      h1a: 'Manufacture of', h1b: 'spherical powders',
      lead: 'Powders of titanium, nickel, zirconium, iron, cobalt and other alloys for additive technologies, surfacing and spraying.',
      cta1: 'Powder grades', cta2: 'Contact us',
      scene: 'Plasma Rotating Electrode Process: plasma melts the end of a spinning bar, and the metal droplets solidify into perfect spheres.',
      stats: [
        ['10–200', 'μm', 'particle size'],
        ['0.05', '%', 'oxygen in Ti alloys'],
        ['0.005', '%', 'oxygen in Ni alloys'],
        ['50', 'pcs', 'Ø50 × 700 mm bars per load'],
      ],
    },
    elements: 'Ti · Ni · Zr · Fe · Co and other alloys',
    tech: {
      eyebrow: 'Additive technologies',
      h2: 'Relevance and quality criteria',
      p: [
        'Additive technology (3D printing) is a technology where a three-dimensional object is created by applying successive layers of material (printing, growing) according to a digital model. Printing is performed by a special device, a 3D printer, which creates a physical object by applying material layer by layer based on a 3D model. Each product needs its own adapted technology.',
        'The quality and cost of products obtained by 3D printing primarily depend on the main consumables: spherical metal powders.',
        'When choosing additive equipment, preference is given to manufacturers who allow the customer to choose the supplier of powder materials, including local producers, and who believe the origin of the powder does not matter as long as its parameters meet the requirements.',
        'Based on an analysis of the 3D printer market, comparing technology, material and print area, cost, productivity, the ability to build small features, build accuracy and other factors, we analysed the raw material requirements of the major European manufacturers from Germany and France.',
      ],
      catsTitle: 'In general, powder parameters can be classified into 5 categories:',
      cats: ['Chemical composition', 'Geometry', 'Mechanical and physical properties', 'Packing and transportation', 'Shelf life'],
      outro: 'Based on these requirements, our company has developed quality criteria for its powders at the level of European standards.',
    },
    about: {
      h2: 'MULTIFLEX LLC',
      p1: 'is a manufacturer of spherical metal powders from various alloys.',
      p2: 'Our main activity is the manufacture of powders of titanium, nickel, zirconium, iron, cobalt and other alloys for additive technologies, surfacing and spraying.',
      caption: 'MULTIFLEX production facilities',
    },
    equip: {
      eyebrow: 'Equipment',
      h2: 'Production capacities of MULTIFLEX LLC',
      ucr: {
        tag: 'Deeply modernized',
        h3: 'UCR-4 centrifugal atomization unit',
        p: [
          'The unit produces spherical powders by melting and simultaneously atomizing a cylindrical workpiece with a stream of ionized inert gas (plasma), internationally known as the Plasma Rotating Electrode Process (PREP).',
          'The output is spherical powder with particle sizes from 10 μm to 200 μm.',
        ],
        specs: [
          ['Technology', 'PREP: plasma atomization of a rotating electrode'],
          ['Particle size', '10 to 200 μm'],
          ['Feedstock', 'bars Ø 50 mm, 700 mm long'],
          ['Loading', 'up to 50 bars at once; cast or wrought stock'],
          ['Plasma gas', 'mixture of high-purity helium and argon'],
          ['Oxygen content', 'down to 0.05% in Ti alloys, 0.005% in heat-resistant Ni alloys'],
        ],
        gas: 'High-purity gases combined with high-performance vacuum equipment make it possible to obtain powders with oxygen content down to 0.05% in titanium-based alloys and 0.005% in heat-resistant nickel-based alloys.',
      },
      steps: [
        ['Feedstock', 'A Ø 50 × 700 mm bar spins at high speed'],
        ['Plasma', 'An ionized He + Ar jet melts the end of the bar'],
        ['Atomization', 'Centrifugal force throws off droplets of molten metal'],
        ['Sphere', 'Droplets solidify in inert gas into perfect spheres'],
      ],
      advH: 'Advantages of the technology',
      adv: [
        'The powders are of high quality and can be used in the aerospace industry, mechanical engineering and medicine.',
        'The powders have a perfectly spherical shape with no satellites or internal pores, which are typical of gas-atomized powders.',
        'The technology guarantees the chemical composition, particle size distribution and shape of the powders.',
      ],
      sieveH: 'Multifunctional sieve',
      sieve: 'The finished powder is classified on a high-productivity multifunctional sieve that separates fractions from 20 μm and up.',
      furnace: {
        h3: 'Vacuum furnace',
        p: 'Designed for heat treatment of reactive metals and their alloys in vacuum or shielding gas.',
        opsH: 'Main operations in the vacuum furnace',
        ops: ['Annealing in vacuum or shielding gas', 'Vacuum ageing', 'High-temperature isothermal sintering of powder metallurgy parts', 'Diffusion brazing', 'Thermal preparation of powders of various shapes and compositions'],
      },
    },
    mat: {
      eyebrow: 'Products',
      h2: 'Powder materials manufactured by MULTIFLEX LLC',
      lead: 'Spherical powders are the raw material for additive technologies, surfacing and spraying. The set of process methods used in production makes it possible to obtain any powder composition and control its purity. The range is wide: from structural steel powders to high-purity titanium powders.',
      tabs: ['Nickel alloys', 'Titanium alloys', 'Zirconium – titanium – niobium', 'Particle size'],
      niGradesH: 'Heat-resistant nickel-based alloy powders already in production',
      grade: 'Grade', standard: 'Standard',
      niTopH: 'Most requested grades of heat-resistant nickel-based powders per TU U 24.4-31914753-002:2020',
      chem: 'Chemical composition, mass fraction of elements, %',
      niChemH: 'Chemical composition of powders made from nickel-based alloys',
      niNote: 'Note. The mass fraction of alloying elements is ensured by the powder production technology; a reduction of element content by no more than 5% is allowed.',
      tiGradesH: 'Titanium alloy powders already in production',
      tiTopH: 'Most requested grades of titanium-based powders per TU U 24.4-31914753-001:2018',
      tiChemH: 'Chemical composition of powders made from titanium-based alloys',
      no: 'Alloy no.', analog: 'Equivalent alloys', other: 'Other impurities',
      tiNotes: [
        'Note 1. The mass fraction of elements is the maximum unless limits are given. Other impurity content is allowed at the customer’s request (for example, Grade 5 with oxygen not more than 0.15%, nitrogen 0.040%, hydrogen 0.012%, iron 0.25%).',
        'Note 2. For titanium alloy powders per GOST 19807 and OST 1-90013 with particle size below 100 μm, oxygen content up to 0.20% is allowed.',
      ],
      ztnH: 'Alloy powder based on the zirconium – titanium – niobium system',
      ztnP: 'The powder is produced jointly with SIA “GLOBAL ENGINEERING” LLC under technical specification TU U 24.4-43658421-002:2021.',
      ztnNote: 'Note. Impurities, not more than: Fe 0.1%; C 0.03%; O 0.15%; N 0.03%.',
      ztnCols: ['Zirconium', 'Titanium', 'Niobium', 'Boron'],
      powderGrade: 'Powder grade',
      granH: 'Particle size distribution',
      granCols: ['Group', 'Particle size, μm', 'Specific surface, m²/kg, min'],
      granRows: [['1','20 to 40 incl.','19'],['2','over 40 to 53','3'],['3','over 53 to 80','3'],['4','over 80 to 100','3'],['5','over 100 to 125','3'],['6','over 125 to 160','3'],['7','over 160 to 200','3'],['8','over 200 to 250','3'],['9','over 250 to 1000','0.8']],
      granNote: 'Tolerance: particles larger than the upper or smaller than the lower size limit must not exceed 10% of the batch mass.',
      base: 'base', balance: 'balance', rest: 'remainder',
      microH: 'Powder microstructure',
      micro: 'Particles under optical and electron microscopes',
      scroll: 'Scroll the table →',
    },
    partners: { h2: 'Partners', sub: 'and good friends' },
    contact: {
      h2: 'Get in touch',
      lead: 'We will match the powder grade and fraction to your equipment and application. Powders of other compositions and impurity limits can be made on request.',
      phone: 'Phone', email: 'Email', addr: 'Address',
      form: { h: 'Send a request', name: 'Name and company', contact: 'Phone or email', grade: 'Grade / alloy', frac: 'Fraction, μm', qty: 'Quantity, kg', msg: 'Comment', send: 'Send request', hint: 'Your mail app will open with a ready email to info@powdermet.com.ua', subject: 'Website request' },
      route: 'Get directions',
    },
    footer: { rights: 'All rights reserved.' },
  },
};

// ---------- Tables (data from the original site's table images) ----------
export const NI_GRADES = [
  ['ЕП648 (ХН50ВМТЮБ)', 'ТУ 14-143-527'],
  ['ВЖ98 (ХН60ВТ)', 'ГОСТ 5632'],
  ['INCONEL 625', 'ASTM B446'],
  ['INCONEL 718', 'ASTM B670'],
  ['ВЖЛ14', 'ТУ 1-92-160'],
  ['12Х18Н10Т', 'ГОСТ 5632'],
  ['06Х15Н60М15 (ЕП367)', 'ТУ 14-1-2370'],
];

export const NI_COLS = ['C','Si','Mn','Cr','Ni','Ti','Al','Nb','Mo','W','Fe','Co','Cu','B','S','P'];
// 'B' = base/основа, 'BAL' = balance, 'REST' = remainder
export const NI_TOP = [
  ['ЕП648', [`${LE} 0,1`,`${LE} 0,40`,`${LE} 0,5`,'32,0–35,0','BASE','0,5–1,2','0,5–1,1','0,5–1,1','2,3–3,3','4,3–5,3',`${LE} 4,0`,'–','–','–',`${LE} 0,01`,`${LE} 0,012`]],
  ['ВЖ98', [`${LE} 0,1`,`${LE} 0,80`,`${LE} 0,5`,'23,5–26,5','BASE','0,3–0,7',`${LE} 0,5`,'–',`${LE} 1,5`,'13,0–16,0',`${LE} 4,0`,'–','–','–',`${LE} 0,013`,`${LE} 0,013`]],
];
export const NI_CHEM = [
  ['INCONEL 625', [`${LE} 0,1`,`${LE} 0,50`,`${LE} 0,5`,'20,0–23,0','≥ 58,0',`${LE} 0,4`,`${LE} 0,4`,'3,15–4,15','8,0–10,0','–',`${LE} 5,0`,`${LE} 1,0`,'–','–',`${LE} 0,015`,`${LE} 0,015`]],
  ['INCONEL 718', [`${LE} 0,08`,`${LE} 0,35`,`${LE} 0,35`,'17,0–21,0','50,0–55,0','0,65–1,15','0,2–0,8','4,75–5,5','2,8–3,3','–','BAL',`${LE} 1,0`,`${LE} 0,3`,`${LE} 0,006`,`${LE} 0,015`,`${LE} 0,015`]],
  ['ЕП718', [`${LE} 0,1`,`${LE} 0,30`,`${LE} 0,6`,'14,0–16,0','43,0–47,0','1,9–2,4','0,9–2,4','0,8–1,5','4,0–5,2','2,5–3,5','REST','–','–',`${LE} 0,008`,`${LE} 0,01`,`${LE} 0,015`]],
  ['ВЖЛ14', ['0,03–0,08',`${LE} 0,40`,`${LE} 0,40`,'18,0–20,0','59,1–63,7','2,5–2,9','1,2–1,5','1,8–2,8','4,0–5,0','–','8,0–10,0','–','–',`${LE} 0,005`,`${LE} 0,015`,`${LE} 0,015`]],
  ['12Х18Н10Т', [`${LE} 0,12`,`${LE} 0,80`,`${LE} 2,0`,'17,0–19,0','9,0–11,0','–','–','–','–','–','REST','–','–','–',`${LE} 0,02`,`${LE} 0,035`]],
  ['ЕП367', [`${LE} 0,08`,`${LE} 0,50`,'1,0–2,0','14,0–16,0','BASE','–','–','–','14,0–16,0','–',`${LE} 4,0`,'–','–','–',`${LE} 0,015`,`${LE} 0,015`]],
];

export const TI_COLS_TOP = ['Al','Mo','V','Cr','Zr','Si','W','Sn','Fe','C','O','N','H','*'];
export const TI_TOP = [
  ['ВТ6', ['5,3–6,8','–','3,5–5,3','–','0,30','0,10','–','–','0,60','4,3–5,3','0,20','0,05','0,015','0,30']],
  ['ВТ20', ['5,5–7,0','0,5–2,0','0,8–2,5','–','1,5–2,5','0,15','–','–','0,25','13,0–16,0','0,15','0,05','0,015','0,30']],
];

export const TI_COLS = ['Al','Mo','V','Cr','Zr','Si','W','Fe','C','O','N','H','*'];
export const TI_CHEM = [
  { group: 'ASTM B988' },
  ['1','Grade 1',['–','–','–','–','–','–','–','0,20','0,08','0,18','0,03','0,015','0,10']],
  ['2','Grade 2',['–','–','–','–','–','–','–','0,30','0,08','0,25','0,03','0,015','0,10']],
  ['3','Grade 3',['–','–','–','–','–','–','–','0,30','0,08','0,35','0,05','0,015','0,10']],
  ['4','Grade 4',['–','–','–','–','–','–','–','0,50','0,08','0,40','0,05','0,015','0,10']],
  ['5','Grade 5',['5,50–6,75','–','3,50–4,50','–','–','–','–','0,40','0,08','0,20','0,05','0,015','0,10']],
  { group: 'ГОСТ 19807' },
  ['7','ВТ1-0',['–','–','–','–','–','0,1','–','0,25','0,07','0,20','0,04','0,01','0,30']],
  ['9','ВТ3-1',['5,5–7,0','2,0–3,0','–','0,8–2,0','0,50','0,15–0,40','–','0,2–0,7','0,10','0,15','0,05','0,015','0,30']],
  ['10','ВТ8',['5,8–7,0','2,8–3,8','–','–','0,50','0,20–0,40','–','0,30','0,10','0,15','0,05','0,015','0,30']],
  ['12','ВТ5',['4,5–6,2','0,8','1,2','–','0,30','0,12','–','0,30','0,10','0,20','0,05','0,015','']],
  ['14','ВТ22',['4,4–5,7','4,0–5,5','4,0–5,5','0,5–1,5','0,30','0,15','–','0,5–1,5','0,10','0,18','0,05','0,015','0,30']],
  ['16','ПТ-7М',['1,8–2,5','–','–','–','2,0–3,0','0,12','–','0,25','0,10','0,15','0,04','0,006','0,30']],
  { group: 'ОСТ 1-90013' },
  ['17','ВТ23',['4,0–6,3','1,5–2,5','4,0–5,0','0,8–1,4','0,30','0,15','','0,4–1,0','0,10','0,15','0,05','0,015','0,30']],
];

export const ZTN = [
  ['pZTN-1','40,0–45,0','25,0–30,0','25,0–30,0','–'],
  ['pZTN-2','45,0–50,0','20,0–30,0','20,0–30,0','–'],
  ['pZTN-3','50,0–55,0','15,0–30,0','15,0–30,0','–'],
  ['pZTN-4','55,0–60,0','15,0–30,0','15,0–30,0','–'],
  ['pZTNB-5','60,0–65,0','15,0–25,0','15,0–25,0',`${LE} 0,4`],
];

export const PARTNERS = [
  ['partner-motor-sich.png', 'Мотор Січ'],
  ['partner-titan.png', 'НПЦ «Титан» ІЕЗ ім. Є.О. Патона НАНУ'],
  ['partner-polytech.png', 'Національний університет «Львівська політехніка»'],
  ['partner-global-engineering.png', 'Global Engineering'],
  ['partner-mega-yapi.png', 'Mega Yapi'],
  ['partner-alt.png', 'ALT Ukraine'],
  ['partner-ukrnii.png', 'УкрНДІ'],
];
