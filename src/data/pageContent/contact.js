// ─── contact.js  ─────────────────────────────────────────────────────────────
// Translated content for ContactPage (MD: ro/ru/en · RO: ro/en)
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
        label: 'Contact',
        title: 'SOLICITĂ O',
        titleGold: 'OFERTĂ GRATUITĂ',
        subtitle: 'Răspundem în mai puțin de 2 ore. Un manager dedicat te contactează cu prețul complet, fără costuri ascunse și fără obligații.',
        seoTitle: 'Contact | Solicită Ofertă Transport Aerian Moldova | OKI WAY',
      },
      trust: [
        { num: '< 2h', label: 'Timp Răspuns Ofertă' },
        { num: '24/7', label: 'Suport Urgențe' },
        { num: '100%', label: 'Transparență Prețuri' },
        { num: '0', label: 'Costuri Ascunse' },
        { num: '5+', label: 'Ani de Parteneriate' },
      ],
      whySection: {
        label: 'De ce OKI WAY',
        title: 'Ce Primești când',
        titleGold: 'Ne Contactezi',
        subtitle: 'Nu suntem un call center. Fiecare solicitare este preluată de un specialist în logistică aeriană care înțelege contextul business al importului tău.',
        items: [
          { icon: '👤', title: 'Manager Personal Dedicat', desc: 'Un singur om de contact pentru toate nevoile tale - de la prima ofertă la livrarea finală. Nu îți explici situația de zece ori la operatori diferiți.' },
          { icon: '📊', title: 'Ofertă Detaliată, nu un Număr Vag', desc: 'Primești un calcul complet: transport + vamă + taxe + livrare finală. Fără "va fi aproximativ X" - prețul din ofertă este prețul pe care îl plătești.' },
          { icon: '⚡', title: 'Răspuns în 2 Ore', desc: 'Nu aștepți zile întregi. În maxim 2 ore lucrătoare ai oferta în inbox. Pentru urgențe, sunăm înapoi în 30 de minute.' },
          { icon: '🔍', title: 'Analiză Gratuită a Nevoilor', desc: 'Dacă nu știi exact ce tip de transport ai nevoie - express sau standard, EXW sau DAP - managerul tău te ghidează gratuit spre soluția optimă.' },
          { icon: '📋', title: 'Verificare Gratuită a Documentelor', desc: 'Trimiți documentele furnizorului tău (invoice, packing list, certificat origine) și noi le verificăm înainte de expediție. Evităm blocajele vamale.' },
          { icon: '🔄', title: 'Fără Angajament la Prima Ofertă', desc: 'Poți solicita oricâte oferte fără nicio obligație de a comanda. Testează-ne cu un transport mic înainte de a ne încredința volumele principale.' },
        ],
      },
      processSection: {
        label: 'Procesul Nostru',
        title: 'Ce se Întâmplă după',
        titleGold: 'ce Trimiți Formularul',
        subtitle: 'Transparența înseamnă și să știi la ce să te aștepți. Iată exact ce se întâmplă după ce ne contactezi.',
        items: [
          { icon: '1', title: 'Confirmare imediată (0–5 min)', desc: 'Primești email de confirmare că solicitarea a fost primită, cu numărul dosarului tău și numele managerului care îl va gestiona.' },
          { icon: '2', title: 'Analiza solicitării (0–60 min)', desc: 'Managerul tău verifică rutele disponibile, tarifele curente și orice cerințe speciale ale mărfii tale. Dacă are nevoie de informații suplimentare, te contactează telefonic.' },
          { icon: '3', title: 'Oferta completă (< 2 ore)', desc: 'Primești oferta PDF cu: tariful total detaliat, ziua de plecare recomandată, timpul de tranzit estimat, documentele necesare din partea ta și instrucțiunile de pregătire a mărfii.' },
          { icon: '4', title: 'Confirmare & Rezervare', desc: 'Dacă oferta este acceptată, confirmăm rezervarea pe zbor și trimitem instrucțiunile de pickup furnizorului tău (sau ridicăm noi direct).' },
          { icon: '5', title: 'Updates în timp real', desc: 'Pe durata transportului primești notificări la fiecare pas important - zbor confirmat, decolat, aterizat, vamă liberată, livrat. Zero incertitudine.' },
          { icon: '6', title: 'Facturare & Raport', desc: 'La finalizare, primești factura (cu TVA) și raportul complet al expediției - documente de import, chitanțe vamale și confirmarea de livrare.' },
        ],
      },
      priceSection: {
        label: 'Cum se Formează Prețul',
        title: 'Factorii care Influențează',
        titleGold: 'Costul Transportului',
        subtitle: 'Cunoașterea acestor factori te ajută să optimizezi costul importului tău și să negociezi mai bine cu furnizorii.',
        headers: ['Factor', 'Impactul asupra prețului', 'Cum îl optimizezi'],
        rows: [
          ['Ruta de origine', 'Shanghai mai ieftin decât Tokyo sau LA', 'Alege furnizori din hub-uri majore'],
          ['Greutatea taxabilă (max real/vol)', 'Greutatea volumetrică crește costul', 'Ambalaj compact, reduce spațiul mort'],
          ['Serviciul ales (Express vs Std)', 'Express cu 30–60% mai scump', 'Planifică importurile din timp'],
          ['Sezonalitatea', 'Q4 (oct–dec) cu 20–40% mai scump', 'Evită importurile mari în sezonul de vârf'],
          ['Termenul Incoterms', 'EXW = control total, FOB = mai puțin', 'Negociază EXW sau FCA cu furnizorul'],
          ['Valoarea în vamă', 'TVA + taxe pe valoarea CIF', 'Valoare corect declarată, fără riscuri'],
          ['Tipul mărfii', 'DGR sau pharma = tarif majorat', 'Documentație completă reduce suprataxele'],
        ],
      },
      faqTitle: 'Întrebări despre Ofertare și Prețuri',
      faqItems: [
        {
          q: 'Cât de repede primesc oferta după ce completez formularul?',
          a: 'Ne angajăm să răspundem în maxim 2 ore în zilele lucrătoare (Luni–Vineri 08:00–20:00). Pentru mesajele primite seara sau în weekend, răspundem în prima oră a zilei lucrătoare următoare. Pentru urgențe absolute, sunați direct la +373 (69) 350 408 - managerul de permanență răspunde 24/7.',
        },
        {
          q: 'Ce informații trebuie să am pregătite pentru o ofertă precisă?',
          a: 'Cu cât mai multe detalii, cu atât oferta este mai precisă. Esențial: țara și orașul de origine (ex: Shanghai, China), descrierea mărfii (ex: pantofi sport din piele sintetică), greutatea totală în kg, dimensiunile per colet sau numărul și tipul de palete, valoarea declarată a mărfii în USD sau EUR, și termenul dorit de livrare. Opțional dar util: codul HS dacă îl cunoașteți, condițiile Incoterms negociate cu furnizorul și orice cerințe speciale (temperatură controlată, fragilitate etc.).',
        },
        {
          q: 'Oferta include toate costurile sau sunt costuri ascunse ulterior?',
          a: 'Politica OKI WAY este transparența totală. Oferta include: tariful de zbor, handling la origine, handling la destinație, fuel surcharge, security surcharge, vămuire (pregătire documente și declarație), TVA la import, taxe vamale de import și livrarea finală la adresă (dacă este specificată). Singurul cost care poate varia față de ofertă: taxele vamale dacă valoarea mărfii declarate în vamă diferă de cea indicată inițial. Nu există "surprise fees".',
        },
        {
          q: 'Pot solicita ofertă pentru un import viitor, nu imediat?',
          a: 'Desigur. Mulți clienți ne contactează cu 2–4 săptămâni înainte pentru a planifica importuri viitoare. Oferta de preț este orientativă și se confirmă cu tarifele finale cu 5–7 zile înainte de zbor (tarifele cargo fluctuează). Puteți rezerva prioritate de spațiu pe o anumită cursă fără angajament definitiv - util în sezonul de vârf.',
        },
        {
          q: 'Lucrați cu companii mici sau doar cu volume mari?',
          a: 'Lucrăm cu orice companie, indiferent de mărime - de la IMM-uri cu importuri de 50 kg/lună la companii mari cu zeci de tone săptămânal. Nu există volum minim. Tarifele per kg sunt mai avantajoase pentru volume mari, dar și importurile mici sunt eficient gestionate de echipa noastră. Câțiva clienți au început cu un colet de test de 10 kg și acum importă containere întregi.',
        },
        {
          q: 'Puteți lucra direct cu furnizorii mei?',
          a: 'OKI WAY poate coordona direct cu furnizorul dumneavoastră din China, Europa sau oriunde în lume pentru organizarea ridicării mărfii, pregătirea documentelor de export și transmiterea notificărilor de expeditie. Aceasta simplifică logistica - primiți doar confirmarea că marfa a plecat și tracking-ul în timp real. Furnizorului i se cere doar să pregătească marfa ambalată corect la data convenită.',
        },
        {
          q: 'Ce se întâmplă dacă furnizorul meu întârzie pregătirea mărfii?',
          a: 'Dacă marfa nu este gata la data convenită, OKI WAY reorganizează transportul pe zborul următor fără costuri suplimentare (în limita a 7 zile de la data inițială). Dacă întârzierea depășește 7 zile, tarifele pot fi recalculate la nivelul pieței din acel moment. Vă recomandăm să mențineți un buffer de 3–5 zile față de termenul real de nevoie al mărfii.',
        },
        {
          q: 'Oferiți contracte anuale cu tarife fixe?',
          a: 'Da, pentru clienții cu volume recurente (minimum 500 kg/lună) oferim contracte anuale cu tarife indexate la indicele de piață IATA, cu o marjă fixă garantată. Avantajele: predictibilitate bugetară, prioritate la rezervarea spațiului în sezonul de vârf, manager de cont dedicat și rapoarte lunare de activitate. Contactați-ne pentru negocierea unui contract personalizat.',
        },
      ],
    },

    // ── RUSSIAN ─────────────────────────────────────────
    ru: {
      hero: {
        label: 'Контакты',
        title: 'ЗАПРОСИТЕ',
        titleGold: 'БЕСПЛАТНЫЙ РАСЧЁТ',
        subtitle: 'Отвечаем менее чем за 2 часа. Персональный менеджер свяжется с вами с полной стоимостью — без скрытых платежей и без каких-либо обязательств.',
        seoTitle: 'Контакты | Запрос расчёта авиаперевозок Молдова | OKI WAY',
      },
      trust: [
        { num: '< 2ч', label: 'Время ответа на запрос' },
        { num: '24/7', label: 'Поддержка в экстренных случаях' },
        { num: '100%', label: 'Прозрачность цен' },
        { num: '0', label: 'Скрытых платежей' },
        { num: '5+', label: 'Лет партнёрства' },
      ],
      whySection: {
        label: 'Почему OKI WAY',
        title: 'Что вы получаете,',
        titleGold: 'когда обращаетесь к нам',
        subtitle: 'Мы не колл-центр. Каждый запрос обрабатывает специалист по авиалогистике, который понимает специфику вашего импортного бизнеса.',
        items: [
          { icon: '👤', title: 'Персональный менеджер', desc: 'Один контакт для решения всех вопросов — от первого расчёта до финальной доставки. Вам не придётся повторять историю каждый раз разным операторам.' },
          { icon: '📊', title: 'Детальный расчёт, а не приблизительная цифра', desc: 'Вы получаете полную калькуляцию: фрахт + таможня + сборы + доставка до двери. Никаких "примерно столько" — цена в предложении равна цене в счёте.' },
          { icon: '⚡', title: 'Ответ в течение 2 часов', desc: 'Не нужно ждать несколько дней. Коммерческое предложение будет у вас в течение 2 рабочих часов. Для срочных запросов — обратный звонок в течение 30 минут.' },
          { icon: '🔍', title: 'Бесплатный анализ потребностей', desc: 'Не знаете, что выбрать — экспресс или стандарт, EXW или DAP? Ваш менеджер бесплатно поможет выбрать оптимальное решение для конкретной ситуации.' },
          { icon: '📋', title: 'Бесплатная проверка документов', desc: 'Пришлите документы поставщика (инвойс, упаковочный лист, сертификат происхождения) — мы проверим их до отправки и исключим риск таможенных задержек.' },
          { icon: '🔄', title: 'Никаких обязательств при первом запросе', desc: 'Запрашивайте расчёты без каких-либо обязательств на размещение заказа. Начните с небольшой тестовой отправки, прежде чем доверить нам основные объёмы.' },
        ],
      },
      processSection: {
        label: 'Как мы работаем',
        title: 'Что происходит после',
        titleGold: 'отправки формы',
        subtitle: 'Прозрачность означает в том числе, что вы знаете, чего ожидать. Вот что именно происходит после вашего обращения.',
        items: [
          { icon: '1', title: 'Моментальное подтверждение (0–5 мин)', desc: 'Вы получаете email с подтверждением приёма заявки, номером вашего дела и именем менеджера, который его ведёт.' },
          { icon: '2', title: 'Анализ запроса (0–60 мин)', desc: 'Ваш менеджер проверяет доступные маршруты, актуальные тарифы и особые требования к вашему грузу. При необходимости он свяжется с вами по телефону.' },
          { icon: '3', title: 'Полное коммерческое предложение (< 2 ч)', desc: 'Вы получаете PDF с: полной детализацией стоимости, рекомендуемой датой отправки, расчётным временем в пути, перечнем необходимых документов и инструкцией по подготовке груза.' },
          { icon: '4', title: 'Подтверждение и бронирование', desc: 'При принятии предложения мы подтверждаем бронирование на рейс и направляем вашему поставщику инструкции по передаче груза (либо организуем забор самостоятельно).' },
          { icon: '5', title: 'Обновления статуса в реальном времени', desc: 'В ходе перевозки вы получаете уведомления на каждом ключевом этапе: рейс подтверждён, вылетел, приземлился, таможня пройдена, доставлено. Никакой неопределённости.' },
          { icon: '6', title: 'Выставление счёта и финальный отчёт', desc: 'По завершении вы получаете счёт-фактуру (с НДС) и полный отчёт об отправке — импортные документы, таможенные квитанции и подтверждение доставки.' },
        ],
      },
      priceSection: {
        label: 'Как формируется цена',
        title: 'Факторы, влияющие на',
        titleGold: 'стоимость перевозки',
        subtitle: 'Понимание этих факторов помогает оптимизировать расходы на импорт и эффективнее вести переговоры с поставщиками.',
        headers: ['Фактор', 'Влияние на цену', 'Как оптимизировать'],
        rows: [
          ['Маршрут отправки', 'Шанхай дешевле Токио или Лос-Анджелеса', 'Выбирайте поставщиков в крупных хабах'],
          ['Тарифный вес (реальный/объёмный)', 'Объёмный вес увеличивает стоимость', 'Компактная упаковка — меньше мёртвого пространства'],
          ['Сервис (Экспресс vs Стандарт)', 'Экспресс на 30–60% дороже', 'Планируйте поставки заблаговременно'],
          ['Сезонность', 'Q4 (окт–дек) на 20–40% дороже', 'Не ввозите крупные партии в пиковый сезон'],
          ['Условия Incoterms', 'EXW = полный контроль, FOB = меньше', 'Договаривайтесь на EXW или FCA'],
          ['Таможенная стоимость', 'НДС + пошлины от стоимости CIF', 'Правильная декларация — без рисков'],
          ['Вид товара', 'ОГ или фарма = повышенный тариф', 'Полный комплект документов снижает надбавки'],
        ],
      },
      faqTitle: 'Вопросы о ценообразовании и коммерческих предложениях',
      faqItems: [
        {
          q: 'Как быстро я получу коммерческое предложение после отправки формы?',
          a: 'Мы гарантируем ответ в течение 2 часов в рабочие дни (пн–пт, 08:00–20:00). Запросы, поступившие вечером или в выходные, обрабатываются в первый час следующего рабочего дня. В экстренных случаях звоните напрямую по номеру +373 (69) 350 408 — менеджер на связи 24/7.',
        },
        {
          q: 'Какую информацию подготовить для точного расчёта?',
          a: 'Чем больше деталей — тем точнее расчёт. Обязательно: страна и город отправки (например, Шанхай, Китай), описание товара (например, кроссовки из синтетической кожи), общий вес в кг, габариты на место или количество и тип паллет, заявленная стоимость в USD или EUR, желаемые сроки доставки. Дополнительно (но полезно): код HS, согласованные условия Incoterms, особые требования (температурный режим, хрупкость и т.д.).',
        },
        {
          q: 'Включает ли предложение все расходы или возможны скрытые платежи?',
          a: 'Политика OKI WAY — полная прозрачность. В предложение входит: фрахт, обработка в аэропорту отправления, обработка в аэропорту назначения, топливный сбор, сбор за авиационную безопасность, таможенное оформление (подготовка документов и декларирование), НДС при импорте, таможенные пошлины и финальная доставка по адресу (если указана). Единственное, что может отличаться от предложения, — таможенные платежи, если задекларированная стоимость товара расходится с первоначально указанной. Никаких "сюрпризов".',
        },
        {
          q: 'Можно ли запросить расчёт на будущую поставку, не срочную?',
          a: 'Конечно. Многие клиенты обращаются к нам за 2–4 недели, чтобы спланировать предстоящий импорт. Расчёт носит ориентировочный характер и подтверждается итоговыми тарифами за 5–7 дней до рейса (ставки на авиагрузы меняются). Можно также зарезервировать приоритетное место на определённом рейсе без окончательного обязательства — особенно удобно в пиковый сезон.',
        },
        {
          q: 'Вы работаете с малым бизнесом или только с крупными объёмами?',
          a: 'Мы работаем с компаниями любого размера — от малого бизнеса с объёмом 50 кг в месяц до крупных импортёров с десятками тонн еженедельно. Минимального объёма нет. Ставки за кг выгоднее при больших объёмах, но небольшие отправки также эффективно обрабатываются нашей командой. Некоторые нынешние клиенты начинали с тестовой посылки в 10 кг, а сегодня ввозят целые контейнеры.',
        },
        {
          q: 'Можете ли вы работать напрямую с моими поставщиками?',
          a: 'OKI WAY может напрямую взаимодействовать с вашим поставщиком в Китае, Европе или в любой другой стране: организовать забор груза, помочь с подготовкой экспортных документов и уведомить об отправке. Это упрощает логистику для вас — вы просто получаете подтверждение отправки и трекинг в реальном времени. От поставщика требуется лишь подготовить правильно упакованный груз к согласованной дате.',
        },
        {
          q: 'Что произойдёт, если поставщик задержит отгрузку?',
          a: 'Если груз не будет готов к согласованной дате, OKI WAY перебронирует перевозку на следующий рейс без дополнительной платы (в течение 7 дней от первоначальной даты). При задержке свыше 7 дней тарифы могут быть пересчитаны по актуальным рыночным ставкам. Рекомендуем закладывать буфер 3–5 дней относительно реального срока потребности в товаре.',
        },
        {
          q: 'Предлагаете ли вы годовые контракты с фиксированными тарифами?',
          a: 'Да, для клиентов с регулярными объёмами (от 500 кг в месяц) мы предлагаем годовые контракты с тарифами, привязанными к индексу рынка IATA, с гарантированной фиксированной маржой. Преимущества: предсказуемость бюджета, приоритетное бронирование мест в пиковый сезон, выделенный менеджер по работе с клиентом и ежемесячные отчёты. Свяжитесь с нами для согласования индивидуальных условий.',
        },
      ],
    },

    // ── ENGLISH ──────────────────────────────────────────
    en: {
      hero: {
        label: 'Contact',
        title: 'GET A FREE',
        titleGold: 'QUOTE TODAY',
        subtitle: 'We respond in under 2 hours. A dedicated manager will contact you with a complete, all-in price — no hidden fees, no strings attached.',
        seoTitle: 'Contact | Request Air Freight Quote Moldova | OKI WAY',
      },
      trust: [
        { num: '< 2h', label: 'Quote Response Time' },
        { num: '24/7', label: 'Emergency Support' },
        { num: '100%', label: 'Price Transparency' },
        { num: '0', label: 'Hidden Fees' },
        { num: '5+', label: 'Years of Partnerships' },
      ],
      whySection: {
        label: 'Why OKI WAY',
        title: 'What You Get when',
        titleGold: 'You Contact Us',
        subtitle: 'We are not a call centre. Every enquiry is handled by an air freight specialist who understands the business context of your import.',
        items: [
          { icon: '👤', title: 'Your Own Dedicated Manager', desc: 'One point of contact for everything — from the first quote to final delivery. You never have to repeat yourself to a different operator every time you call.' },
          { icon: '📊', title: 'A Detailed Quote, Not a Vague Number', desc: 'You receive a full breakdown: freight + customs + duties + last-mile delivery. No "approximately X" — the price in the quote is the price you pay.' },
          { icon: '⚡', title: 'Reply Within 2 Hours', desc: 'No waiting days on end. Your quote lands in your inbox within 2 business hours. For urgent requests, we call back within 30 minutes.' },
          { icon: '🔍', title: 'Free Needs Analysis', desc: 'Not sure whether you need express or standard, EXW or DAP? Your manager will walk you through the options and recommend the optimal solution at no charge.' },
          { icon: '📋', title: 'Free Document Check', desc: 'Send us your supplier\'s documents (invoice, packing list, certificate of origin) and we\'ll review them before shipment to head off any customs problems.' },
          { icon: '🔄', title: 'No Commitment on the First Quote', desc: 'Request as many quotes as you need with zero obligation to place an order. Try us with a small test shipment before committing your main volumes.' },
        ],
      },
      processSection: {
        label: 'Our Process',
        title: 'What Happens After',
        titleGold: 'You Submit the Form',
        subtitle: 'Transparency means knowing what to expect. Here is exactly what happens after you contact us.',
        items: [
          { icon: '1', title: 'Instant confirmation (0–5 min)', desc: 'You receive a confirmation email acknowledging your request, with your case number and the name of the manager who will handle it.' },
          { icon: '2', title: 'Request analysis (0–60 min)', desc: 'Your manager checks available routes, current rates and any special requirements for your cargo. If additional information is needed, they will call you.' },
          { icon: '3', title: 'Complete quote (< 2 hours)', desc: 'You receive a PDF quote with: full itemised total, recommended departure date, estimated transit time, documents required from your side and cargo preparation instructions.' },
          { icon: '4', title: 'Confirmation & Booking', desc: 'When you accept the quote, we confirm the flight booking and send collection instructions to your supplier (or arrange pickup ourselves).' },
          { icon: '5', title: 'Real-time status updates', desc: 'Throughout the shipment you receive notifications at every key milestone — flight confirmed, departed, landed, customs cleared, delivered. Zero uncertainty.' },
          { icon: '6', title: 'Invoice & Final Report', desc: 'On completion, you receive your invoice (VAT inclusive) and a full shipment report — import documents, customs receipts and proof of delivery.' },
        ],
      },
      priceSection: {
        label: 'How Pricing Works',
        title: 'Factors That Influence',
        titleGold: 'Your Freight Cost',
        subtitle: 'Understanding these factors helps you optimise import costs and negotiate better with your suppliers.',
        headers: ['Factor', 'Impact on price', 'How to optimise it'],
        rows: [
          ['Origin route', 'Shanghai cheaper than Tokyo or LA', 'Choose suppliers in major hub cities'],
          ['Chargeable weight (actual vs volumetric)', 'Volumetric weight increases cost', 'Compact packaging reduces dead space'],
          ['Service level (Express vs Standard)', 'Express 30–60% more expensive', 'Plan shipments well in advance'],
          ['Seasonality', 'Q4 (Oct–Dec) 20–40% more expensive', 'Avoid large imports during peak season'],
          ['Incoterms', 'EXW = full control, FOB = less', 'Negotiate EXW or FCA with your supplier'],
          ['Customs value', 'VAT + duties on CIF value', 'Declare accurately — no risks'],
          ['Cargo type', 'DGR or pharma = higher rate', 'Full documentation reduces surcharges'],
        ],
      },
      faqTitle: 'Questions About Quotes & Pricing',
      faqItems: [
        {
          q: 'How quickly will I receive a quote after submitting the form?',
          a: 'We commit to responding within 2 hours on business days (Monday–Friday 08:00–20:00). Messages received in the evening or at weekends are handled within the first hour of the next business day. For absolute emergencies, call +373 (69) 350 408 directly — the on-duty manager is available 24/7.',
        },
        {
          q: 'What information should I have ready for an accurate quote?',
          a: 'The more detail you provide, the more accurate the quote. Essential: country and city of origin (e.g. Shanghai, China), cargo description (e.g. synthetic leather sports shoes), total weight in kg, dimensions per carton or number and type of pallets, declared cargo value in USD or EUR, and required delivery date. Optional but helpful: HS code, agreed Incoterms with your supplier, and any special requirements (temperature control, fragility, etc.).',
        },
        {
          q: 'Does the quote cover all costs or are there hidden charges later?',
          a: 'OKI WAY\'s policy is full transparency. The quote covers: airfreight, origin handling, destination handling, fuel surcharge, security surcharge, customs clearance (document preparation and declaration), import VAT, import customs duties and final delivery to address (if specified). The only cost that can differ from the quote is customs duties if the declared customs value at clearance differs from the figure stated initially. There are no surprise fees.',
        },
        {
          q: 'Can I request a quote for a future import, not an immediate one?',
          a: 'Of course. Many clients contact us 2–4 weeks ahead to plan future imports. The quote is indicative and is confirmed with final rates 5–7 days before the flight (cargo rates fluctuate). You can also reserve priority space on a specific flight without a firm commitment — particularly useful during peak season.',
        },
        {
          q: 'Do you work with small businesses or only large volumes?',
          a: 'We work with any company regardless of size — from SMEs importing 50 kg a month to large companies with tens of tonnes weekly. There is no minimum volume. Per-kg rates are more favourable for larger volumes, but small imports are also efficiently handled by our team. Some clients started with a 10 kg test parcel and now import full containers.',
        },
        {
          q: 'Can you deal directly with my suppliers?',
          a: 'OKI WAY can coordinate directly with your supplier in China, Europe or anywhere in the world — arranging cargo collection, preparing export documentation and sending shipment notifications. This simplifies logistics for you — you just receive confirmation that the cargo has departed along with real-time tracking. All that is required from the supplier is to have the cargo correctly packed and ready on the agreed date.',
        },
        {
          q: 'What happens if my supplier is late getting the cargo ready?',
          a: 'If the cargo is not ready by the agreed date, OKI WAY will rebook the shipment onto the next available flight at no additional charge (within 7 days of the original date). If the delay exceeds 7 days, rates may be recalculated at the prevailing market level. We recommend building a buffer of 3–5 days between the supplier\'s handover date and your actual need date.',
        },
        {
          q: 'Do you offer annual contracts with fixed rates?',
          a: 'Yes, for clients with recurring volumes (minimum 500 kg/month) we offer annual contracts with rates indexed to the IATA market benchmark with a guaranteed fixed margin. Benefits include: budget predictability, priority space reservation during peak season, a dedicated account manager and monthly activity reports. Contact us to negotiate a customised contract.',
        },
      ],
    },
  },

  // ══════════════════════════════════════════════════════
  //  RO VARIANT
  // ══════════════════════════════════════════════════════
  ro: {},
}

