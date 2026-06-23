// ─── rute.js  ────────────────────────────────────────────────────────────────
// Translated content for RutePage (MD: ro/ru/en · RO: ro/en)
// Natural-speaker quality translations, not word-for-word.
// ─────────────────────────────────────────────────────────────────────────────

const DATA = {
  // ══════════════════════════════════════════════════════
  //  MD VARIANT
  // ══════════════════════════════════════════════════════
  md: {
    // ── ROMANIAN (Moldova) ──────────────────────────────
    ro: {
      hero: {
        label: 'Rute',
        title: 'RUTE GLOBALE',
        titleGold: 'SPRE MOLDOVA',
        subtitle: 'Conectăm Moldova cu peste 60 de destinații cargo din Europa, Asia, America de Nord și Orientul Mijlociu. Frecvențe garantate, timpi de tranzit transparenți.',
        seoTitle: 'Rute Transport Aerian Moldova | China · Europa · Dubai | OKI WAY',
      },
      trust: [
        { num: '60+', label: 'Destinații Globale' },
        { num: '6', label: 'Continente Acoperite' },
        { num: '24h', label: 'Min. Timp Tranzit (EU)' },
        { num: '5×/săpt.', label: 'Frecv. Istanbul-MD' },
        { num: '99%', label: 'Livrări la Termen' },
      ],
      tableSection: {
        label: 'Frecvențe & Timpi de Tranzit',
        title: 'Tabel Complet',
        titleGold: 'Rute Aeriene',
        subtitle: 'Timpii de tranzit includ zborul și operațiunile vamale standard. Serviciul Express poate reduce timpii cu până la 30% față de valorile de mai jos.',
        headers: ['Regiune', 'Hub-uri Principale', 'Frecvență', 'Tranzit'],
        note: '* Timpii sunt orientativi. Contactați-ne pentru ofertă personalizată pe ruta ta specifică.',
      },
      routeTable: [
        { region: 'Europa de Vest & Est', hubs: 'Frankfurt · Amsterdam · Londra · Milano · Madrid · Oslo · Viena · Berlin · Liège · Praga · Vilnius · Chișinău · București · Sofia', freq: 'Zilnic', transit: '24–36h' },
        { region: 'China & Asia de Est', hubs: 'Shanghai · Guangzhou · Beijing · Hong Kong · Zhengzhou · Tokyo · Seoul', freq: 'Zilnic', transit: '48–72h' },
        { region: 'SUA & Canada', hubs: 'New York (JFK/EWR) · Miami · Chicago · Atlanta · Houston · Denver · Toronto', freq: 'Zilnic', transit: '72–96h' },
        { region: 'Orientul Mijlociu & Turcia', hubs: 'Istanbul · Dubai (DWC) · Sharjah · Tel Aviv · Kuwait · Baghdad · Erbil · Basra', freq: 'Zilnic', transit: '24–48h' },
        { region: 'Asia Centrală', hubs: 'Almaty · Tashkent · Bishkek · Ashgabat · Aktau · Atyrau', freq: 'Zilnic', transit: '36–60h' },
        { region: 'Asia de Sud & Sud-Est', hubs: 'Mumbai · Singapore · Kuala Lumpur · Ahmedabad · Kolkata', freq: 'Zilnic', transit: '48–72h' },
        { region: 'America de Sud', hubs: 'Buenos Aires (EZE) · Santiago (SCL)', freq: 'Zilnic', transit: '4–6 zile' },
      ],
      regionsSection: {
        label: 'Ghid pe Regiuni',
        title: 'Tot ce Trebuie să Știi',
        titleGold: 'despre Fiecare Rută',
        subtitle: 'Informații practice, specifice fiecărei regiuni - taxe vamale, documente necesare, hub-uri principale și sfaturi de la experți.',
      },
      regions: [
        {
          imgAlt: 'Shanghai skyline cargo hub',
          label: 'China & Asia de Est',
          title: 'Import din China - Ghidul Complet',
          paragraphs: [
            'China este sursa nr. 1 de importuri pentru companiile moldovenești. Shanghai (PVG/SHA), Guangzhou (CAN) și Shenzhen (SZX) sunt hub-urile principale de export. OKI WAY organizează colectarea mărfii din toate provinciile chineze, cu consolidare în Shanghai sau Guangzhou pentru expedițiile aeriene.',
            'Documente necesare pentru import din China în Moldova: factură comercială în engleză sau română cu descrierea detaliată a mărfii și codul HS, packing list cu greutăți și dimensiuni per colet, certificat de origine Forma A (pentru beneficierea de taxe SGP), declarație de conformitate CE pentru produse electrice, și eventual certificat de inspecție SGS sau BV pentru import conform acreditivului bancar.',
            'Taxele vamale de import din China în Moldova: electronice 0–12% din valoarea CIF, textile 12–20%, produse chimice 5–10%, mașini și utilaje 0–5%. Suplimentar, se aplică TVA 20% și accize pentru anumite categorii (tutun, alcool, produse petroliere). OKI WAY calculează costul total de import înainte de expediție - zero surprize la vămuire.',
            'Cel mai rapid zbor: Shanghai–Frankfurt–Chișinău, cu tranzit de 48–52h. Alternativ: Shanghai–Baku–Chișinău, 36–42h. Frecvență: 3 zboruri pe săptămână din Shanghai, cu posibilitate charter pentru volume peste 10t.',
          ],
        },
        {
          imgAlt: 'Frankfurt airport Europa hub',
          label: 'Europa de Vest',
          title: 'Import din Europa - Simplu și Rapid',
          reverse: true,
          paragraphs: [
            'Frankfurt (FRA) este cel mai mare hub cargo din Europa și punctul de intrare pentru marea majoritate a importurilor moldovenești din UE. Amsterdam (AMS), Paris (CDG) și Milano (MXP) completează acoperirea vest-europeană. Frecvențele zilnice asigură flexibilitate maximă.',
            'Moldova are un Acord de Liber Schimb aprofundat cu UE (DCFTA), ceea ce înseamnă că mărfurile originare din UE beneficiază de taxe vamale reduse sau zero la import în Moldova. Condiție esențială: certificatul de origine EUR.1 sau declarația de origine pe factură pentru expeditorii autorizați.',
            'Unele produse europene necesită avize suplimentare la import în Moldova: autorizație ANSP pentru alimente, aviz AMDM pentru medicamente, autorizație pentru substanțe chimice periculoase. Echipa OKI WAY cunoaște cerințele specifice fiecărei categorii și pregătește dosarul complet înainte de transport.',
            'Tranzit Frankfurt–Chișinău: 12–18 ore. Tranzit Milano/Paris/Amsterdam: 18–24 ore. Pentru urgențe, sunt disponibile zboruri comerciale de pasageri cu capacitate cargo aproape zilnic - OKI WAY accesează și această capacitate atunci când situația o impune.',
          ],
        },
        {
          imgAlt: 'Dubai Airport cargo terminal',
          label: 'Golf & Orientul Mijlociu',
          title: 'Dubai - Hub Global la Jumătatea Distanței',
          paragraphs: [
            'Dubai International Airport (DXB) și Dubai World Central (DWC/Al Maktoum) se numără printre cele mai mari hub-uri cargo din lume. Poziția geografică unică a Dubai-ului - la 3–4h zbor față de cele mai importante destinații - îl face un punct de transbordare ideal pentru mărfuri venite din Asia, Africa sau America.',
            'Importul de mărfuri din zonele libere din Dubai (Jebel Ali, DAFZA, Dubai CommerCity) are avantajul unor proceduri de export simplificate și fără TVA emiratez. Mulți importatori moldoveni folosesc Dubai ca hub de consolidare: mărfuri din India, Pakistan, Bangladesh și China se centralizează în Dubai pentru un singur zbor spre Moldova.',
            'Tranzit Dubai–Chișinău: 36–48h. Frecvență: 4 zboruri pe săptămână. Documente necesare: factură în engleză sau arabă, certificat de origine arab (Camera de Comerț Dubai), packing list, și eventual certificat halal pentru produse alimentare destinate piețelor islamice.',
            'Istanbul (IST) este un alt hub major al regiunii, cu conexiuni directe spre Moldova. Frecvență 5×/săptămână, tranzit 12–18h - ideal pentru textile, mobilă și produse alimentare turcești.',
          ],
        },
        {
          imgAlt: 'Mumbai India cargo logistics',
          label: 'Asia de Sud & Centrală',
          title: 'India, Pakistan & Asia Centrală',
          reverse: true,
          paragraphs: [
            'Mumbai (BOM) și Delhi (DEL) sunt hub-urile principale pentru importuri din India. Textile, produse farmaceutice generice, materiale de construcții, condimente și produse chimice sunt principalele categorii de marfă. Tranzit Mumbai–Chișinău: 48–60h, cu escală în Frankfurt sau Baku.',
            'Almaty (ALA) și Tashkent (TAS) sunt hub-uri cargo în creștere rapidă pentru Asia Centrală. Bumbac, metale, produse petrochimice și echipamente industriale sunt exportate frecvent din regiune. Ruta Almaty–Baku–Chișinău oferă tranzit de 24–30h cu frecvență de 2×/săptămână.',
            'Importul din India necesită atenție specială la certificatele de calitate: BIS (Bureau of Indian Standards) pentru produse electrice, FSSAI pentru alimente, CDSCO pentru dispozitive medicale. Documente vamale indiene: Bill of Lading, Invoice + Packing List, Certificate of Origin (emis de Federația Organizațiilor de Export din India).',
            'Kazakhstan și Uzbekistan au acorduri comerciale cu Moldova - tarife vamale preferențiale pentru anumite categorii. Consultați echipa OKI WAY pentru evaluarea taxelor specifice produsului dumneavoastră.',
          ],
        },
      ],
      incotermsSection: {
        label: 'Ghid Incoterms',
        title: 'Ce Înseamnă EXW, FOB,',
        titleGold: 'CIF, DAP?',
        subtitle: 'Incoterms 2020 definesc cine plătește transportul și cine suportă riscul - exportatorul sau importatorul. Alegerea greșită a termenului poate costa mii de euro.',
        headers: ['Incoterm', 'Cine plătește transportul', 'Cine suportă riscul', 'Recomandat pentru...'],
        rows: [
          ['EXW (Ex Works)', 'Importatorul integral', 'Importatorul, de la poarta fabricii', 'Control total al costurilor de transport'],
          ['FCA (Free Carrier)', 'Importatorul de la locul convenit', 'Importatorul, de la preluarea de carrier', 'Import din China cu forwarder propriu'],
          ['FOB (Free on Board)', 'Importatorul, de la bord navă/avion', 'Importatorul, de la bord', 'Import maritim clasic (mai puțin aerian)'],
          ['CPT (Carriage Paid To)', 'Exportatorul până la destinație', 'Importatorul, de la predare la carrier', 'Exportator serios care gestionează freight-ul'],
          ['CIF (Cost, Insurance, Freight)', 'Exportatorul + asigurare', 'Importatorul, de la bord', 'Import maritim cu asigurare inclusă'],
          ['DAP (Delivered at Place)', 'Exportatorul până la destinație', 'Exportatorul până la destinație', 'Importator pasiv - plătești doar vamuirea'],
          ['DDP (Delivered Duty Paid)', 'Exportatorul total, inclusiv vamă', 'Exportatorul integral', 'Cea mai simplă variantă pentru importator'],
        ],
        tip: 'Recomandarea OKI WAY: Pentru importuri din China, negociați EXW sau FCA Shanghai - veți controla complet transportul și veți evita supratarifele aplicate de freight forwarderii chinezi. Dacă furnizorul insistă pe FOB sau CIF, cereți-ne să comparăm prețul lor cu oferta noastră directă. De regulă, economisiți 15–30% negociind direct cu OKI WAY față de transportul inclus de furnizor.',
      },
      customsSection: {
        label: 'Ghid Vamal',
        title: 'Vămuire la Import -',
        titleGold: 'Pas cu Pas',
        subtitle: 'Procesul vamal moldovenesc este transparent și predictibil - dacă documentele sunt corecte. OKI WAY gestionează tot, dar vă explicăm procesul pentru deplină transparență.',
        steps: [
          { icon: '1', title: 'Pre-declarare electronică', desc: 'Cu 24h înainte de aterizare, depunem declarația vamală electronică (E-customs) cu toate datele mărfii. Sistemul asignă automat canalul de vămuire: verde (liberare fără control fizic), galben (control documentar), roșu (control fizic).' },
          { icon: '2', title: 'Plata taxelor vamale', desc: 'Calculăm și achităm taxele vamale de import, TVA la import (20% din valoarea CIF) și eventuale accize. Plata se face prin contul bancar al Serviciului Vamal sau cu cardul la ghișeu. Chitanța de plată este condiție obligatorie pentru liberarea mărfii.' },
          { icon: '3', title: 'Controlul fizic (dacă e cazul)', desc: 'Canalul roșu implică deschiderea coletelor și verificarea mărfii de ofițerul vamal. OKI WAY este prezent fizic la control, cu documentele complete. Durata variază între 2–8 ore, în funcție de volumul mărfii.' },
          { icon: '4', title: 'Liberarea mărfii', desc: 'Decizia de liberare este emisă electronic în sistemul Asycuda World. Marfa este predată importatorului sau transportatorului de livrare finală. Documentele vamale originale (declarație de import, chitanțe) se predau importatorului pentru arhivare (obligatorie 10 ani).' },
          { icon: '5', title: 'Livrarea finală', desc: 'De la depozitul vamal al aeroportului, marfa ajunge la adresa dvs. cu vehiculele partenerilor noștri de livrare - în aceeași zi sau a doua zi, în funcție de ora liberării. Confirmare de livrare cu semnătură și fotografii.' },
          { icon: '6', title: 'Raportul final', desc: 'OKI WAY vă trimite automat raportul complet al expediției: timeline, documente originale (AWB, declarație vamală, facturi), costul detaliat pe componente și certificatul de livrare. Totul arhivat digital și accesibil oricând.' },
        ],
      },
      faqTitle: 'Întrebări Frecvente despre Rute și Vămuire',
      faqItems: [
        {
          q: 'Care este cel mai rapid drum din China în Moldova?',
          a: 'Ruta Shanghai–Frankfurt–Chișinău via Silk Way West oferă cel mai scurt timp de tranzit: 48–52 ore de la ridicarea mărfii în Shanghai până la livrarea în Chișinău. Zborurile pleacă marți, joi și sâmbătă din Shanghai (CEST). Există și varianta via Baku (hub Silk Way West), cu tranzit de 36–42h, disponibilă zilnic. Recomandăm confirmarea comenzii cu cel puțin 48h înainte de zbor pentru garantarea spațiului.',
        },
        {
          q: 'Transportați din Turcia (Istanbul) direct în Moldova?',
          a: 'Da, Istanbul este unul dintre cele mai active hub-uri pentru importatorii moldoveni. Frecvență de 5× pe săptămână, tranzit 12–18h. Mulți producători din industria textilă, de mobilă și alimentară din Turcia exportă regulat în Moldova prin OKI WAY. Tarifele sunt competitive datorită volumelor mari pe această rută.',
        },
        {
          q: 'Pot importa din SUA ca persoană fizică sau trebuie să fiu firmă?',
          a: 'Importul din SUA poate fi realizat atât de companii (SRL, SA) cât și de persoane fizice. Persoanele fizice beneficiază de o franchiză de scutire vamală de 150 EUR per expeditie. Pentru valori mai mari, se aplică taxe vamale conform Tarifului Vamal al Moldovei. OKI WAY gestionează vamuirea indiferent de statutul importatorului. Ruta New York–Frankfurt–Chișinău: tranzit 72–96h, frecvență 2×/săptămână.',
        },
        {
          q: 'Cât de mult afectează sezonalitatea prețurile și disponibilitatea?',
          a: 'Octombrie–decembrie este cel mai aglomerat sezon cargo (Black Friday, Crăciun, Revelion). În această perioadă, tarifele per kg cresc cu 20–40% față de media anuală, iar disponibilitatea de spațiu scade semnificativ. Recomandăm rezervarea cu minimum 3 săptămâni înainte în Q4. Lunile mai puțin solicitate (ianuarie–februarie, iulie–august) oferă tarife mai avantajoase cu disponibilitate imediată.',
        },
        {
          q: 'Există diferențe de taxe vamale în funcție de ruta de origine?',
          a: 'Da, taxele vamale de import în Moldova diferă în funcție de țara de origine, prin sistemul de preferințe tarifare. Mărfurile din UE beneficiază de taxe reduse sau zero conform Acordului de Liber Schimb DCFTA (Moldova–UE). Mărfurile din China sunt supuse taxei MFN (Most Favored Nation) standard. Din Turcia se aplică acordul preferențial bilateral. Echipa noastră calculează taxele vamale exacte în oferta inițială - fără surprize la vămuire.',
        },
        {
          q: 'Transportați mărfuri din zone speciale (zone libere, depozite bonded)?',
          a: 'Da, avem experiență în ridicarea mărfurilor din zonele libere din Dubai (Jebel Ali), Shanghai (Waigaoqiao FTZ), Hong Kong și Rotterdam. Mărfurile din zone libere au adesea proceduri de export simplificate - un avantaj real pentru viteza de expeditie. OKI WAY coordonează cu agentul vamal local pentru documentele de ieșire din zona liberă și documentele de import în Moldova.',
        },
        {
          q: 'Pot combina marfă din mai multe țări într-o singură expeditie spre Moldova?',
          a: 'Absolut - aceasta este o practică frecventă numită "multi-origin consolidation". Exemplu: ridicăm materie primă din China, ambalaje din Italia și accesorii din Turcia, le consolidăm într-un hub comun (Frankfurt sau Dubai) și trimitem o singură expeditie combinată spre Moldova. Simplifică documentația, reduce costul de handling și accelerează vămuirea. Contactați-ne pentru planificarea unui astfel de transport.',
        },
        {
          q: 'Care sunt cele mai frecvente erori de vămuire și cum le evitați?',
          a: 'Cele mai frecvente probleme: (1) Clasificare tarifară greșită - cod HS incorect duce la suprataxare sau blocaj vamal. (2) Valoare în vamă subdeclarată - risc de reevaluare și penalizare. (3) Documente lipsă - certificat de origine, avize speciale pentru produse reglementate. (4) Descriere vagă a mărfii în factură - "marfă diversă" sau "produse" nu sunt acceptate. OKI WAY verifică toate documentele cu 48h înainte de aterizare și coordonează proactiv cu vama.',
        },
        {
          q: 'Cât durează vămuirea la Aeroportul Internațional Chișinău?',
          a: 'În condiții normale, vămuirea durează 2–4 ore de la aterizarea aeronavei (pentru expeditii cu documente complete). Controlul fizic al mărfii (dacă este selectat aleatoriu) adaugă 4–8 ore. Produsele farmaceutice, alimentare sau cu licențe speciale pot necesita 24–48h pentru verificare de către autoritățile sectoriale (ANSP, ANSA, AMDM). OKI WAY depune declarația vamală electronic înainte de aterizare - câștigăm astfel ore valoroase.',
        },
        {
          q: 'Oferiți livrare la domiciliu/sediu după vămuire?',
          a: 'Da, serviciul door-to-door include livrarea finală la adresa specificată din Moldova. Parteneri de livrare verificați în Chișinău (livrare în aceeași zi cu vămuirea) și în toată țara (livrare 24–48h). Pentru mărfuri voluminoase sau palete, avem acces la flote de camionete și camioane cu platformă lift. Tariful de livrare finală este inclus în oferta inițială sau poate fi calculat separat.',
        },
      ],
      cta: {
        title: 'Planifică Importul de pe Ruta Ta',
        subtitle: 'Spune-ne din ce țară importi, ce marfă și când ai nevoie. Calculăm costul total (transport + vamă + livrare) și îți trimitem oferta completă în 2 ore.',
        btnText: 'Solicită Ofertă pe Ruta Mea',
      },
    },

    // ── RUSSIAN ─────────────────────────────────────────
    ru: {
      hero: {
        label: 'Маршруты',
        title: 'ГЛОБАЛЬНЫЕ МАРШРУТЫ',
        titleGold: 'В МОЛДОВУ',
        subtitle: 'Связываем Молдову с более чем 60 направлениями грузовых авиаперевозок по Европе, Азии, Северной Америке и Ближнему Востоку. Гарантированная частота рейсов, прозрачные сроки транзита.',
        seoTitle: 'Маршруты авиаперевозок Молдова | Китай · Европа · Дубай | OKI WAY',
      },
      trust: [
        { num: '60+', label: 'Направлений по всему миру' },
        { num: '6', label: 'Континентов охвата' },
        { num: '24ч', label: 'Мин. транзит (EU)' },
        { num: '5×/нед.', label: 'Частота Стамбул-MD' },
        { num: '99%', label: 'Доставок в срок' },
      ],
      tableSection: {
        label: 'Частота и сроки транзита',
        title: 'Полная таблица',
        titleGold: 'авиамаршрутов',
        subtitle: 'Сроки транзита включают перелёт и стандартное таможенное оформление. Экспресс-сервис позволяет сократить время в пути до 30%.',
        headers: ['Регион', 'Основные хабы', 'Частота', 'Транзит'],
        note: '* Сроки носят ориентировочный характер. Свяжитесь с нами для расчёта персонального маршрута.',
      },
      routeTable: [
        { region: 'Западная и Восточная Европа', hubs: 'Франкфурт · Амстердам · Лондон · Милан · Мадрид · Осло · Вена · Берлин · Льеж · Прага · Вильнюс · Кишинёв · Бухарест · София', freq: 'Ежедневно', transit: '24–36ч' },
        { region: 'Китай и Восточная Азия', hubs: 'Шанхай · Гуанчжоу · Пекин · Гонконг · Чжэнчжоу · Токио · Сеул', freq: 'Ежедневно', transit: '48–72ч' },
        { region: 'США и Канада', hubs: 'Нью-Йорк (JFK/EWR) · Майами · Чикаго · Атланта · Хьюстон · Денвер · Торонто', freq: 'Ежедневно', transit: '72–96ч' },
        { region: 'Ближний Восток и Турция', hubs: 'Стамбул · Дубай (DWC) · Шарджа · Тель-Авив · Кувейт · Багдад · Эрбиль · Басра', freq: 'Ежедневно', transit: '24–48ч' },
        { region: 'Центральная Азия', hubs: 'Алматы · Ташкент · Бишкек · Ашхабад · Актау · Атырау', freq: 'Ежедневно', transit: '36–60ч' },
        { region: 'Южная и Юго-Восточная Азия', hubs: 'Мумбаи · Сингапур · Куала-Лумпур · Ахмадабад · Калькутта', freq: 'Ежедневно', transit: '48–72ч' },
        { region: 'Южная Америка', hubs: 'Буэнос-Айрес (EZE) · Сантьяго (SCL)', freq: 'Ежедневно', transit: '4–6 дней' },
      ],
      regionsSection: {
        label: 'Гид по регионам',
        title: 'Всё что нужно знать',
        titleGold: 'о каждом маршруте',
        subtitle: 'Практическая информация по каждому региону — таможенные пошлины, необходимые документы, ключевые хабы и советы от экспертов.',
      },
      regions: [
        {
          imgAlt: 'Шанхай грузовой хаб',
          label: 'Китай и Восточная Азия',
          title: 'Импорт из Китая — Полный гид',
          paragraphs: [
            'Китай — источник импорта №1 для молдавских компаний. Шанхай (PVG/SHA), Гуанчжоу (CAN) и Шэньчжэнь (SZX) — крупнейшие экспортные хабы. OKI WAY организует забор груза из любой провинции Китая с консолидацией в Шанхае или Гуанчжоу для авиаотправки.',
            'Документы для импорта из Китая в Молдову: коммерческий инвойс на английском или румынском с детальным описанием товара и кодом HS, упаковочный лист с весом и размерами каждого места, сертификат происхождения формы А (для применения льгот СГП), декларация соответствия CE для электротоваров, при необходимости — инспекционный сертификат SGS или BV.',
            'Таможенные пошлины при ввозе из Китая в Молдову: электроника 0–12% от стоимости CIF, текстиль 12–20%, химическая продукция 5–10%, машины и оборудование 0–5%. Дополнительно взимается НДС 20% и акцизы на отдельные категории (табак, алкоголь, нефтепродукты). OKI WAY рассчитывает полную стоимость импорта до отправки груза — никаких сюрпризов на таможне.',
            'Самый быстрый маршрут: Шанхай–Франкфурт–Кишинёв, транзит 48–52 часа. Альтернатива: Шанхай–Баку–Кишинёв, 36–42 часа. Частота: 3 рейса в неделю из Шанхая, возможна чартерная организация для объёмов свыше 10 тонн.',
          ],
        },
        {
          imgAlt: 'Франкфуртский аэропорт, европейский хаб',
          label: 'Западная Европа',
          title: 'Импорт из Европы — Просто и быстро',
          reverse: true,
          paragraphs: [
            'Франкфурт (FRA) — крупнейший грузовой хаб Европы и основной пункт ввоза европейских товаров в Молдову. Амстердам (AMS), Париж (CDG) и Милан (MXP) обеспечивают охват всей Западной Европы. Ежедневные рейсы дают максимальную гибкость.',
            'Молдова имеет углублённое соглашение о свободной торговле с ЕС (УВЗСТ/DCFTA), что позволяет ввозить европейские товары по нулевым или сниженным пошлинам. Обязательное условие: сертификат происхождения EUR.1 или заявление о происхождении на инвойсе для уполномоченных экспортёров.',
            'Ряд европейских товаров требует дополнительных разрешений при ввозе в Молдову: допуск ANSP для продуктов питания, разрешение AMDM для лекарственных средств, авторизация на ввоз опасных химических веществ. Команда OKI WAY знает специфику каждой категории и готовит полный пакет документов заблаговременно.',
            'Время транзита Франкфурт–Кишинёв: 12–18 часов. Из Милана/Парижа/Амстердама: 18–24 часа. В экстренных случаях OKI WAY задействует пассажирские рейсы с грузовой ёмкостью — они доступны ежедневно практически по всем европейским направлениям.',
          ],
        },
        {
          imgAlt: 'Грузовой терминал аэропорта Дубай',
          label: 'Персидский залив и Ближний Восток',
          title: 'Дубай — мировой хаб на перекрёстке путей',
          paragraphs: [
            'Международный аэропорт Дубая (DXB) и Dubai World Central (DWC/Аль-Мактум) входят в число крупнейших грузовых хабов мира. Уникальное географическое положение Дубая — 3–4 часа лёта до большинства ключевых точек — делает его идеальным узлом для перевалки грузов из Азии, Африки и Америки.',
            'Ввоз товаров из свободных зон Дубая (Джебель-Али, DAFZA, Dubai CommerCity) упрощён — без эмиратского НДС, с минимальными экспортными процедурами. Многие молдавские импортёры используют Дубай как консолидационный хаб: товары из Индии, Пакистана, Бангладеш и Китая объединяются в одну отправку в Дубае для единого рейса в Молдову.',
            'Транзит Дубай–Кишинёв: 36–48 часов. Частота рейсов: 4 раза в неделю. Необходимые документы: инвойс на английском или арабском, арабский сертификат происхождения (Торговая палата Дубая), упаковочный лист, при необходимости — халяльный сертификат.',
            'Стамбул (IST) — ещё один ключевой хаб в регионе с прямыми рейсами в Молдову. Частота 5×/нед., транзит 12–18 часов — оптимально для текстиля, мебели и турецких продуктов питания.',
          ],
        },
        {
          imgAlt: 'Грузовая логистика Мумбаи Индия',
          label: 'Южная и Центральная Азия',
          title: 'Индия, Пакистан и Центральная Азия',
          reverse: true,
          paragraphs: [
            'Мумбаи (BOM) и Дели (DEL) — главные хабы для импорта из Индии. Основные категории: текстиль, дженерики-фармацевтика, стройматериалы, специи, химическая продукция. Транзит Мумбаи–Кишинёв: 48–60 часов, с пересадкой во Франкфурте или Баку.',
            'Алматы (ALA) и Ташкент (TAS) стремительно набирают вес как грузовые хабы для Центральной Азии. Из региона активно экспортируются хлопок, металлы, нефтехимическая продукция и промышленное оборудование. Маршрут Алматы–Баку–Кишинёв: транзит 24–30 часов, частота 2×/нед.',
            'Импорт из Индии требует повышенного внимания к сертификатам качества: BIS для электротоваров, FSSAI для продуктов питания, CDSCO для медицинских изделий. Индийские таможенные документы: коносамент (Bill of Lading), инвойс + упаковочный лист, сертификат происхождения (FIEO).',
            'Казахстан и Узбекистан имеют торговые соглашения с Молдовой — льготные пошлины применяются к отдельным категориям товаров. Обратитесь в команду OKI WAY за расчётом конкретных ставок для вашего товара.',
          ],
        },
      ],
      incotermsSection: {
        label: 'Гид по Incoterms',
        title: 'Что такое EXW, FOB,',
        titleGold: 'CIF, DAP?',
        subtitle: 'Incoterms 2020 определяют, кто оплачивает перевозку и кто несёт риск утраты груза — продавец или покупатель. Неправильный выбор условия может обойтись в тысячи евро.',
        headers: ['Инкотермс', 'Кто оплачивает перевозку', 'Кто несёт риск', 'Рекомендуется для...'],
        rows: [
          ['EXW (Ex Works)', 'Импортёр полностью', 'Импортёр с ворот завода', 'Полный контроль расходов на доставку'],
          ['FCA (Free Carrier)', 'Импортёр с оговорённого места', 'Импортёр с момента передачи перевозчику', 'Импорт из Китая с собственным форвардером'],
          ['FOB (Free on Board)', 'Импортёр с борта судна/самолёта', 'Импортёр с борта', 'Классический морской импорт (реже авиа)'],
          ['CPT (Carriage Paid To)', 'Экспортёр до места назначения', 'Импортёр с момента передачи перевозчику', 'Надёжный экспортёр, управляющий фрахтом'],
          ['CIF (Cost, Insurance, Freight)', 'Экспортёр + страхование', 'Импортёр с борта', 'Морской импорт со страховкой в цене'],
          ['DAP (Delivered at Place)', 'Экспортёр до места назначения', 'Экспортёр до места назначения', 'Пассивный импортёр — платит только таможню'],
          ['DDP (Delivered Duty Paid)', 'Экспортёр полностью, включая пошлины', 'Экспортёр полностью', 'Самый простой вариант для импортёра'],
        ],
        tip: 'Рекомендация OKI WAY: при импорте из Китая договаривайтесь об условиях EXW или FCA Shanghai — так вы полностью контролируете логистику и избегаете наценок китайских форвардеров. Если поставщик настаивает на FOB или CIF, запросите у нас сравнительный расчёт. Как правило, прямое сотрудничество с OKI WAY экономит от 15 до 30% стоимости перевозки.',
      },
      customsSection: {
        label: 'Таможенный гид',
        title: 'Таможенное оформление —',
        titleGold: 'шаг за шагом',
        subtitle: 'Молдавская таможня прозрачна и предсказуема при наличии правильно оформленных документов. OKI WAY берёт весь процесс на себя, но мы объясняем каждый этап — никаких тёмных пятен.',
        steps: [
          { icon: '1', title: 'Электронное предварительное декларирование', desc: 'За 24 часа до прилёта подаём электронную таможенную декларацию (E-customs) с полными данными о грузе. Система автоматически присваивает канал оформления: зелёный (выпуск без физического досмотра), жёлтый (документальный контроль), красный (физический досмотр).' },
          { icon: '2', title: 'Уплата таможенных платежей', desc: 'Рассчитываем и уплачиваем ввозные таможенные пошлины, НДС при импорте (20% от стоимости CIF) и акцизы при наличии. Оплата через банковский счёт Таможенной службы или по карте на кассе. Квитанция об оплате — обязательное условие для выпуска груза.' },
          { icon: '3', title: 'Физический досмотр (при необходимости)', desc: 'Красный канал предполагает вскрытие мест и осмотр товара таможенным инспектором. Сотрудник OKI WAY присутствует при досмотре с полным пакетом документов. Продолжительность — от 2 до 8 часов в зависимости от объёма партии.' },
          { icon: '4', title: 'Выпуск груза', desc: 'Решение о выпуске оформляется в системе Asycuda World. Груз передаётся импортёру или перевозчику для финальной доставки. Оригиналы таможенных документов (ГТД, квитанции) передаются импортёру для хранения (обязательно 10 лет).' },
          { icon: '5', title: 'Доставка до адреса', desc: 'Со склада временного хранения аэропорта груз доставляется по указанному адресу транспортом наших партнёров — в день выпуска или на следующий день, в зависимости от времени оформления. Подтверждение доставки с подписью и фотофиксацией.' },
          { icon: '6', title: 'Итоговый отчёт', desc: 'OKI WAY автоматически направляет полный отчёт об отправке: хронология, оригиналы документов (AWB, ГТД, инвойсы), детализация затрат и свидетельство о доставке. Всё хранится в цифровом архиве и доступно в любое время.' },
        ],
      },
      faqTitle: 'Часто задаваемые вопросы о маршрутах и таможне',
      faqItems: [
        {
          q: 'Какой самый быстрый маршрут из Китая в Молдову?',
          a: 'Маршрут Шанхай–Франкфурт–Кишинёв via Silk Way West обеспечивает минимальное время транзита: 48–52 часа от момента забора груза в Шанхае до доставки в Кишинёве. Рейсы отправляются по вторникам, четвергам и субботам из Шанхая (CEST). Альтернатива — маршрут через Баку (хаб Silk Way West), транзит 36–42 часа, ежедневно. Рекомендуем подтверждать заявку минимум за 48 часов до вылета для гарантии места.',
        },
        {
          q: 'Выполняете ли вы перевозки из Турции (Стамбул) напрямую в Молдову?',
          a: 'Да, Стамбул — один из наиболее востребованных направлений среди молдавских импортёров. Частота рейсов — 5 раз в неделю, транзит 12–18 часов. Турецкие производители из текстильной, мебельной и пищевой отраслей регулярно отгружают товары в Молдову через OKI WAY. Тарифы на этом направлении особенно конкурентоспособны за счёт высоких объёмов.',
        },
        {
          q: 'Могу ли я как физическое лицо импортировать товары из США?',
          a: 'Да, импортировать из США могут как юридические лица (ООО, АО), так и физические. Физическим лицам предоставляется таможенная льгота в размере 150 EUR на одну отправку. Для сумм сверх нормы применяются таможенные пошлины по Таможенному тарифу Молдовы. OKI WAY оформляет таможню вне зависимости от статуса импортёра. Маршрут Нью-Йорк–Франкфурт–Кишинёв: транзит 72–96 часов, 2 рейса в неделю.',
        },
        {
          q: 'Как сезонность влияет на тарифы и наличие мест?',
          a: 'Октябрь–декабрь — пик грузовых перевозок (Чёрная пятница, Рождество, Новый год). В этот период тарифы за кг возрастают на 20–40% по сравнению с годовой нормой, а доступность мест существенно снижается. В четвёртом квартале рекомендуем бронировать места минимум за 3 недели. В межсезонье (январь–февраль, июль–август) тарифы привлекательнее, а места доступны без ожидания.',
        },
        {
          q: 'Зависят ли таможенные пошлины от страны происхождения?',
          a: 'Да, ввозные пошлины в Молдове различаются в зависимости от страны происхождения согласно системе тарифных преференций. Товары из ЕС ввозятся по нулевым или сниженным ставкам в соответствии с УВЗСТ (Молдова–ЕС). На китайские товары применяется режим наибольшего благоприятствования (РНБ). По Турции действует двустороннее преференциальное соглашение. Наши специалисты рассчитывают точные пошлины уже на этапе коммерческого предложения.',
        },
        {
          q: 'Работаете ли вы с грузами из свободных зон и таможенных складов?',
          a: 'Да, у нас есть опыт работы с грузами из свободных зон Дубая (Джебель-Али), Шанхая (Вайгаоцяо СЭЗ), Гонконга и Роттердама. Товары из свободных зон нередко имеют упрощённые экспортные процедуры — это ускоряет отправку. OKI WAY координирует оформление документов на выпуск из зоны и ввоз в Молдову совместно с местным таможенным агентом.',
        },
        {
          q: 'Можно ли объединить грузы из нескольких стран в одну отправку в Молдову?',
          a: 'Безусловно — это распространённая практика, называемая "мульти-ориджин консолидация". Пример: забираем сырьё из Китая, упаковку из Италии и фурнитуру из Турции, объединяем всё в одном хабе (Франкфурт или Дубай) и отправляем единым рейсом в Молдову. Это упрощает документооборот, снижает обработочные расходы и ускоряет таможенное оформление. Свяжитесь с нами для организации такой схемы.',
        },
        {
          q: 'Какие таможенные ошибки встречаются чаще всего и как вы их избегаете?',
          a: 'Наиболее частые проблемы: (1) неверная тарифная классификация — ошибочный код HS ведёт к доначислению пошлин или задержке; (2) занижение таможенной стоимости — риск доначисления и штрафов; (3) отсутствие документов — сертификат происхождения, специальные разрешения для регулируемых товаров; (4) расплывчатое описание товара в инвойсе — формулировки "разные товары" или "продукция" таможня не принимает. OKI WAY проверяет все документы за 48 часов до прилёта и заблаговременно взаимодействует с таможней.',
        },
        {
          q: 'Сколько длится таможенное оформление в Кишинёвском международном аэропорту?',
          a: 'При наличии полного пакета документов таможенное оформление занимает 2–4 часа с момента посадки самолёта. Физический досмотр (при случайном отборе) добавляет ещё 4–8 часов. Фармацевтические, пищевые и лицензируемые товары могут потребовать 24–48 часов для проверки отраслевыми надзорными органами (ANSP, ANSA, AMDM). OKI WAY подаёт декларацию в электронном виде до прилёта — экономим ценные часы.',
        },
        {
          q: 'Осуществляете ли вы доставку по адресу после таможенного оформления?',
          a: 'Да, услуга "от двери до двери" включает финальную доставку по указанному адресу в Молдове. Проверенные партнёры по доставке в Кишинёве (в день выпуска таможней) и по всей стране (доставка 24–48 часов). Для крупногабаритных грузов и паллет у нас есть доступ к автопаркам фургонов и грузовиков с гидрабортом. Стоимость финальной доставки включена в первоначальное предложение или рассчитывается отдельно.',
        },
      ],
      cta: {
        title: 'Спланируйте импорт по нужному маршруту',
        subtitle: 'Сообщите нам страну отправления, тип товара и желаемые сроки — мы рассчитаем полную стоимость (фрахт + таможня + доставка) и пришлём готовое предложение в течение 2 часов.',
        btnText: 'Запросить расчёт по маршруту',
      },
    },

    // ── ENGLISH ──────────────────────────────────────────
    en: {
      hero: {
        label: 'Routes',
        title: 'GLOBAL ROUTES',
        titleGold: 'TO MOLDOVA',
        subtitle: 'We connect Moldova to over 60 cargo destinations across Europe, Asia, North America and the Middle East. Guaranteed frequencies, transparent transit times.',
        seoTitle: 'Air Freight Routes Moldova | China · Europe · Dubai | OKI WAY',
      },
      trust: [
        { num: '60+', label: 'Global Destinations' },
        { num: '6', label: 'Continents Covered' },
        { num: '24h', label: 'Min. Transit (EU)' },
        { num: '5×/wk', label: 'Istanbul-MD Frequency' },
        { num: '99%', label: 'On-Time Delivery' },
      ],
      tableSection: {
        label: 'Frequencies & Transit Times',
        title: 'Full Air Route',
        titleGold: 'Schedule',
        subtitle: 'Transit times include the flight and standard customs clearance. Express service can reduce transit by up to 30%.',
        headers: ['Region', 'Main Hubs', 'Frequency', 'Transit'],
        note: '* Times are indicative. Contact us for a customised quote on your specific route.',
      },
      routeTable: [
        { region: 'Western & Eastern Europe', hubs: 'Frankfurt · Amsterdam · London · Milan · Madrid · Oslo · Vienna · Berlin · Liège · Prague · Vilnius · Chisinau · Bucharest · Sofia', freq: 'Daily', transit: '24–36h' },
        { region: 'China & East Asia', hubs: 'Shanghai · Guangzhou · Beijing · Hong Kong · Zhengzhou · Tokyo · Seoul', freq: 'Daily', transit: '48–72h' },
        { region: 'USA & Canada', hubs: 'New York (JFK/EWR) · Miami · Chicago · Atlanta · Houston · Denver · Toronto', freq: 'Daily', transit: '72–96h' },
        { region: 'Middle East & Turkey', hubs: 'Istanbul · Dubai (DWC) · Sharjah · Tel Aviv · Kuwait · Baghdad · Erbil · Basra', freq: 'Daily', transit: '24–48h' },
        { region: 'Central Asia', hubs: 'Almaty · Tashkent · Bishkek · Ashgabat · Aktau · Atyrau', freq: 'Daily', transit: '36–60h' },
        { region: 'South & Southeast Asia', hubs: 'Mumbai · Singapore · Kuala Lumpur · Ahmedabad · Kolkata', freq: 'Daily', transit: '48–72h' },
        { region: 'South America', hubs: 'Buenos Aires (EZE) · Santiago (SCL)', freq: 'Daily', transit: '4–6 days' },
      ],
      regionsSection: {
        label: 'Regional Guides',
        title: 'Everything You Need to Know',
        titleGold: 'About Each Route',
        subtitle: 'Practical, region-specific information — customs duties, required documentation, main hubs and expert advice.',
      },
      regions: [
        {
          imgAlt: 'Shanghai skyline cargo hub',
          label: 'China & East Asia',
          title: 'Importing from China — The Complete Guide',
          paragraphs: [
            'China is the number-one source of imports for Moldovan businesses. Shanghai (PVG/SHA), Guangzhou (CAN) and Shenzhen (SZX) are the main export hubs. OKI WAY arranges cargo collection from any Chinese province, with consolidation in Shanghai or Guangzhou for air shipments.',
            'Required documents for importing from China to Moldova: commercial invoice in English or Romanian with a detailed product description and HS code, packing list with weight and dimensions per carton, Certificate of Origin Form A (to qualify for GSP duty rates), CE declaration of conformity for electrical goods, and optionally an SGS or BV inspection certificate for L/C-backed imports.',
            'Import duties from China to Moldova: electronics 0–12% of CIF value, textiles 12–20%, chemicals 5–10%, machinery and equipment 0–5%. VAT at 20% and excise duties apply to certain categories (tobacco, alcohol, petroleum). OKI WAY calculates the full landed cost before shipment — zero surprises at customs.',
            'Fastest routing: Shanghai–Frankfurt–Chisinau, transit 48–52h. Alternative: Shanghai–Baku–Chisinau, 36–42h. Frequency: 3 flights per week from Shanghai, with charter options for volumes above 10 tonnes.',
          ],
        },
        {
          imgAlt: 'Frankfurt airport European cargo hub',
          label: 'Western Europe',
          title: 'Importing from Europe — Simple and Fast',
          reverse: true,
          paragraphs: [
            'Frankfurt (FRA) is Europe\'s largest cargo hub and the primary gateway for European imports into Moldova. Amsterdam (AMS), Paris (CDG) and Milan (MXP) round out coverage of the western half of the continent. Daily frequencies provide maximum flexibility.',
            'Moldova has a Deep and Comprehensive Free Trade Area (DCFTA) agreement with the EU, meaning goods of EU origin enter Moldova at zero or reduced customs duty. Key requirement: EUR.1 movement certificate or an invoice declaration from an authorised exporter.',
            'Certain European goods require additional permits when entering Moldova: ANSP authorisation for foodstuffs, AMDM clearance for pharmaceuticals, and permits for hazardous chemicals. OKI WAY is familiar with the specific requirements for each product category and prepares the full documentation package in advance.',
            'Transit Frankfurt–Chisinau: 12–18 hours. Milan/Paris/Amsterdam: 18–24 hours. For urgent shipments, OKI WAY also accesses passenger belly cargo capacity, available almost daily on all major European routes.',
          ],
        },
        {
          imgAlt: 'Dubai Airport cargo terminal',
          label: 'Gulf & Middle East',
          title: 'Dubai — The Global Hub at the Crossroads',
          paragraphs: [
            'Dubai International Airport (DXB) and Dubai World Central (DWC/Al Maktoum) rank among the largest cargo hubs in the world. Dubai\'s unique position — just 3–4 hours from most major destinations — makes it an ideal transshipment point for goods originating in Asia, Africa or the Americas.',
            'Importing from Dubai Free Zones (Jebel Ali, DAFZA, Dubai CommerCity) comes with streamlined export procedures and no UAE VAT. Many Moldovan importers use Dubai as a consolidation hub: goods from India, Pakistan, Bangladesh and China are combined in Dubai for a single flight to Moldova.',
            'Transit Dubai–Chisinau: 36–48h. Frequency: 4 flights per week. Required documents: invoice in English or Arabic, Arab certificate of origin (Dubai Chamber of Commerce), packing list, and a halal certificate for food products intended for Islamic markets.',
            'Istanbul (IST) is another major regional hub with direct connections to Moldova. Frequency: 5×/week, transit 12–18h — ideal for textiles, furniture and Turkish food products.',
          ],
        },
        {
          imgAlt: 'Mumbai India cargo logistics',
          label: 'South & Central Asia',
          title: 'India, Pakistan & Central Asia',
          reverse: true,
          paragraphs: [
            'Mumbai (BOM) and Delhi (DEL) are the primary gateways for imports from India. Key commodities include textiles, generic pharmaceuticals, construction materials, spices and chemicals. Transit Mumbai–Chisinau: 48–60h, with a stop in Frankfurt or Baku.',
            'Almaty (ALA) and Tashkent (TAS) are rapidly growing cargo hubs for Central Asia. Cotton, metals, petrochemical products and industrial equipment are regularly exported from the region. The Almaty–Baku–Chisinau route offers 24–30h transit with 2 flights per week.',
            'Importing from India requires close attention to quality certificates: BIS for electrical goods, FSSAI for food products, CDSCO for medical devices. Indian customs documents: Bill of Lading, Invoice + Packing List, Certificate of Origin (issued by FIEO).',
            'Kazakhstan and Uzbekistan have trade agreements with Moldova providing preferential duty rates for certain product categories. Contact the OKI WAY team for a duty calculation specific to your goods.',
          ],
        },
      ],
      incotermsSection: {
        label: 'Incoterms Guide',
        title: 'What Do EXW, FOB,',
        titleGold: 'CIF and DAP Mean?',
        subtitle: 'Incoterms 2020 define who pays for transport and who bears the risk of loss — seller or buyer. Choosing the wrong term can cost thousands of euros.',
        headers: ['Incoterm', 'Who pays for transport', 'Who bears the risk', 'Best suited for...'],
        rows: [
          ['EXW (Ex Works)', 'Importer — full cost', 'Importer from the factory gate', 'Full control over freight costs'],
          ['FCA (Free Carrier)', 'Importer from agreed location', 'Importer once handed to carrier', 'China import with your own forwarder'],
          ['FOB (Free on Board)', 'Importer from vessel/aircraft', 'Importer from on board', 'Classic sea freight (less common for air)'],
          ['CPT (Carriage Paid To)', 'Exporter to destination', 'Importer once handed to carrier', 'Reliable exporter managing the freight'],
          ['CIF (Cost, Insurance, Freight)', 'Exporter + insurance', 'Importer from on board', 'Sea import with insurance included'],
          ['DAP (Delivered at Place)', 'Exporter to destination', 'Exporter to destination', 'Passive importer — you only handle customs'],
          ['DDP (Delivered Duty Paid)', 'Exporter in full, including duties', 'Exporter in full', 'Simplest option for the importer'],
        ],
        tip: 'OKI WAY recommends: for China imports, negotiate EXW or FCA Shanghai terms — you gain full control of the supply chain and avoid mark-ups from Chinese freight forwarders. If your supplier insists on FOB or CIF, ask us to benchmark their rate against our direct quote. In most cases, businesses save 15–30% by managing freight through OKI WAY rather than accepting the supplier\'s included transport.',
      },
      customsSection: {
        label: 'Customs Guide',
        title: 'Import Customs Clearance —',
        titleGold: 'Step by Step',
        subtitle: 'Moldovan customs is transparent and predictable when documents are in order. OKI WAY manages the entire process, but we walk you through each step for complete transparency.',
        steps: [
          { icon: '1', title: 'Electronic pre-lodgement', desc: 'Twenty-four hours before landing, we submit the electronic customs declaration (E-customs) with full shipment details. The system automatically assigns a clearance channel: green (release without physical inspection), yellow (document check), red (physical examination).' },
          { icon: '2', title: 'Customs duty payment', desc: 'We calculate and settle import duties, import VAT (20% of CIF value) and any applicable excise duties. Payment is made via the Customs Service bank account or by card at the counter. The payment receipt is a mandatory condition for release of goods.' },
          { icon: '3', title: 'Physical examination (if applicable)', desc: 'A red-channel assignment means a customs officer opens packages and inspects the goods. An OKI WAY representative is present throughout with the full document set. Duration ranges from 2–8 hours depending on shipment volume.' },
          { icon: '4', title: 'Goods release', desc: 'The release decision is issued electronically in the Asycuda World system. Goods are handed over to the importer or final-mile carrier. Original customs documents (import declaration, payment receipts) are provided to the importer for archiving (legally required for 10 years).' },
          { icon: '5', title: 'Final delivery', desc: 'From the airport bonded warehouse, goods are delivered to your address by our logistics partners — same day or next day, depending on the time of clearance. Proof of delivery with signature and photographs.' },
          { icon: '6', title: 'Final report', desc: 'OKI WAY automatically sends you a complete shipment report: full timeline, original documents (AWB, customs declaration, invoices), itemised cost breakdown and delivery certificate. Everything is archived digitally and accessible whenever you need it.' },
        ],
      },
      faqTitle: 'Frequently Asked Questions — Routes & Customs',
      faqItems: [
        {
          q: 'What is the fastest route from China to Moldova?',
          a: 'The Shanghai–Frankfurt–Chisinau routing via Silk Way West offers the shortest transit: 48–52 hours from cargo pickup in Shanghai to delivery in Chisinau. Departures are on Tuesdays, Thursdays and Saturdays from Shanghai (CEST). The Baku hub alternative (also Silk Way West) provides 36–42h transit and operates daily. We recommend confirming your booking at least 48 hours before the flight to secure space.',
        },
        {
          q: 'Do you ship from Turkey (Istanbul) direct to Moldova?',
          a: 'Yes, Istanbul is one of the most active origins for Moldovan importers. Frequency: 5 flights per week, transit 12–18h. Turkish manufacturers in the textile, furniture and food sectors regularly ship to Moldova via OKI WAY. Rates on this lane are highly competitive due to strong volumes.',
        },
        {
          q: 'Can I import from the USA as a private individual?',
          a: 'Yes, imports from the USA are open to both companies (LLC, JSC) and private individuals. Individuals benefit from a customs duty-free allowance of EUR 150 per shipment. For values above this threshold, duties apply in accordance with the Moldovan Customs Tariff. OKI WAY handles customs clearance regardless of the importer\'s status. New York–Frankfurt–Chisinau: transit 72–96h, 2 flights per week.',
        },
        {
          q: 'How much does seasonality affect rates and capacity?',
          a: 'October to December is the peak cargo season (Black Friday, Christmas, New Year). During this period, per-kg rates increase by 20–40% above the annual average and space availability drops sharply. We recommend booking at least 3 weeks in advance during Q4. The quieter months (January–February, July–August) offer better rates with immediate availability.',
        },
        {
          q: 'Do customs duties vary depending on the country of origin?',
          a: 'Yes, Moldovan import duties differ by country of origin under the tariff preference system. EU-origin goods enter at zero or reduced rates under the DCFTA. Chinese goods are subject to standard MFN (Most Favoured Nation) rates. Turkish goods benefit from a bilateral preferential agreement. Our team calculates the exact duties in the initial quote — no surprises at clearance.',
        },
        {
          q: 'Can you collect cargo from free zones or bonded warehouses?',
          a: 'Yes, we have experience handling cargo from free zones in Dubai (Jebel Ali), Shanghai (Waigaoqiao FTZ), Hong Kong and Rotterdam. Goods in free zones often benefit from simplified export procedures, which speeds up departure. OKI WAY coordinates with the local customs agent for the necessary exit documents and Moldovan import paperwork.',
        },
        {
          q: 'Can I consolidate cargo from multiple countries into a single shipment to Moldova?',
          a: 'Absolutely — this is a common practice known as multi-origin consolidation. For example: we collect raw materials from China, packaging from Italy and accessories from Turkey, consolidate everything at a common hub (Frankfurt or Dubai) and dispatch a single combined shipment to Moldova. This simplifies documentation, reduces handling costs and speeds up clearance. Contact us to plan a multi-origin shipment.',
        },
        {
          q: 'What are the most common customs mistakes and how do you prevent them?',
          a: 'The most frequent issues are: (1) incorrect tariff classification — a wrong HS code leads to additional duties or a customs hold; (2) undervalued customs value — risk of reassessment and penalties; (3) missing documents — certificate of origin, special permits for regulated goods; (4) vague cargo description on the invoice — "various goods" or "products" is not accepted. OKI WAY reviews all documents 48 hours before arrival and proactively liaises with customs.',
        },
        {
          q: 'How long does customs clearance take at Chisinau International Airport?',
          a: 'Under normal conditions, clearance takes 2–4 hours from the aircraft landing (for shipments with complete documentation). A physical examination (if randomly assigned) adds 4–8 hours. Pharmaceuticals, foodstuffs or goods requiring special licences may need 24–48 hours for inspection by the relevant sector authorities (ANSP, ANSA, AMDM). OKI WAY files the declaration electronically before landing — saving valuable hours in the process.',
        },
        {
          q: 'Do you offer door-to-door delivery after customs clearance?',
          a: 'Yes, our door-to-door service includes final delivery to any specified address in Moldova. Trusted delivery partners cover Chisinau (same-day delivery after clearance) and the whole country (24–48h). For bulky or palletised shipments, we have access to fleets of vans and tail-lift trucks. The final delivery charge is either included in the initial quote or calculated separately.',
        },
      ],
      cta: {
        title: 'Plan Your Import on Your Route',
        subtitle: 'Tell us the origin country, cargo type and required delivery date. We calculate the full landed cost (freight + customs + delivery) and send you a complete quote within 2 hours.',
        btnText: 'Request a Route Quote',
      },
    },
  },

  // ══════════════════════════════════════════════════════
  //  RO VARIANT  (derived from md with country substitutions)
  // ══════════════════════════════════════════════════════
  ro: {},
}

