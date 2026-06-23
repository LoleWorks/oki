// All hardcoded strings for ServiciiPage, keyed by [variant][lang]
// variant: 'md' | 'ro'    lang: 'ro' | 'ru' | 'en'

const DATA = {
  md: {
    ro: {
      hero: {
        label: 'Servicii',
        title: 'SERVICII DE',
        titleGold: 'TRANSPORT AERIAN',
        subtitle: 'Transport aerian express, cargo standard, vamuire completă și soluții speciale pentru orice tip de marfă - din orice colț al lumii direct în Moldova.',
        seoTitle: 'Servicii Transport Aerian Moldova | Express · Cargo · Vamuire | OKI WAY',
      },
      trust: [
        { num: '350+', label: 'Zboruri / Lună' },
        { num: '60+', label: 'Destinații Globale' },
        { num: '10+', label: 'Ani Experiență' },
        { num: '2h', label: 'Timp Răspuns Ofertă' },
        { num: '24/7', label: 'Suport Dedicat' },
      ],
      servicesSection: {
        label: 'Ce Oferim',
        title: 'Servicii Complete de',
        titleGold: 'Logistică Aeriană',
        subtitle: 'De la un pachet de 1 kg la utilaje de 100 tone - OKI WAY are soluția potrivită pentru orice tip de marfă și orice destinație. Totul sub un singur contract, cu un singur manager dedicat.',
      },
      services: [
        {
          icon: '✈',
          title: 'Transport Aerian Express 24-48h',
          desc: 'Livrare urgentă din orice hub global direct în Moldova. Lucrăm cu cele mai rapide conexiuni din Frankfurt, Amsterdam, Dubai și Shanghai. Dedicat mărfurilor cu valoare mare sau termen critic - electronice, medicamente, piese auto de schimb și documentație comercială urgentă.',
          keywords: ['zbor direct', '24 ore', '48 ore', 'urgent', 'Chisinau'],
        },
        {
          icon: '📦',
          title: 'Cargo Standard - Consolidare & Groupage',
          desc: 'Soluție economică pentru volume mai mari sau termene flexibile. Consolidăm marfa mai multor clienți pe rute regulate cu frecvență zilnică. Reduci costul per kilogram semnificativ față de un charter integral, menținând trasabilitatea completă a coletelor tale.',
          keywords: ['consolidare', 'groupage', 'economic', 'volum mare'],
        },
        {
          icon: '🛃',
          title: 'Vamuire Completă la Export',
          desc: 'Gestionăm integral procesul vamal la export din Moldova: clasificare tarifară HS, declarații vamale de export, certificate de origine EUR.1, documentație fitosanitară și sanitar-veterinară. Parteneri autorizați vamal cu experiență în exportul produselor farmaceutice, alimentare și industriale.',
          keywords: ['vamuire export', 'declaratie vamala export', 'export Moldova', 'broker vamal'],
        },
        {
          icon: '❄',
          title: 'Cargo Perisabil & Temperatură Controlată',
          desc: 'Transport farmaceutice, produse alimentare premium, materiale biologice și orice marfă sensibilă la temperatură. Monitorizare continuă cu raportare în timp real, containere active și pasive. Conformitate GDP, IATA Air Cargo și lanțuri de frig certificate.',
          keywords: ['farmaceutice', 'temperatura controlata', 'GDP', 'cold chain'],
        },
        {
          icon: '🏗',
          title: 'Cargo Supradimensionat & Project Cargo',
          desc: 'Utilaje industriale, turbine, echipamente de construcții și orice colet care depășește dimensiunile standard. Folosim aeronave Boeing 747-8F cu nas basculant (nose-loading) ce permit încărcarea pieselor de până la 12 m lungime. Soluții de proiect personalizate cu inginerie de transport dedicată.',
          keywords: ['supradimensionat', 'nose-loader', 'utilaje', 'project cargo'],
        },
        {
          icon: '🛩',
          title: 'Curse Charter Marfă',
          desc: 'Servicii de curse charter pentru transport marfă avia – soluție rapidă și sigură pentru mărfuri care necesită livrare pe cale aeriană, în orice colț al lumii, cu rută și program stabilite exclusiv pentru tine. Viteză maximă, flexibilitate totală, siguranță prin monitorizare constantă și transparență în timp real. Ideal pentru transporturi urgente, mărfuri de valoare, produse perisabile sau livrări internaționale, indiferent de destinație.',
          keywords: ['charter aerian', 'zbor charter marfă', 'transport urgent', 'cargo dedicat'],
        },
      ],
      whyAirSection: {
        label: 'De ce Aerian?',
        title: 'Transport Aerian vs',
        titleGold: 'Maritim vs Terestru',
        subtitle: 'Alegerea modalității de transport potrivite poate face diferența între profit și pierdere. Iată cum se compară opțiunile pentru importatorii din Moldova.',
      },
      compareHeaders: ['Criteriu', 'Aerian', 'Maritim', 'Terestru (camion)'],
      compareRows: [
        ['Timp de tranzit (China > Moldova)', '2-5 zile', '30-45 zile', 'Nu e disponibil direct'],
        ['Cost per kg', 'Ridicat', 'Scăzut', 'Mediu'],
        ['Ideal pentru', 'Mărfuri valoroase sau urgente', 'Volume mari, mărfuri grele', 'Europa, distanță scurtă'],
        ['Risc de deteriorare', '✓ Scăzut', '◑ Mediu (umiditate, mișcare)', '◑ Mediu'],
        ['Tracking în timp real', '✓', '◑', '✓'],
        ['Vamuire Moldova', '✓ Simplificată', '◑ Complexă', '✓'],
        ['Asigurare cargo', '✓', '✓', '✓'],
        ['Mărfuri periculoase', '◑ Restricții IATA', '◑ Restricții IMO', '◑ Restricții ADR'],
      ],
      compareNote: 'Regula generală: Dacă valoarea mărfii depășește 50 USD/kg sau termenul de livrare este sub 10 zile, transportul aerian este alegerea economică corectă - chiar dacă prețul per kg pare mai mare decât cel maritim. Economiile din stocuri mai mici, riscuri reduse de ruptură și penalități de întârziere justifică în mod regulat diferența de tarif.',
      industriesSection: {
        label: 'Sectoare de Activitate',
        title: 'Expertiză în',
        titleGold: 'Industria Ta',
        subtitle: 'Nu suntem un broker generic. Avem experiență dovedită în fiecare sector pe care îl deservim - cu cunoștințe specifice de reglementare, ambalare și vamuire.',
      },
      industries: [
        {
          title: 'Electronice & Tehnologie',
          label: 'Industrie',
          paragraphs: [
            'Electronicele de consum, componentele semiconductoare și echipamentele IT sunt printre cele mai frecvent transportate categorii de marfă aeriană spre Moldova. Viteza de livrare este critică pentru a evita oprirea liniilor de producție sau lipsa stocurilor în retail.',
            'OKI WAY operează zboruri zilnic din Shanghai, Shenzhen și Guangzhou - centrele tech ale lumii - cu timp de tranzit garantat de 48-72 ore până la Chișinău. Ambalare anti-statică și manipulare specială inclusă.',
            'Expertiză în clasificare vamală pentru HS Capitolul 84-85, obținere certificate CE și conformitate cu normele RoHS. Declarații de import gestionate integral de echipa noastră specializată.',
          ],
        },
        {
          title: 'Farmaceutice & Produse Medicale',
          label: 'Industrie',
          paragraphs: [
            'Transportul produselor farmaceutice necesită cel mai înalt nivel de conformitate și control. OKI WAY este partener GDP (Good Distribution Practice) certificat, cu experiență în importul de medicamente, vaccinuri, dispozitive medicale și reactivi de laborator.',
            'Operăm cu containere active (2-8°C, -20°C) și pasive validate, cu data logger și rapoarte de temperatură incluse în fiecare expeditie. Documentație completă pentru Agenția Medicamentului din Moldova: certificat de origine, lot release și fișă de siguranță.',
            'Timp de răspuns la urgențe medicale: 4 ore pentru organizarea unui transport express. Am livrat cu succes medicamente oncologice, insuline și echipamente de imagistică pentru spitalele republicane și clinicile private din Moldova.',
          ],
        },
        {
          title: 'Auto & Piese de Schimb',
          label: 'Industrie',
          paragraphs: [
            'Piese de schimb originale, accesorii auto și subansambluri pentru industria de service auto din Moldova. Importatori de mărci premium (BMW, Mercedes, Toyota, Lexus) apelează la OKI WAY pentru urgențe sau comenzi regulate din Germania, Japonia și Coreea de Sud.',
            'Gestionăm clasificarea vamală corectă pentru toate categoriile de piese auto - motor, transmisie, sisteme electrice, caroserie. Evităm întârzierile vamale prin documentație completă pregătită înainte de aterizarea aeronavei.',
            'Program dedicat de import zilnic din Frankfurt și Tokyo pentru service-urile auto autorizate. Tarife preferențiale pentru volume recurente și contracte anuale.',
          ],
        },
        {
          title: 'Fashion & Textile Premium',
          label: 'Industrie',
          paragraphs: [
            'Colecțiile de sezon, probele de design și produsele fashion premium necesită livrare rapidă pentru a fi competitive pe piață. Importăm lunar branduri europene și asiatice pentru retailerii moldoveni și platformele de e-commerce.',
            'Transport din Milano, Paris, Istanbul și Hong Kong cu frecvență zilnică. Ambalare specială pentru prevenirea deteriorării - protecție umiditate, umerase dedicate și cutii rigide pentru articolele de lux.',
            'Experiență în clasificarea vamală textilă (HS Capitolele 50-63), inclusiv pentru articolele cu blană naturală, piele și materiale speciale. Certificate de origine EUR.1 pentru beneficierea de tarife preferențiale UE-Moldova.',
          ],
        },
        {
          title: 'Alimente Perisabile & Produse Gourmet',
          label: 'Industrie',
          paragraphs: [
            'Fructe exotice, pește proaspăt, trufe, carne de vită Wagyu și alte produse alimentare de înaltă calitate cu durată scurtă de valabilitate. Transportul aerian este singura modalitate viabilă pentru a menține prospețimea acestor produse pe distanțe intercontinentale.',
            'Rețea dedicată de zboruri frigorifice din Japonia, Thailanda, Africa de Sud și America de Sud. Certificare sanitar-veterinară gestionată de echipa noastră - avize ANSA, HACCP și certificate fitosanitare.',
            'Livrare garantată în 24h din Tokyo sau Dubai direct la depozitele frigorifice din Chișinău. Program special pentru restaurante Michelin, hoteluri de lux și supermarketuri premium din Moldova.',
          ],
        },
        {
          title: 'Echipamente Industriale & Utilaje',
          label: 'Industrie',
          paragraphs: [
            'Componente de utilaje, motoare industriale, sisteme hidraulice și piese de schimb pentru fabricile din Moldova. Când o linie de producție stă din cauza unei piese lipsă, transportul aerian este singura opțiune care minimizează pierderile.',
            'Boeing 747-8F cu nas basculant permite încărcarea pieselor de format lung (până la 12 m) ce nu pot fi transportate pe aeronave convenționale. Soluție completă: pickup de la producător, consolidare, zbor direct, vămuire și livrare la ușa fabricii.',
            'Am transportat cu succes utilaje pentru fabrica de vinuri Cricova, componente pentru uzina Floare-Carpet și echipamente medicale pentru Spitalul Republican. Referințe disponibile la cerere.',
          ],
        },
      ],
      certsSection: {
        label: 'Credențiale & Certificări',
        title: 'Standarde Internaționale',
        titleGold: 'de Top',
        subtitle: 'OKI WAY operează conform celor mai înalte standarde internaționale în logistică aeriană. Certificările noastre garantează calitatea, siguranța și conformitatea fiecărei expeditii.',
      },
      certText: [
        {
          title: 'Agent IATA Certificat',
          p1: 'Calitatea de agent IATA (International Air Transport Association) ne dă acces direct la tarifele de cargo ale principalelor companii aeriene și ne obligă să respectăm standardele globale de siguranță și documentație.',
          p2: 'Verificarea unui agent IATA poate fi făcută oricând pe site-ul oficial IATA CASS. OKI WAY este listată ca agent acreditat pentru transportul internațional de marfă aeriană.',
        },
        {
          title: 'Conformitate GDP pentru Farmaceutice',
          p1: 'Good Distribution Practice (GDP) este standardul european obligatoriu pentru transportul produselor farmaceutice. Procedurile noastre de calificare a echipamentelor, instruire a personalului și gestionare a devierilor de temperatură sunt aliniate cu Directiva EU 2013/C 343/01.',
          p2: 'Fiecare expeditie farmaceutică este însoțită de raport de temperatură complet, certificat de conformitate GDP și protocol de excursie de temperatură (dacă este cazul).',
        },
      ],
      packagingSection: {
        label: 'Ghid Practic',
        title: 'Ambalare Corectă =',
        titleGold: 'Transport Sigur',
        subtitle: 'Ambalarea incorectă este cauza numărul 1 a deteriorărilor în transportul aerian. Iată recomandările noastre pentru o expeditie fără probleme.',
      },
      packagingItems: [
        { icon: '📦', title: 'Cutii duble pentru electronice', desc: 'Ambalați produsele electronice în cutia originală, apoi într-o cutie externă mai mare cu minimum 5 cm de material de umplere pe fiecare parte. Bule de aer sau spumă EPE.' },
        { icon: '❄', title: 'Protecție termică pentru perisabile', desc: 'Produsele farmaceutice și alimentare trebuie ambalate în containere izotermice validate, cu gel pack-uri sau dry ice suficiente pentru durata totală a transportului plus 20% marjă.' },
        { icon: '⚖', title: 'Distribuție uniformă a greutății', desc: 'Greutatea trebuie distribuită uniform pe palet. Centrul de greutate jos. Coletele mai grele la bază, ușoare deasupra. Legați cu stretchfilm și chingi de siguranță.' },
        { icon: '🏷', title: 'Etichetare clară și completă', desc: 'Fiecare colet trebuie să aibă etichetă cu: expeditor, destinatar, adresă completă, greutate, dimensiuni, număr de referință și, dacă aplicabil, marcajul DGR sau "Fragile".' },
        { icon: '📄', title: 'Documente la exterior', desc: 'Puneți un set complet de documente (factură, packing list) în plic transparent lipit la exterior. Păstrați un set și în interior. Facilitează controlul vamal rapid.' },
        { icon: '🔒', title: 'Securizare suplimentară pentru valori', desc: 'Pentru bijuterii, ceasuri sau electronice de valoare mare, recomandăm ambalare în seif sau cutii metalice blocate, plus asigurare cargo all-risk declarată la valoarea reală.' },
      ],
      faqTitle: 'Întrebări Frecvente despre Transport Aerian',
      faqItems: [
        { q: 'Cât durează un transport aerian din China în Moldova?', a: 'Depinde de serviciul ales: Express 24-48h (zbor direct Shanghai-Frankfurt-Chișinău), Standard 3-5 zile (cu conexiuni) sau Economy 5-7 zile (consolidare groupage). Cel mai rapid slot pe ruta Shanghai-Chișinău operează de 3 ori pe săptămână. De la confirmarea comenzii la livrarea finală în Moldova, serviciul Express durează în medie 52 de ore.' },
        { q: 'Care este greutatea minimă și maximă per expeditie?', a: 'Nu există greutate minimă - transportăm și un pachet de 1 kg. Greutatea maximă per piesă individuală pe un Boeing 777F este de 103 tone. Pentru piese supradimensionate, Boeing 747-8F cu nas basculant acceptă sarcini de până la 140 tone și lungimi de până la 12 metri. Tariful se calculează în funcție de greutatea efectivă sau greutatea volumetrică (L×l×H/6000), oricare este mai mare.' },
        { q: 'Ce documente sunt necesare pentru importul în Moldova?', a: 'Documentele standard: factură comercială, packing list, bill of lading aerian (AWB), certificat de origine. În funcție de produs, pot fi necesare: certificat de conformitate, declarație de valoare, licență de import, certificat sanitar-veterinar sau fitosanitar, certificat GDP pentru farmaceutice. Echipa OKI WAY pregătește și verifică toate documentele înainte de aterizarea aeronavei pentru a evita orice întârziere vamală.' },
        { q: 'Cum se calculează prețul unui transport aerian?', a: 'Prețul final include: tariful de zbor (calculat per kg greutate taxabilă), taxe de handling la origine și destinație, fuel surcharge, security surcharge, vamuire, TVA și eventuale taxe vamale de import. Oferim transparență totală - prețul din ofertă este prețul final, fără costuri ascunse. Trimite-ne detaliile expediției (rută, greutate, dimensiuni, tip marfă) și primești oferta în 2 ore.' },
        { q: 'Puteți transporta mărfuri periculoase (DGR)?', a: 'Da, dar cu condiții stricte conform regulamentelor IATA DGR. Transportăm clase DG permise în cargo aerian: lichide inflamabile (clasa 3, ambalaj limitat), produse cosmetice cu aerosoli, baterii litiu (UN3480/UN3481), produse chimice non-restricționate. Nu transportăm explozivi, gaze comprimate, substanțe radioactive sau oxidanți fără autorizații speciale. Contactați-ne pentru evaluarea corectă a mărfii dumneavoastră.' },
        { q: 'Există asigurare pentru marfa transportată?', a: 'Da, oferim asigurare cargo all-risk care acoperă pierderea, deteriorarea sau furtul mărfii pe durata întregului transport door-to-door. Prima de asigurare este de aproximativ 0.3-0.8% din valoarea declarată, în funcție de tipul mărfii. Recomandăm întotdeauna asigurarea pentru mărfuri cu valoare mai mare de 500 EUR. Daunele sunt procesate rapid, fără birocrație excesivă.' },
        { q: 'Cum funcționează trackingul în timp real?', a: 'Fiecare expeditie primește un număr de urmărire (AWB) activ din momentul preluării. Prin dashboard-ul online OKI WAY veți vedea: confirmare pickup, verificare documente, check-in la avion, decolare, aterizare, intrare în vamă, liberare vamală și livrarea finală. Notificări automate prin email și WhatsApp la fiecare pas important.' },
        { q: 'Care este diferența dintre greutatea efectivă și greutatea volumetrică?', a: 'Greutatea taxabilă este cea mai mare dintre greutatea reală în kg și greutatea volumetrică. Formula: (Lungime × Lățime × Înălțime în cm) / 6000. Exemplu: un colet de 5 kg cu dimensiunile 60×50×40 cm are greutatea volumetrică de 20 kg - veți plăti pentru 20 kg. Recomandăm ambalaj cât mai compact pentru optimizarea costului.' },
        { q: 'Transportați mărfuri din orice țară sau doar din anumite rute?', a: 'Operăm pe peste 40 de rute globale. Cele mai active: China (Shanghai, Beijing, Guangzhou), Germania (Frankfurt), Olanda (Amsterdam), Emiratele Arabe Unite (Dubai), Turcia (Istanbul), SUA (New York, LA), India (Mumbai) și Israel (Tel Aviv). Pentru destinații mai puțin frecvente, găsim soluție prin hub-uri intermediare.' },
        { q: 'Cât de devreme trebuie să rezerv un zbor?', a: 'Pentru serviciul Express, organizăm ridicarea în aceeași zi și zborul a doua zi în 80% din cazuri, dacă confirmarea vine înainte de 14:00. Pentru cargo standard, rezervăm cu 3-5 zile înainte. Pentru mărfuri supradimensionate sau DGR, avem nevoie de 7-10 zile. În sezonul de vârf (oct-dec), recomandăm rezervarea cu 10-14 zile înainte.' },
        { q: 'Oferiți servicii de depozitare temporară în Moldova?', a: 'Da, avem acces la un depozit vamal autorizat lângă Aeroportul Internațional Chișinău unde marfa poate fi depozitată până la 30 de zile fără taxe vamale. Ideal pentru companiile care importă în avans. Depozitarea include supraveghere 24/7, stivuire profesională și gestionarea documentelor de ieșire din antrepozit vamal.' },
        { q: 'Care este procedura în cazul în care marfa este deteriorată în transport?', a: 'La recepție, verificați vizual starea ambalajului în prezența curierului. Orice daună vizibilă trebuie notată pe documentul de livrare. Contactați-ne în maxim 7 zile de la livrare cu fotografii și descrierea daunei. Dacă aveți asigurare cargo prin OKI WAY, deschidem dosarul de daună și vă ghidăm prin întregul proces. Responsabilitatea transportatorului conform Convenției de la Montreal este limitată la 19 DST/kg.' },
      ],
      cta: { title: 'Solicită Oferta ta în 2 Ore', subtitle: 'Trimite-ne detaliile expediției și primești un preț complet, transparent, fără costuri ascunse. Un manager dedicat preia dosarul tău imediat.', btn: 'Solicită Ofertă Gratuită' },
    },
    ru: {
      hero: {
        label: 'Услуги',
        title: 'АВИАЦИОННЫЕ',
        titleGold: 'ГРУЗОПЕРЕВОЗКИ',
        subtitle: 'Экспресс-доставка, сборный груз, таможенное оформление и специальные решения для любого типа груза - из любой точки мира прямо в Молдову.',
        seoTitle: 'Авиаперевозки Молдова | Экспресс · Карго · Таможня | OKI WAY',
      },
      trust: [
        { num: '350+', label: 'Рейсов в месяц' },
        { num: '60+', label: 'Направлений' },
        { num: '10+', label: 'Лет опыта' },
        { num: '2ч', label: 'Ответ на запрос' },
        { num: '24/7', label: 'Поддержка' },
      ],
      servicesSection: {
        label: 'Что мы предлагаем',
        title: 'Полный спектр',
        titleGold: 'логистических услуг',
        subtitle: 'От посылки в 1 кг до промышленного оборудования в 100 тонн - OKI WAY найдёт оптимальное решение для любого груза и любого направления. Один договор, один персональный менеджер.',
      },
      services: [
        {
          icon: '✈',
          title: 'Экспресс-доставка 24-48 часов',
          desc: 'Срочная доставка из любого мирового хаба прямо в Молдову. Работаем с самыми быстрыми маршрутами из Франкфурта, Амстердама, Дубая и Шанхая. Идеально для дорогостоящих грузов с жёстким дедлайном - электроника, медикаменты, автозапчасти и срочная коммерческая документация.',
          keywords: ['прямой рейс', '24 часа', '48 часов', 'срочно', 'Кишинёв'],
        },
        {
          icon: '📦',
          title: 'Стандартные перевозки - консолидация и сборный груз',
          desc: 'Экономичное решение для крупных объёмов или гибких сроков. Объединяем грузы нескольких клиентов на регулярных ежедневных маршрутах. Существенно снижаете стоимость за килограмм по сравнению с чартером, при этом сохраняя полную отслеживаемость каждого отправления.',
          keywords: ['консолидация', 'сборный груз', 'экономично', 'большой объём'],
        },
        {
          icon: '🛃',
          title: 'Таможенное оформление экспорта',
          desc: 'Берём на себя весь процесс таможенного оформления экспорта из Молдовы: тарифная классификация HS, экспортные таможенные декларации, сертификаты происхождения EUR.1, фитосанитарная и ветеринарная документация. Авторизованные таможенные партнёры с опытом в экспорте фармацевтической, пищевой и промышленной продукции.',
          keywords: ['таможня', 'экспортная декларация', 'экспорт Молдова', 'таможенный брокер'],
        },
        {
          icon: '❄',
          title: 'Скоропортящиеся грузы и контроль температуры',
          desc: 'Перевозка фармацевтических препаратов, премиальных продуктов питания, биоматериалов и любых термочувствительных грузов. Непрерывный мониторинг с отчётностью в реальном времени, активные и пассивные контейнеры. Соответствие GDP, IATA Air Cargo и сертифицированным холодовым цепям.',
          keywords: ['фармацевтика', 'контроль температуры', 'GDP', 'холодовая цепь'],
        },
        {
          icon: '🏗',
          title: 'Негабаритные и проектные грузы',
          desc: 'Промышленное оборудование, турбины, строительная техника и любые отправления, выходящие за стандартные габариты. Используем Boeing 747-8F с носовой загрузкой (nose-loading), что позволяет перевозить детали длиной до 12 метров. Индивидуальные проектные решения с выделенным транспортным инжинирингом.',
          keywords: ['негабарит', 'nose-loader', 'оборудование', 'проектный груз'],
        },
        {
          icon: '🛩',
          title: 'Чартерные рейсы для грузоперевозок',
          desc: 'Чартерные авиарейсы для грузоперевозок — быстрое и надёжное решение для грузов, требующих доставки по воздуху в любую точку мира, с маршрутом и расписанием, разработанными исключительно для вас. Максимальная скорость, полная гибкость, постоянный мониторинг и прозрачность в режиме реального времени. Идеально для срочных отправлений, ценных грузов, скоропортящихся товаров или международных поставок в любую точку назначения.',
          keywords: ['чартер', 'чартерный рейс', 'срочная доставка', 'выделенный груз'],
        },
      ],
      whyAirSection: {
        label: 'Почему авиа?',
        title: 'Авиа vs Море vs',
        titleGold: 'Автотранспорт',
        subtitle: 'Правильный выбор способа доставки может быть разницей между прибылью и убытком. Сравниваем варианты для импортёров в Молдову.',
      },
      compareHeaders: ['Критерий', 'Авиа', 'Морской', 'Автотранспорт'],
      compareRows: [
        ['Транзит (Китай > Молдова)', '2-5 дней', '30-45 дней', 'Нет прямого сообщения'],
        ['Стоимость за кг', 'Высокая', 'Низкая', 'Средняя'],
        ['Оптимально для', 'Ценные или срочные грузы', 'Большие объёмы', 'Европа, короткие расстояния'],
        ['Риск повреждения', '✓ Низкий', '◑ Средний (влажность, качка)', '◑ Средний'],
        ['Отслеживание', '✓', '◑', '✓'],
        ['Таможня Молдова', '✓ Упрощённая', '◑ Сложная', '✓'],
        ['Страхование груза', '✓', '✓', '✓'],
        ['Опасные грузы', '◑ Ограничения IATA', '◑ Ограничения IMO', '◑ Ограничения ADR'],
      ],
      compareNote: 'Общее правило: если стоимость груза превышает 50 USD/кг или срок доставки менее 10 дней, авиаперевозка - экономически верный выбор, даже если цена за кг выглядит выше морской. Экономия на замороженных запасах, рисках дефицита и штрафах за просрочку регулярно оправдывает разницу в тарифе.',
      industriesSection: {
        label: 'Отрасли',
        title: 'Экспертиза в',
        titleGold: 'вашей отрасли',
        subtitle: 'Мы не универсальный брокер. У нас есть подтверждённый опыт в каждом секторе, которому мы служим - с отраслевыми знаниями по регулированию, упаковке и таможне.',
      },
      industries: [
        {
          title: 'Электроника и технологии',
          label: 'Отрасль',
          paragraphs: [
            'Потребительская электроника, полупроводниковые компоненты и IT-оборудование - одни из наиболее часто транспортируемых авиагрузов в Молдову. Скорость доставки критична: остановка производственной линии или отсутствие товара на полке обходятся очень дорого.',
            'OKI WAY выполняет ежедневные рейсы из Шанхая, Шэньчжэня и Гуанчжоу - технологических центров мира - с гарантированным временем транзита 48-72 часа до Кишинёва. Антистатическая упаковка и специальное обращение включены.',
            'Экспертиза в таможенной классификации по HS главам 84-85, получение сертификатов CE и соответствие нормам RoHS. Импортные декларации под полным управлением нашей специализированной команды.',
          ],
        },
        {
          title: 'Фармацевтика и медицинские изделия',
          label: 'Отрасль',
          paragraphs: [
            'Перевозка фармацевтических препаратов требует высочайшего уровня соответствия стандартам и контроля. OKI WAY - сертифицированный партнёр GDP (Good Distribution Practice) с опытом импорта лекарств, вакцин, медицинских изделий и лабораторных реагентов.',
            'Работаем с валидированными активными контейнерами (2-8°C, -20°C) и пассивными термоупаковками, дата-логгерами и температурными отчётами, включёнными в каждую отправку. Полная документация для Агентства лекарств Молдовы: сертификат происхождения, lot release и листы безопасности.',
            'Время реакции на медицинские экстренные случаи: 4 часа на организацию экспресс-транспортировки. Успешно доставляли онкологические препараты, инсулин и оборудование для визуализации в республиканские больницы и частные клиники Молдовы.',
          ],
        },
        {
          title: 'Автомобили и запасные части',
          label: 'Отрасль',
          paragraphs: [
            'Оригинальные запасные части, автомобильные аксессуары и узлы для молдовской авторемонтной отрасли. К OKI WAY обращаются дилеры и сервисные центры премиальных марок (BMW, Mercedes, Toyota, Lexus) для экстренных поставок или регулярных заказов из Германии, Японии и Кореи.',
            'Обеспечиваем правильную таможенную классификацию для всех категорий автодеталей - двигатель, трансмиссия, электрика, кузовные элементы. Избегаем таможенных задержек благодаря полному комплекту документов, подготовленных до приземления самолёта.',
            'Специализированная ежедневная программа импорта из Франкфурта и Токио для авторизованных сервисных центров. Льготные тарифы для регулярных объёмов и годовых контрактов.',
          ],
        },
        {
          title: 'Мода и текстиль премиум-класса',
          label: 'Отрасль',
          paragraphs: [
            'Сезонные коллекции, образцы для дизайна и предметы роскоши требуют быстрой доставки, чтобы оставаться конкурентоспособными на рынке. Ежемесячно импортируем европейские и азиатские бренды для молдовских ритейлеров и e-commerce платформ.',
            'Перевозки из Милана, Парижа, Стамбула и Гонконга с ежедневной частотой. Специальная упаковка для предотвращения повреждений: защита от влаги, выделенные вешалки и жёсткие коробки для предметов роскоши.',
            'Опыт в таможенной классификации текстиля (HS главы 50-63), включая изделия из натурального меха, кожи и специальных материалов. Сертификаты происхождения EUR.1 для получения льготных тарифов ЕС-Молдова.',
          ],
        },
        {
          title: 'Скоропортящиеся продукты и гурмэ',
          label: 'Отрасль',
          paragraphs: [
            'Экзотические фрукты, свежая рыба, трюфели, говядина Wagyu и другие деликатесы с коротким сроком годности. Авиаперевозка - единственный жизнеспособный способ сохранить свежесть этих продуктов на межконтинентальных расстояниях.',
            'Выделенная сеть рефрижераторных рейсов из Японии, Таиланда, Южной Африки и Южной Америки. Санитарно-ветеринарная сертификация в нашем ведении - разрешения ANSA, HACCP и фитосанитарные сертификаты.',
            'Гарантированная доставка за 24 часа из Токио или Дубая прямо на холодильные склады в Кишинёве. Специальная программа для ресторанов Michelin, люксовых отелей и премиальных супермаркетов Молдовы.',
          ],
        },
        {
          title: 'Промышленное оборудование и машины',
          label: 'Отрасль',
          paragraphs: [
            'Комплектующие для станков, промышленные двигатели, гидравлические системы и запасные части для молдовских заводов. Когда производственная линия простаивает из-за одной детали, авиаперевозка - единственный вариант, который минимизирует потери.',
            'Boeing 747-8F с носовой загрузкой позволяет транспортировать длинногабаритные детали (до 12 м), которые не помещаются в обычные самолёты. Комплексное решение: забор у производителя, консолидация, прямой рейс, таможенное оформление и доставка к воротам завода.',
            'Успешно перевозили оборудование для винзавода Cricova, компоненты для фабрики Floare-Carpet и медицинское оборудование для Республиканской больницы. Референции предоставляем по запросу.',
          ],
        },
      ],
      certsSection: {
        label: 'Сертификаты и аккредитации',
        title: 'Международные стандарты',
        titleGold: 'высшего уровня',
        subtitle: 'OKI WAY работает в соответствии с ведущими международными стандартами авиационной логистики. Наши сертификаты гарантируют качество, безопасность и соответствие требованиям каждой отправки.',
      },
      certText: [
        {
          title: 'Сертифицированный агент IATA',
          p1: 'Статус агента IATA (International Air Transport Association) открывает нам прямой доступ к грузовым тарифам ведущих авиакомпаний и обязывает соблюдать глобальные стандарты безопасности и документооборота.',
          p2: 'Проверить статус агента IATA можно в любое время на официальном сайте IATA CASS. OKI WAY включена в список аккредитованных агентов международных авиагрузоперевозок.',
        },
        {
          title: 'Соответствие GDP для фармацевтики',
          p1: 'Good Distribution Practice (GDP) - обязательный европейский стандарт для транспортировки фармацевтических препаратов. Наши процедуры квалификации оборудования, обучения персонала и управления температурными отклонениями соответствуют Директиве ЕС 2013/C 343/01.',
          p2: 'Каждая фармацевтическая отправка сопровождается полным температурным отчётом, сертификатом соответствия GDP и протоколом температурного отклонения (при необходимости).',
        },
      ],
      packagingSection: {
        label: 'Практическое руководство',
        title: 'Правильная упаковка =',
        titleGold: 'безопасная доставка',
        subtitle: 'Неправильная упаковка - главная причина повреждений при авиаперевозке. Наши рекомендации для безупречной отправки.',
      },
      packagingItems: [
        { icon: '📦', title: 'Двойная упаковка для электроники', desc: 'Упакуйте электронику в оригинальную коробку, затем в большую внешнюю коробку с минимум 5 см заполнителя со всех сторон. Воздушно-пузырчатая плёнка или пенополиэтилен.' },
        { icon: '❄', title: 'Термозащита для скоропортящихся грузов', desc: 'Фармацевтические и пищевые продукты упаковывайте в валидированные изотермические контейнеры с достаточным количеством гелевых пакетов или сухого льда на весь срок транспортировки плюс 20% запас.' },
        { icon: '⚖', title: 'Равномерное распределение веса', desc: 'Вес должен быть равномерно распределён на поддоне. Центр тяжести - ниже. Тяжёлые коробки снизу, лёгкие сверху. Обмотайте стрейч-плёнкой и закрепите транспортными ремнями.' },
        { icon: '🏷', title: 'Чёткая и полная маркировка', desc: 'На каждом грузовом месте должна быть этикетка с: отправителем, получателем, полным адресом, весом, размерами, номером ссылки и, если применимо, маркировкой DGR или "Хрупкое".' },
        { icon: '📄', title: 'Документы снаружи', desc: 'Вложите полный комплект документов (счёт-фактура, упаковочный лист) в прозрачный конверт, прикреплённый снаружи. Продублируйте комплект внутри. Ускоряет таможенный контроль.' },
        { icon: '🔒', title: 'Дополнительная защита ценностей', desc: 'Для ювелирных украшений, часов или дорогой электроники рекомендуем упаковку в сейф или заблокированные металлические ящики, а также страхование груза all-risk по заявленной стоимости.' },
      ],
      faqTitle: 'Часто задаваемые вопросы об авиаперевозках',
      faqItems: [
        { q: 'Сколько длится авиаперевозка из Китая в Молдову?', a: 'Зависит от выбранного сервиса: Экспресс 24-48 часов (прямой рейс Шанхай-Франкфурт-Кишинёв), Стандарт 3-5 дней (с пересадками) или Эконом 5-7 дней (консолидированный груз). Самый быстрый слот на маршруте Шанхай-Кишинёв отправляется трижды в неделю. От подтверждения заказа до финальной доставки в Молдову экспресс-сервис занимает в среднем 52 часа.' },
        { q: 'Каковы минимальный и максимальный вес отправки?', a: 'Минимального веса нет - перевозим и посылку в 1 кг. Максимальный вес единичного места на Boeing 777F составляет 103 тонны. Для негабаритных грузов Boeing 747-8F с носовой загрузкой принимает до 140 тонн и длины до 12 метров. Тариф рассчитывается по фактическому или объёмному весу (Д×Ш×В/6000) - по большему из двух.' },
        { q: 'Какие документы нужны для импорта в Молдову?', a: 'Стандартный пакет: коммерческий инвойс, упаковочный лист, авиагрузовая накладная (AWB), сертификат происхождения. В зависимости от товара могут потребоваться: сертификат соответствия, декларация о стоимости, лицензия на импорт, ветеринарный или фитосанитарный сертификат, сертификат GDP для фармацевтики. Команда OKI WAY готовит и проверяет все документы до приземления самолёта - никаких таможенных задержек.' },
        { q: 'Как формируется стоимость авиаперевозки?', a: 'В конечную стоимость входят: авиафрахт (per кг таксируемого веса), обработка на отправке и в пункте назначения, топливная надбавка, надбавка за безопасность, таможенное оформление, НДС и возможные импортные пошлины. Полная прозрачность - цена в коммерческом предложении и есть итоговая цена, без скрытых платежей. Пришлите детали (маршрут, вес, размеры, тип груза) - получите предложение в течение 2 часов.' },
        { q: 'Перевозите ли вы опасные грузы (DGR)?', a: 'Да, но с соблюдением строгих условий в соответствии с правилами IATA DGR. Перевозим допустимые классы: легковоспламеняющиеся жидкости (класс 3, ограниченное количество), аэрозоли, литиевые батареи (UN3480/UN3481), нерегулируемые химикаты. Взрывчатые вещества, сжатые газы, радиоактивные материалы и окислители без специальных разрешений не перевозим. Обратитесь к нам для правильной оценки вашего груза.' },
        { q: 'Есть ли страхование перевозимого груза?', a: 'Да, предлагаем страхование груза all-risk, покрывающее утерю, повреждение или кражу в течение всего транспортного пути door-to-door. Страховая премия составляет около 0,3-0,8% от заявленной стоимости груза в зависимости от его типа. Всегда рекомендуем страхование для грузов стоимостью свыше 500 EUR. Убытки урегулируются оперативно, без лишней бюрократии.' },
        { q: 'Как работает отслеживание в реальном времени?', a: 'Каждая отправка получает номер отслеживания (AWB), активный с момента забора груза. В онлайн-дашборде OKI WAY вы видите: подтверждение забора, проверку документов, регистрацию на рейс, взлёт, приземление, таможенное оформление и финальную доставку. Автоматические уведомления по электронной почте и WhatsApp на каждом ключевом этапе.' },
        { q: 'В чём разница между фактическим и объёмным весом?', a: 'Тарифицируемый вес - наибольшее из двух значений: фактический вес в кг и объёмный вес. Формула: (Длина × Ширина × Высота в см) / 6000. Пример: коробка весом 5 кг размером 60×50×40 см имеет объёмный вес 20 кг - тарифицируется 20 кг. Рекомендуем как можно компактнее упаковывать груз для снижения затрат.' },
        { q: 'Перевозите ли вы грузы из любой страны или только по отдельным маршрутам?', a: 'Работаем по более чем 40 глобальным маршрутам. Наиболее востребованные: Китай (Шанхай, Пекин, Гуанчжоу), Германия (Франкфурт), Нидерланды (Амстердам), ОАЭ (Дубай), Турция (Стамбул), США (Нью-Йорк, Лос-Анджелес), Индия (Мумбаи) и Израиль (Тель-Авив). По менее частым направлениям находим решение через промежуточные хабы.' },
        { q: 'За сколько нужно бронировать рейс?', a: 'Для экспресс-сервиса в 80% случаев организуем забор в день обращения и рейс на следующий день - при подтверждении до 14:00. Для стандартного карго - бронируем за 3-5 дней. Для негабаритных или DGR-грузов нужно 7-10 дней на подготовку документов и обеспечение места. В высокий сезон (октябрь-декабрь) рекомендуем бронировать за 10-14 дней.' },
        { q: 'Есть ли у вас услуга временного хранения в Молдове?', a: 'Да, у нас есть доступ к авторизованному таможенному складу рядом с Кишинёвским международным аэропортом, где груз может храниться до 30 дней без уплаты таможенных пошлин. Идеально для компаний, закупающих товар заранее. Хранение включает круглосуточную охрану, профессиональное штабелирование и управление документами для выпуска с таможенного склада.' },
        { q: 'Что делать, если груз повреждён при транспортировке?', a: 'При получении визуально осмотрите упаковку в присутствии курьера. Любые видимые повреждения должны быть отмечены в документе о доставке. Свяжитесь с нами в течение 7 дней после доставки с фотографиями и описанием ущерба. Если у вас оформлено грузовое страхование через OKI WAY, мы открываем дело и сопровождаем вас через весь процесс урегулирования. Ответственность авиаперевозчика по Монреальской конвенции ограничена 19 SDR/кг.' },
      ],
      cta: { title: 'Получите предложение за 2 часа', subtitle: 'Отправьте нам детали вашей отправки - получите полную, прозрачную цену без скрытых платежей. Персональный менеджер возьмёт ваш запрос в работу немедленно.', btn: 'Запросить бесплатное предложение' },
    },
    en: {
      hero: {
        label: 'Services',
        title: 'AIR FREIGHT',
        titleGold: 'SERVICES',
        subtitle: 'Express air freight, standard cargo, full customs clearance and special solutions for any type of goods - from anywhere in the world directly to Moldova.',
        seoTitle: 'Air Freight Services Moldova | Express · Cargo · Customs | OKI WAY',
      },
      trust: [
        { num: '350+', label: 'Flights / Month' },
        { num: '60+', label: 'Global Destinations' },
        { num: '10+', label: 'Years Experience' },
        { num: '2h', label: 'Quote Response Time' },
        { num: '24/7', label: 'Dedicated Support' },
      ],
      servicesSection: {
        label: 'What We Offer',
        title: 'Complete',
        titleGold: 'Air Logistics Services',
        subtitle: 'From a 1 kg parcel to 100-tonne industrial machinery - OKI WAY has the right solution for any cargo and any destination. One contract, one dedicated account manager.',
      },
      services: [
        {
          icon: '✈',
          title: 'Express Air Freight 24-48h',
          desc: 'Urgent delivery from any global hub direct to Moldova. We work with the fastest connections from Frankfurt, Amsterdam, Dubai and Shanghai. Built for high-value or time-critical shipments - electronics, pharmaceuticals, automotive spare parts and urgent commercial documentation.',
          keywords: ['direct flight', '24 hours', '48 hours', 'urgent', 'Chisinau'],
        },
        {
          icon: '📦',
          title: 'Standard Cargo - Consolidation & Groupage',
          desc: 'Cost-effective solution for larger volumes or flexible timelines. We consolidate shipments from multiple clients on daily scheduled routes. Significantly lower cost per kilogram compared to a full charter, with full traceability of every parcel.',
          keywords: ['consolidation', 'groupage', 'cost-effective', 'high volume'],
        },
        {
          icon: '🛃',
          title: 'Full Export Customs Clearance',
          desc: 'We handle the entire export customs process from Moldova: HS tariff classification, export customs declarations, EUR.1 certificates of origin, phytosanitary and veterinary documentation. Licensed customs partners with expertise in exporting pharmaceutical, food and industrial products.',
          keywords: ['customs clearance', 'export declaration', 'Moldova export', 'customs broker'],
        },
        {
          icon: '❄',
          title: 'Perishable & Temperature-Controlled Cargo',
          desc: 'Transport of pharmaceuticals, premium food products, biological materials and any temperature-sensitive goods. Continuous monitoring with real-time reporting, active and passive containers. Full GDP, IATA Air Cargo and certified cold-chain compliance.',
          keywords: ['pharmaceuticals', 'temperature controlled', 'GDP', 'cold chain'],
        },
        {
          icon: '🏗',
          title: 'Oversized & Project Cargo',
          desc: 'Industrial machinery, turbines, construction equipment and any shipment exceeding standard dimensions. We use Boeing 747-8F freighters with nose-loading capability, allowing pieces up to 12 m in length. Tailored project solutions with dedicated transport engineering.',
          keywords: ['oversized', 'nose-loader', 'machinery', 'project cargo'],
        },
        {
          icon: '🛩',
          title: 'Charter Cargo Flights',
          desc: 'Charter flight services for air freight – a fast and secure solution for goods requiring air delivery anywhere in the world, with a route and schedule set exclusively for you. Maximum speed, total flexibility, safety through constant monitoring and real-time transparency. Ideal for urgent shipments, high-value goods, perishables or international deliveries, regardless of destination.',
          keywords: ['air charter', 'charter flight', 'urgent cargo', 'dedicated freight'],
        },
      ],
      whyAirSection: {
        label: 'Why Air Freight?',
        title: 'Air vs Sea',
        titleGold: 'vs Road',
        subtitle: 'Choosing the right mode of transport can be the difference between profit and loss. Here is how the options compare for importers into Moldova.',
      },
      compareHeaders: ['Criterion', 'Air', 'Sea', 'Road (truck)'],
      compareRows: [
        ['Transit time (China > Moldova)', '2-5 days', '30-45 days', 'No direct service'],
        ['Cost per kg', 'High', 'Low', 'Medium'],
        ['Best for', 'Valuable or urgent goods', 'Large volumes, heavy goods', 'Europe, short distances'],
        ['Damage risk', '✓ Low', '◑ Medium (humidity, motion)', '◑ Medium'],
        ['Real-time tracking', '✓', '◑', '✓'],
        ['Moldova customs', '✓ Streamlined', '◑ Complex', '✓'],
        ['Cargo insurance', '✓', '✓', '✓'],
        ['Dangerous goods', '◑ IATA restrictions', '◑ IMO restrictions', '◑ ADR restrictions'],
      ],
      compareNote: 'General rule: if the value of goods exceeds $50/kg or the delivery window is under 10 days, air freight is the economically sound choice - even if the per-kg price looks higher than sea. Savings from lower inventory levels, reduced stockout risk and avoided delay penalties regularly justify the rate difference.',
      industriesSection: {
        label: 'Industry Expertise',
        title: 'Specialists in',
        titleGold: 'Your Industry',
        subtitle: 'We are not a generic broker. We have proven expertise in every sector we serve - with specific knowledge of regulations, packaging requirements and customs procedures.',
      },
      industries: [
        {
          title: 'Electronics & Technology',
          label: 'Industry',
          paragraphs: [
            'Consumer electronics, semiconductor components and IT equipment are among the most frequently air-freighted categories to Moldova. Speed of delivery is critical to prevent production line stoppages or retail stockouts.',
            'OKI WAY operates daily flights from Shanghai, Shenzhen and Guangzhou - the world\'s technology hubs - with a guaranteed transit time of 48-72 hours to Chisinau. Antistatic packaging and specialist handling are included.',
            'Expertise in customs classification for HS Chapters 84-85, obtaining CE certificates and ensuring RoHS compliance. All import declarations are managed in full by our specialist team.',
          ],
        },
        {
          title: 'Pharmaceuticals & Medical Products',
          label: 'Industry',
          paragraphs: [
            'Pharmaceutical transport demands the highest levels of compliance and control. OKI WAY is a certified GDP (Good Distribution Practice) partner with experience importing medicines, vaccines, medical devices and laboratory reagents.',
            'We operate with validated active containers (2-8°C, -20°C) and passive packaging, with data loggers and temperature reports included in every shipment. Full documentation for the Moldovan Medicines Agency: certificate of origin, lot release and safety data sheets.',
            'Medical emergency response time: 4 hours to arrange an express shipment. We have successfully delivered oncology medicines, insulin and imaging equipment to public hospitals and private clinics across Moldova.',
          ],
        },
        {
          title: 'Automotive & Spare Parts',
          label: 'Industry',
          paragraphs: [
            'Original spare parts, accessories and subassemblies for Moldova\'s automotive service sector. Importers of premium brands (BMW, Mercedes, Toyota, Lexus) turn to OKI WAY for urgent orders or regular shipments from Germany, Japan and South Korea.',
            'We handle correct customs classification for all automotive part categories - engine, transmission, electrical systems, bodywork. Customs delays are avoided through a complete documentation package prepared before the aircraft lands.',
            'Dedicated daily import programme from Frankfurt and Tokyo for authorised service centres. Preferential rates for recurring volumes and annual contracts.',
          ],
        },
        {
          title: 'Fashion & Premium Textiles',
          label: 'Industry',
          paragraphs: [
            'Seasonal collections, design samples and premium fashion items require fast delivery to stay competitive. We import European and Asian brands monthly for Moldovan retailers and e-commerce platforms.',
            'Shipments from Milan, Paris, Istanbul and Hong Kong with daily frequency. Specialist packaging to prevent damage - moisture protection, dedicated garment hangers and rigid boxes for luxury items.',
            'Expertise in textile customs classification (HS Chapters 50-63), including items with natural fur, leather and special materials. EUR.1 certificates of origin for EU-Moldova preferential tariff rates.',
          ],
        },
        {
          title: 'Perishable Foods & Gourmet Products',
          label: 'Industry',
          paragraphs: [
            'Exotic fruits, fresh fish, truffles, Wagyu beef and other high-quality foods with short shelf lives. Air freight is the only viable mode for maintaining the freshness of these products over intercontinental distances.',
            'Dedicated cold-chain flight network from Japan, Thailand, South Africa and South America. Veterinary and phytosanitary certification handled by our team - ANSA approvals, HACCP and plant health certificates.',
            'Guaranteed 24-hour delivery from Tokyo or Dubai direct to refrigerated warehouses in Chisinau. Special programme for Michelin-starred restaurants, luxury hotels and premium supermarkets in Moldova.',
          ],
        },
        {
          title: 'Industrial Equipment & Machinery',
          label: 'Industry',
          paragraphs: [
            'Machine components, industrial motors, hydraulic systems and spare parts for factories in Moldova. When a production line goes down for want of a single part, air freight is the only option that minimises losses.',
            'The Boeing 747-8F with nose-loading capability handles long-format pieces (up to 12 m) that cannot be loaded onto conventional aircraft. Complete solution: pickup from manufacturer, consolidation, direct flight, customs clearance and delivery to the factory door.',
            'We have successfully transported equipment for the Cricova winery, components for the Floare-Carpet factory and medical devices for the Republican Hospital. References available on request.',
          ],
        },
      ],
      certsSection: {
        label: 'Credentials & Certifications',
        title: 'International Standards',
        titleGold: 'at the Highest Level',
        subtitle: 'OKI WAY operates to the highest international standards in air logistics. Our certifications guarantee the quality, safety and compliance of every shipment.',
      },
      certText: [
        {
          title: 'IATA Certified Agent',
          p1: 'IATA (International Air Transport Association) agent status gives us direct access to cargo rates from the world\'s leading airlines and requires us to uphold global safety and documentation standards.',
          p2: 'IATA agent status can be verified at any time on the official IATA CASS website. OKI WAY is listed as an accredited agent for international air cargo.',
        },
        {
          title: 'GDP Compliance for Pharmaceuticals',
          p1: 'Good Distribution Practice (GDP) is the mandatory European standard for pharmaceutical transport. Our equipment qualification procedures, staff training and temperature deviation management are aligned with EU Directive 2013/C 343/01.',
          p2: 'Every pharmaceutical shipment is accompanied by a complete temperature report, GDP compliance certificate and temperature excursion protocol (where applicable).',
        },
      ],
      packagingSection: {
        label: 'Practical Guide',
        title: 'Pack It Right,',
        titleGold: 'Ship It Safe',
        subtitle: 'Improper packaging is the number one cause of damage in air freight. Here are our recommendations for a trouble-free shipment.',
      },
      packagingItems: [
        { icon: '📦', title: 'Double-box electronics', desc: 'Pack electronic products in their original box, then inside a larger outer box with at least 5 cm of cushioning material on every side. Bubble wrap or EPE foam.' },
        { icon: '❄', title: 'Thermal protection for perishables', desc: 'Pharmaceutical and food products must be packed in validated isothermal containers with sufficient gel packs or dry ice for the full transport duration plus a 20% safety margin.' },
        { icon: '⚖', title: 'Even weight distribution', desc: 'Weight must be evenly distributed on the pallet. Keep the centre of gravity low. Heavy items at the bottom, lighter ones on top. Wrap with stretch film and secure with cargo straps.' },
        { icon: '🏷', title: 'Clear and complete labelling', desc: 'Every package must show: shipper, consignee, full address, weight, dimensions, reference number and, where applicable, DGR markings or "Fragile".' },
        { icon: '📄', title: 'Documents on the outside', desc: 'Place a full document set (invoice, packing list) in a transparent envelope attached to the outside. Keep a duplicate set inside. Speeds up customs inspection.' },
        { icon: '🔒', title: 'Extra security for valuables', desc: 'For jewellery, watches or high-value electronics, we recommend packing in a locked safe or metal box, plus all-risk cargo insurance declared at the real value.' },
      ],
      faqTitle: 'Frequently Asked Questions about Air Freight',
      faqItems: [
        { q: 'How long does air freight from China to Moldova take?', a: 'It depends on the service: Express 24-48h (direct flight Shanghai-Frankfurt-Chisinau), Standard 3-5 days (with connections) or Economy 5-7 days (groupage consolidation). The fastest slot on the Shanghai-Chisinau route departs three times per week. From order confirmation to final delivery in Moldova, the Express service takes an average of 52 hours.' },
        { q: 'What is the minimum and maximum weight per shipment?', a: 'There is no minimum weight - we ship parcels of just 1 kg. The maximum weight for a single piece on a Boeing 777F is 103 tonnes. For oversized freight, the Boeing 747-8F with nose-loading accepts loads up to 140 tonnes and lengths up to 12 metres. The rate is calculated on the higher of actual weight or volumetric weight (L×W×H/6000).' },
        { q: 'What documents are needed to import into Moldova?', a: 'Standard documents: commercial invoice, packing list, air waybill (AWB), certificate of origin. Depending on the product: certificate of conformity, value declaration, import licence, veterinary or phytosanitary certificate, GDP certificate for pharmaceuticals. The OKI WAY team prepares and checks all documents before the aircraft lands to prevent any customs delays.' },
        { q: 'How is air freight pricing calculated?', a: 'The final price includes: airfreight (per kg chargeable weight), origin and destination handling, fuel surcharge, security surcharge, customs clearance, VAT and applicable import duties. Full transparency - the price in our quote is the price you pay, with no hidden charges. Send us your shipment details (route, weight, dimensions, cargo type) and receive a quote within 2 hours.' },
        { q: 'Can you transport dangerous goods (DGR)?', a: 'Yes, subject to strict conditions under IATA DGR regulations. We carry permitted DG classes: flammable liquids (class 3, limited quantities), cosmetic aerosols, lithium batteries (UN3480/UN3481) and non-restricted chemicals. We do not carry explosives, compressed gases, radioactive materials or oxidisers without special permits. Contact us for a proper assessment of your cargo.' },
        { q: 'Is cargo insurance available?', a: 'Yes, we offer all-risk cargo insurance covering loss, damage or theft for the entire door-to-door journey. The premium is approximately 0.3-0.8% of the declared value, depending on cargo type. We always recommend insurance for goods worth more than EUR 500. Claims are processed quickly without excessive paperwork.' },
        { q: 'How does real-time tracking work?', a: 'Every shipment receives a tracking number (AWB) that is active from the moment of collection. Through the OKI WAY online dashboard you will see: pickup confirmation, document check, aircraft check-in, departure, arrival, customs entry, customs release and final delivery. Automatic email and WhatsApp notifications at every key stage.' },
        { q: 'What is the difference between actual and volumetric weight?', a: 'Chargeable weight is the higher of actual weight in kg and volumetric weight. Formula: (Length × Width × Height in cm) / 6000. Example: a 5 kg box measuring 60×50×40 cm has a volumetric weight of 20 kg - you pay for 20 kg. We recommend keeping packaging as compact as possible to reduce costs.' },
        { q: 'Do you ship from any country or only specific routes?', a: 'We operate on over 40 global routes. The most active origins: China (Shanghai, Beijing, Guangzhou), Germany (Frankfurt), Netherlands (Amsterdam), UAE (Dubai), Turkey (Istanbul), USA (New York, LA), India (Mumbai) and Israel (Tel Aviv). For less frequent destinations we find a solution via connecting hubs.' },
        { q: 'How far in advance do I need to book a flight?', a: 'For Express service we can arrange same-day collection and next-day flight in 80% of cases if confirmation comes before 14:00. For standard cargo, we book 3-5 days ahead. For oversized or DGR cargo, we need 7-10 days for documentation. During peak season (Oct-Dec), we recommend booking 10-14 days in advance.' },
        { q: 'Do you offer temporary storage in Moldova?', a: 'Yes, we have access to a licensed bonded warehouse near Chisinau International Airport where goods can be stored for up to 30 days without customs duties. Ideal for companies importing ahead of schedule. Storage includes 24/7 security, professional racking and management of bonded warehouse release documentation.' },
        { q: 'What is the procedure if cargo is damaged in transit?', a: 'On receipt, visually inspect the packaging in the presence of the courier. Note any visible damage on the delivery document. Contact us within 7 days of delivery with photographs and a description of the damage. If you have cargo insurance through OKI WAY, we open the claim file and guide you through the entire process. Carrier liability under the Montreal Convention is limited to 19 SDR/kg.' },
      ],
      cta: { title: 'Get Your Quote in 2 Hours', subtitle: 'Send us your shipment details and receive a complete, transparent price with no hidden costs. A dedicated manager picks up your file immediately.', btn: 'Request a Free Quote' },
    },
  },
}

