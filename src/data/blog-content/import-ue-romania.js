export const importUeRomaniaContent = {
  ro: {
    keywords: [
      'procedura vamala import Romania',
      'import marfuri Romania UE 2026',
      'taxe vamale import Romania',
      'vamuire import Romania ghid',
      'EORI Romania',
      'declaratie vamala Romania',
      'agenti vamali Romania',
      'TVA import Romania',
      'cod HS nomenclatura combinata Romania',
      'cum se importa in Romania',
    ],
    bodyHtml: `
<h2>Cum Funcționează Importul de Mărfuri în România: Ghid Complet 2026</h2>

<p>România este membră a Uniunii Europene din 2007, ceea ce înseamnă că aplicăm <strong>Codul Vamal al Uniunii (CVU)</strong> și <strong>Tariful Vamal Comun (TVC)</strong> pentru toate importurile din țări terțe. Deși cadrul legal este uniform la nivel UE, implementarea practică are particularitățile ei pe piața românească  -  birocrație, sisteme IT specifice, practici ale vămii locale  -  pe care le cunoaștem în detaliu.</p>

<p>Acest ghid este destinat companiilor românești care importă mărfuri din afara UE (China, Asia Centrală, Orientul Mijlociu, SUA etc.) prin transport aerian sau maritim, și doresc să înțeleagă procesul de la A la Z: documente, taxe, sisteme informatice, greșeli frecvente și cum să optimizezi costul total al importului.</p>

<h2>Înainte de Import: Ce Trebuie Pregătit</h2>

<h3>1. Numărul EORI  -  Obligatoriu pentru Orice Import UE</h3>

<p>EORI (Economic Operators Registration and Identification) este un identificator unic al operatorului economic în relația cu autoritățile vamale UE. <strong>Fără EORI, nu poți importa în UE.</strong></p>

<p>Cum îl obții în România:</p>
<ul>
  <li>Depui cerere la Direcția Regională Vamală de care aparții (sau online prin e-customs.ro)</li>
  <li>Durată: 3–5 zile lucrătoare pentru firme cu sediu în România</li>
  <li>Cost: gratuit</li>
  <li>Structura: RO + codul CUI al firmei (ex: RO12345678)</li>
</ul>

<div class="info-box">
  <p><strong>Dacă ești deja înregistrat în scopuri de TVA în România</strong>, EORI-ul tău este automat RO + codul CUI. Verifică la autoritatea vamală dacă este deja activat în sistemul european EORI.</p>
</div>

<h3>2. Clasificarea Mărfii  -  Codul NC (Nomenclatura Combinată)</h3>

<p>Fiecare produs importat trebuie clasificat cu un <strong>cod NC de 8 cifre</strong> (bazat pe Sistemul Armonizat HS de 6 cifre + 2 cifre UE). Codul NC determină:</p>
<ul>
  <li>Rata taxei vamale aplicabile</li>
  <li>Eventualele măsuri de apărare comercială (taxe antidumping pe importuri din China)</li>
  <li>Restricțiile și cerințele specifice (licențe de import, certificate, interdicții)</li>
  <li>Valabilitatea pentru statistici Intrastat/Extrastat</li>
</ul>

<p>Poți verifica codul NC în <strong>TARIC</strong> (taric.ec.europa.eu) sau în baza de date vamală română (customs.ro). Clasificarea incorectă atrage reclasificare, taxe suplimentare și posibile amenzi.</p>

<h3>3. Evaluarea Vamală  -  Determinarea Valorii în Vamă</h3>

<p>Valoarea în vamă stă la baza calculului taxelor vamale și TVA-ului de import. Metoda principală conform CVU este <strong>valoarea de tranzacție</strong>  -  prețul efectiv plătit sau de plătit pentru marfă, ajustat cu:</p>
<ul>
  <li>+ Comisioane și cheltuieli de intermediere (dacă nu sunt incluse în preț)</li>
  <li>+ Costul containerelor și ambalajelor care sunt considerate corp unic cu marfa</li>
  <li>+ Costul de transport și asigurare până la primul punct de intrare în UE (CIF  -  Cost, Insurance, Freight)</li>
  <li>- Discounturi comerciale documentate</li>
</ul>

<p>Atenție: vama română verifică valorile declarate față de bazele de date internaționale de prețuri. Subevaluarea deliberată este infracțiune vamală.</p>

<h2>Documentele Necesare pentru Import Aerian în România</h2>

<h3>Documente de transport (furnizate de agentul cargo)</h3>

<ul>
  <li><strong>AWB (Air Waybill):</strong> Documentul principal al transportului aerian. Master AWB emis de compania aeriană, House AWB emis de agentul consolidator.</li>
  <li><strong>Manifest cargo:</strong> Lista completă a coletelor pe zbor, transmisă automat de compania aeriană sistemelor vamale.</li>
</ul>

<h3>Documente comerciale (furnizate de furnizor/exportator)</h3>

<ul>
  <li><strong>Invoice comercial (factură):</strong> Trebuie să conțină: date complete ale vânzătorului și cumpărătorului, descrierea exactă a mărfii în engleză, codul HS dacă e posibil, cantități, prețuri unitare și totale, moneda de tranzacție, termeni de livrare (Incoterms), numărul de referință al comenzii.</li>
  <li><strong>Packing list (lista de colete):</strong> Greutate brută și netă per colet, dimensiuni, număr de bucăți per colet, marcaje.</li>
  <li><strong>Certificat de origine:</strong> Necesar dacă se solicită preferințe tarifare (în relația cu China, în general nu există preferințe UE, deci certificatul de origine nu reduce taxele).</li>
</ul>

<h3>Documente suplimentare (în funcție de tipul mărfii)</h3>

<ul>
  <li><strong>Declarație de conformitate CE + Dosar tehnic:</strong> Obligatoriu pentru echipamente electrice și electronice, jucării, echipamente de protecție individuală, dispozitive medicale, mașini industriale.</li>
  <li><strong>Certificat fitosanitar PHYTO:</strong> Obligatoriu pentru plante, semințe, lemn, produse vegetale  -  emis de autoritățile fitosanitare din țara de origine, verificat de DSVSA la frontieră.</li>
  <li><strong>Certificat sanitar-veterinar:</strong> Pentru produse de origine animală (carne, pește, lapte, miere, ouă, piele brută).</li>
  <li><strong>Licență de import:</strong> Necesară pentru anumite categorii: produse textile din China (monitorizare), produse siderurgice (contingente), arme și muniție.</li>
  <li><strong>Raport de testare / Certificate calitate:</strong> Recomandabile pentru produse alimentare, cosmetice sau echipamente care necesită demonstrarea conformității cu standardele UE.</li>
</ul>

<h2>Sistemele IT Vamale Române  -  Ce Trebuie Să Știi</h2>

<p>Vămuirea în România se realizează electronic prin sistemul <strong>RCDPS (Romanian Customs Declaration Processing System)</strong>, interconectat cu sistemele UE (AES, ICS2, NCTS). Agentul vamal autorizat depune declarațiile vamale electronic, iar procesarea este parțial automatizată.</p>

<h3>ICS2  -  Declarația de Securitate și Siguranță</h3>

<p>Din 2023, toate trimiterile aeriene din afara UE necesită <strong>Declarație de Intrare Sumară (ENS)</strong> depusă în sistemul ICS2 înainte de îmbarcarea mărfii în aeronauă. Aceasta este responsabilitatea agentului cargo/freight forwarder-ului  -  OKI WAY gestionează ICS2 pentru toate shipment-urile clienților noștri.</p>

<h2>Taxe și Impozite la Importul în România</h2>

<h3>Taxa vamală (Tariful Vamal Comun UE)</h3>

<p>Se aplică la valoarea în vamă (CIF) a mărfii. Rate orientative pentru principalele categorii de import din Asia:</p>

<table style="width:100%; border-collapse: collapse; margin: 16px 0; font-size: 13px;">
  <tr style="background: rgba(196,154,42,0.1);">
    <th style="text-align:left; padding: 8px 12px; border-bottom: 1px solid rgba(196,154,42,0.3);">Categorie produs</th>
    <th style="text-align:center; padding: 8px 12px; border-bottom: 1px solid rgba(196,154,42,0.3);">Taxă vamală UE</th>
  </tr>
  <tr>
    <td style="padding: 8px 12px; border-bottom: 1px solid rgba(0,0,0,0.06);">Calculatoare, telefoane, tablete</td>
    <td style="text-align:center; padding: 8px 12px; border-bottom: 1px solid rgba(0,0,0,0.06);">0% (ITA)</td>
  </tr>
  <tr>
    <td style="padding: 8px 12px; border-bottom: 1px solid rgba(0,0,0,0.06);">Televizoare și monitoare</td>
    <td style="text-align:center; padding: 8px 12px; border-bottom: 1px solid rgba(0,0,0,0.06);">14%</td>
  </tr>
  <tr>
    <td style="padding: 8px 12px; border-bottom: 1px solid rgba(0,0,0,0.06);">Îmbrăcăminte</td>
    <td style="text-align:center; padding: 8px 12px; border-bottom: 1px solid rgba(0,0,0,0.06);">12%</td>
  </tr>
  <tr>
    <td style="padding: 8px 12px; border-bottom: 1px solid rgba(0,0,0,0.06);">Încălțăminte</td>
    <td style="text-align:center; padding: 8px 12px; border-bottom: 1px solid rgba(0,0,0,0.06);">17%</td>
  </tr>
  <tr>
    <td style="padding: 8px 12px; border-bottom: 1px solid rgba(0,0,0,0.06);">Piese și accesorii auto</td>
    <td style="text-align:center; padding: 8px 12px; border-bottom: 1px solid rgba(0,0,0,0.06);">3,5–6,5%</td>
  </tr>
  <tr>
    <td style="padding: 8px 12px; border-bottom: 1px solid rgba(0,0,0,0.06);">Jucării și articole sportive</td>
    <td style="text-align:center; padding: 8px 12px; border-bottom: 1px solid rgba(0,0,0,0.06);">4,7%</td>
  </tr>
  <tr>
    <td style="padding: 8px 12px; border-bottom: 1px solid rgba(0,0,0,0.06);">Mobilier</td>
    <td style="text-align:center; padding: 8px 12px; border-bottom: 1px solid rgba(0,0,0,0.06);">5,7%</td>
  </tr>
  <tr>
    <td style="padding: 8px 12px;">Oțel și produse siderurgice</td>
    <td style="text-align:center; padding: 8px 12px;">0–25% + taxe antidumping</td>
  </tr>
</table>

<h3>TVA la import  -  19%</h3>

<p>TVA-ul de import se calculează astfel:</p>
<p style="font-family: monospace; background: rgba(196,154,42,0.08); padding: 12px; border-radius: 4px; font-size: 13px;">
  Baza TVA = Valoare în vamă (CIF) + Taxă vamală + Accize (dacă e cazul)<br/>
  TVA = Baza TVA × 19%
</p>

<p><strong>TVA-ul de import este deductibil</strong> pentru persoanele impozabile înregistrate în scopuri de TVA în România. Din 2017, România aplică TVA în procedura de suspendare la import  -  TVA nu mai trebuie achitat efectiv la frontieră, ci se declară prin decontul 300 ca taxă colectată și deductibilă simultan, îmbunătățind cash flow-ul importatorilor.</p>

<h3>Accizele</h3>

<p>Se aplică pentru: produse energetice (carburanți), alcool și băuturi alcoolice, tutun și produse din tutun. Nu afectează marea majoritate a importurilor comerciale uzuale.</p>

<h2>Greșeli Frecvente ale Importatorilor Români și Cum Le Eviți</h2>

<ul>
  <li><strong>Factura cu valoare subevaluată:</strong> Mulți furnizori asiatici propun să înscrie o valoare mai mică pe factură. Aceasta este fraudă vamală cu consecințe penale și administrative serioase. Vama română verifică valorile contra bazelor de date de prețuri de piață.</li>
  <li><strong>Descriere vagă pe factură:</strong> „Electronic goods", „Merchandise", „Sample" nu sunt descrieri acceptabile. Factura trebuie să descrie exact produsul: „LED TV 55 inch, model XYZ, 120W, HDMI 2.0". Descrierile vagi duc la inspecție fizică și întârzieri.</li>
  <li><strong>Lipsa marcajului CE pentru produse reglementate:</strong> Echipamentele electrice, jucăriile, echipamentele de protecție individuală și dispozitivele medicale fără marcaj CE nu pot fi puse pe piața UE. Reținerea la frontieră și returnarea pe cheltuiala importatorului sunt consecințele cele mai frecvente.</li>
  <li><strong>Nerespectarea regulilor de origine pentru preferințe tarifare:</strong> Unele companii pretind origine din țări cu care UE are acorduri de liber schimb pentru mărfuri fabricate de fapt în China. Aceasta este transbordare ilegală, pedepsită sever.</li>
  <li><strong>Utilizarea unui agent vamal fără autorizație RCDPS:</strong> Agentul vamal trebuie să fie autorizat de Autoritatea Vamală Română și să aibă acces la sistemul RCDPS. Verificați întotdeauna autorizația agentului.</li>
</ul>

<h2>Cum Vă Ajută OKI WAY cu Vămuirea în România</h2>

<p>OKI WAY oferă servicii complete de vămuire pentru importuri aeriene în România:</p>

<ul>
  <li>Clasificare NC corectă și verificare TARIC pentru taxe și restricții</li>
  <li>Depunere declarații vamale în RCDPS prin agenți autorizați proprii</li>
  <li>Gestionare ICS2 și documentație de siguranță</li>
  <li>Consultanță pentru optimizarea valorii în vamă (legal)</li>
  <li>Coordonare cu autoritățile DSVSA, ANSVSA pentru produse cu cerințe speciale</li>
  <li>Asistență în caz de contestare sau control vamal a posteriori</li>
</ul>

<p>Cu peste 10 ani de experiență în logistică internațională și mii de declarații vamale procesate în România, echipa OKI WAY este partenerul potrivit pentru orice importator serios. Contactați-ne pentru o consultare gratuită.</p>
`,
  },
  en: {
    keywords: [
      'customs clearance Romania import',
      'import goods Romania EU 2026',
      'customs duties Romania',
      'EORI Romania',
      'VAT import Romania',
    ],
    bodyHtml: `
<h2>How to Import Goods into Romania: Complete Guide 2026</h2>

<p>Romania has been an EU member since 2007, meaning we apply the <strong>Union Customs Code (UCC)</strong> and the <strong>Common Customs Tariff (CCT)</strong> for all imports from third countries. While the legal framework is uniform across the EU, practical implementation has its particularities on the Romanian market  -  bureaucracy, specific IT systems, local customs practices  -  which our team knows in detail.</p>

<h2>Before Importing: Essential Preparations</h2>

<h3>EORI Number  -  Mandatory for All EU Imports</h3>
<p>EORI (Economic Operators Registration and Identification) is a unique identifier for economic operators in their relationship with EU customs authorities. <strong>Without EORI, you cannot import into the EU.</strong> In Romania, it's obtained free of charge from the Regional Customs Directorate or via e-customs.ro  -  processing takes 3–5 business days.</p>

<h3>HS/NC Classification</h3>
<p>Every imported product must be classified with an 8-digit NC code (Combined Nomenclature), based on the 6-digit HS code. This code determines the applicable customs duty rate, any trade defence measures (anti-dumping duties on Chinese imports), and specific restrictions or certification requirements.</p>

<h2>Import Duties and VAT in Romania</h2>

<p>Romania applies the EU Common Customs Tariff. Key rates for Asian imports:</p>
<ul>
  <li><strong>Computers, phones, tablets:</strong> 0% (ITA agreement)</li>
  <li><strong>Clothing:</strong> 12%</li>
  <li><strong>Footwear:</strong> 17%</li>
  <li><strong>Auto parts:</strong> 3.5–6.5%</li>
  <li><strong>Toys:</strong> 4.7%</li>
  <li><strong>Import VAT:</strong> 19%  -  deductible for VAT-registered companies</li>
</ul>

<h2>How OKI WAY Helps with Romanian Customs Clearance</h2>

<p>OKI WAY provides complete customs clearance services for air imports into Romania: correct NC classification, electronic declarations via RCDPS through our authorised agents, ICS2 security filing, and coordination with DSVSA/ANSVSA for products requiring veterinary or phytosanitary checks. Contact us for a free consultation.</p>
`,
  },
}