// Build RO variant by substituting Moldova-specific references
function buildRO(src) {
  const json = JSON.stringify(src)
    .replace(/Moldova/g, 'România')
    .replace(/moldovenești/g, 'românești')
    .replace(/moldoveni/g, 'români')
    .replace(/moldovean/g, 'român')
    .replace(/moldovenesc/g, 'românesc')
    .replace(/Chișinău/g, 'București')
    .replace(/Chisinau/g, 'Bucharest')
    .replace(/Aeroportul Internațional Chișinău/g, 'Aeroportul Henri Coandă (OTP)')
    .replace(/Aeroportul Internațional Kişinău/g, 'Aeroportul Henri Coandă (OTP)')
    .replace(/ANSP/g, 'ANSVSA')
    .replace(/AMDM/g, 'ANMDM')
    .replace(/TVA 20%/g, 'TVA 19%')
    .replace(/20% din valoarea CIF/g, '19% din valoarea CIF')
    .replace(/НДС 20%/g, 'НДС 19%')
    .replace(/НДС при импорте \(20%/g, 'НДС при импорте (19%')
    .replace(/VAT at 20%/g, 'VAT at 19%')
    .replace(/import VAT \(20%/g, 'import VAT (19%')
    .replace(/Кишинёв/g, 'Бухарест')
    .replace(/Кишинёве/g, 'Бухаресте')
    .replace(/Кишинёва/g, 'Бухареста')
    .replace(/DCFTA \(Moldova–UE\)/g, 'piața unică europeană')
    .replace(/УВЗСТ \(Молдова–ЕС\)/g, 'единого европейского рынка')
    .replace(/DCFTA \(Moldova–EU\)/g, 'EU Single Market')
    .replace(/Republica Moldova/g, 'România')
    .replace(/Republic of Moldova/g, 'Romania')
    .replace(/Республика Молдова/g, 'Румыния')
    .replace(/OKI WAY este partenerul exclusiv al Silk Way West în Republica Moldova/g,
      'OKI WAY este partenerul exclusiv al Silk Way West în România')
  return JSON.parse(json)
}

DATA.ro.ro = buildRO(DATA.md.ro)
DATA.ro.en = buildRO(DATA.md.en)

export const getRuteContent = (lang, variant) => {
  const v = DATA[variant] || DATA.md
  return v[lang] || v.ro
}