function buildRO(src) {
  const json = JSON.stringify(src)
    .replace(/Moldova/g, 'România')
    .replace(/moldoveni/g, 'români')
    .replace(/moldovean/g, 'român')
    .replace(/Молдова/g, 'Румыния')
    .replace(/Молдове/g, 'Румынии')
    .replace(/Молдову/g, 'Румынию')
    .replace(/Chișinău/g, 'București')
    .replace(/Chisinau/g, 'Bucharest')
    .replace(/\+373 \(69\) 350 408/g, '+40 (74) 350 408')
    .replace(/TVA la import\)/g, 'TVA la import (19%)')
    .replace(/import VAT,/g, 'import VAT (19%),')
    .replace(/НДС при импорте,/g, 'НДС при импорте (19%),')
    .replace(/Contact \| Solicită Ofertă Transport Aerian Moldova/g, 'Contact | Solicită Ofertă Transport Aerian România')
    .replace(/Contact \| Request Air Freight Quote Moldova/g, 'Contact | Request Air Freight Quote Romania')
  return JSON.parse(json)
}

DATA.ro.ro = buildRO(DATA.md.ro)
DATA.ro.en = buildRO(DATA.md.en)

export const getContactContent = (lang, variant) => {
  const v = DATA[variant] || DATA.md
  return v[lang] || v.ro
}