// RO site uses same RO content with Romania references, no Russian
DATA.ro = {
  ro: {
    ...DATA.md.ro,
    hero: { ...DATA.md.ro.hero, subtitle: 'Transport aerian express, cargo standard, vamuire completă și soluții speciale pentru orice tip de marfă - din orice colț al lumii direct în România.', seoTitle: 'Servicii Transport Aerian România | Express · Cargo · Vamuire | OKI WAY' },
    services: DATA.md.ro.services.map(s => ({ ...s, desc: s.desc.replace(/Moldova/g, 'România').replace(/Chișinău/g, 'București') })),
    industries: DATA.md.ro.industries.map(ind => ({ ...ind, paragraphs: ind.paragraphs.map(p => p.replace(/Moldova/g, 'România').replace(/Chișinău/g, 'București').replace(/ANSA/g, 'ANSVSA').replace(/ANSP/g, 'DSVSA').replace(/AMDM/g, 'ANMDM').replace(/Serviciul Vamal/g, 'Vama Română').replace(/Aeroportul Internațional Chișinău/g, 'Aeroportul Henri Coandă')) })),
    faqItems: DATA.md.ro.faqItems.map(f => ({ q: f.q.replace(/Moldova/g, 'România'), a: f.a.replace(/Moldova/g, 'România').replace(/Chișinău/g, 'București').replace(/Aeroportul Internațional Chișinău/g, 'Aeroportul Henri Coandă').replace(/ANSA/g, 'ANSVSA').replace(/TVA 20%/g, 'TVA 19%') })),
    compareRows: [['Timp de tranzit (China > România)', '2-5 zile', '30-45 zile', 'Nu e disponibil direct'], ...DATA.md.ro.compareRows.slice(1)],
  },
  en: {
    ...DATA.md.en,
    hero: { ...DATA.md.en.hero, subtitle: 'Express air freight, standard cargo, full customs clearance and special solutions for any type of goods - from anywhere in the world directly to Romania.', seoTitle: 'Air Freight Services Romania | Express · Cargo · Customs | OKI WAY' },
    services: DATA.md.en.services.map(s => ({ ...s, desc: s.desc.replace(/Moldova/g, 'Romania').replace(/Chisinau/g, 'Bucharest') })),
    industries: DATA.md.en.industries.map(ind => ({ ...ind, paragraphs: ind.paragraphs.map(p => p.replace(/Moldova/g, 'Romania').replace(/Chisinau/g, 'Bucharest').replace(/Moldovan/g, 'Romanian')) })),
    faqItems: DATA.md.en.faqItems.map(f => ({ q: f.q.replace(/Moldova/g, 'Romania'), a: f.a.replace(/Moldova/g, 'Romania').replace(/Chisinau/g, 'Bucharest') })),
    compareRows: [['Transit time (China > Romania)', '2-5 days', '30-45 days', 'No direct service'], ...DATA.md.en.compareRows.slice(1)],
  },
}

export const getServiciiContent = (lang, variant) => {
  const v = DATA[variant] || DATA.md
  return v[lang] || v.ro
}
