/**
 * privacy.mjs — the privacy policy, one page per language, rendered by build.mjs.
 *
 * Content follows Law 195/2024 of the Republic of Moldova, art. 13 (what has
 * to be told at collection). Operator details come from the owner's brief;
 * nothing here is invented. Bump POLICY_VERSION together with the version the
 * form sends (index.html) and the one the function checks (functions/api/contact.js).
 */

export const POLICY_VERSION = '2026-10';
export const POLICY_UPDATED_ISO = '2026-10-03';
export const POLICY_UPDATED = { ro: '3 octombrie 2026', ru: '3 октября 2026 г.', en: '3 October 2026' };

export const POLICY_PATHS = {
  ro: 'politica-de-confidentialitate/',
  ru: 'ru/politika-konfidentsialnosti/',
  en: 'en/privacy-policy/',
};

const OP = {
  name: 'SCALELAW SOLUTIONS SRL',
  idno: '1025600064372',
  seat: 'MD-2069, mun. Chișinău, Calea Ieșilor 67, of. 9, Republica Moldova',
  seatEn: 'MD-2069, Chișinău, 67 Calea Ieșilor, office 9, Republic of Moldova',
  addr: 'str. Mihai Viteazul 2a, Chișinău, Republica Moldova',
  addrEn: '2a Mihai Viteazul St., Chișinău, Republic of Moldova',
  email: 'info@applexium.com',
  phone: '+373 78 76 87 65',
  tel: '+37378768765',
  site: 'info@enverde.md',
};

const mail = e => `<!--email_off--><a href="mailto:${e}">${e}</a><!--/email_off-->`;
const tel  = `<a href="tel:${OP.tel}">${OP.phone}</a>`;
const cnpdcp = '<a href="https://datepersonale.md" target="_blank" rel="noopener">datepersonale.md</a>';

const T = {
  ro: {
    title: 'Politica de confidențialitate — Enverde',
    desc: 'Cum prelucrează enverde.md datele personale: operator, scopuri, temei legal, destinatari, termene și drepturile dvs. conform Legii nr. 195/2024.',
    crumb: 'Acasă',
    skip: 'Salt la conținut',
    h1: 'Politica de confidențialitate',
    label: 'Date personale · Legea nr. 195/2024',
    updated: 'Actualizată',
    version: 'Versiunea',
    back: '← Înapoi la enverde.md',
    home: '/',
    body: `
<h2>1. Cine prelucrează datele</h2>
<p>Site-ul enverde.md este administrat de <strong>${OP.name}</strong> (IDNO ${OP.idno}), care acționează în calitate de operator de date cu caracter personal în sensul Legii nr. 195/2024 cu privire la protecția datelor cu caracter personal.</p>
<ul>
  <li>Sediul juridic: ${OP.seat}</li>
  <li>Adresa oficiului (pentru corespondență): ${OP.addr}</li>
  <li>E-mail pentru solicitări privind datele personale: ${mail(OP.email)}</li>
  <li>Telefon: ${tel}</li>
  <li>Contactul site-ului Enverde: ${mail(OP.site)}</li>
</ul>

<h2>2. Ce date colectăm și de ce</h2>
<h3>Cererea de apel invers (formularul „Vă sunăm noi”)</h3>
<p><strong>Date:</strong> numele și numărul de telefon pe care le introduceți, limba paginii, data și ora cererii, adresa IP, țara determinată după IP și identificatorul browserului (User-Agent), precum și dovada acordului dat: textul bifat, versiunea acestei politici și momentul bifării.</p>
<p><strong>Scop:</strong> să vă sunăm în legătură cu cererea dumneavoastră (de exemplu, evaluarea unei parcele) și să putem demonstra că ne-ați dat acordul.</p>
<p><strong>Temei legal:</strong> consimțământul dumneavoastră (art. 6 alin. (1) lit. a) din Legea nr. 195/2024), exprimat prin bifarea căsuței de lângă formular. Dacă ulterior încheiem un contract, datele necesare executării lui se prelucrează în temeiul art. 6 alin. (1) lit. b).</p>
<p><strong>Este obligatoriu?</strong> Nu există o obligație legală sau contractuală de a ne furniza aceste date. Fără nume, telefon și acord însă nu vă putem suna.</p>
<h3>Mesajele trimise prin e-mail</h3>
<p>Dacă ne scrieți la ${mail(OP.site)} sau ${mail(OP.email)}, prelucrăm adresa de e-mail, numele și conținutul mesajului pentru a vă răspunde (art. 6 alin. (1) lit. b) — măsuri la cererea dumneavoastră înainte de încheierea unui contract — sau lit. f) — interesul legitim de a răspunde corespondenței).</p>
<h3>Asistentul de chat de pe site</h3>
<p>Asistentul AI din colțul paginii pornește doar când îl deschideți. Mesajele scrise sau vorbite (și, dacă le lăsați acolo, numele și telefonul) sunt prelucrate pentru a vă răspunde și a vă transmite cererea echipei — temei: art. 6 alin. (1) lit. b) (măsuri la cererea dumneavoastră) și, pentru datele de contact lăsate în chat, consimțământul dumneavoastră.</p>
<p>Asistentul este <strong>Emmi</strong> (app.emmi-agent.com), produsul propriu al SCALELAW SOLUTIONS SRL / Applexium, găzduit pe servere Hetzner în Germania. Pentru a genera răspunsurile, Emmi folosește furnizori de inteligență artificială, către care textul conversației este transmis în SUA: <strong>Anthropic</strong> (generarea răspunsurilor) și <strong>OpenAI</strong> (căutarea în baza de cunoștințe). Dacă folosiți modul vocal, vocea este transcrisă de <strong>Soniox</strong> (cu <strong>Deepgram</strong> și <strong>Groq</strong> ca rezervă), iar răspunsul este sintetizat vocal de <strong>ElevenLabs</strong>.</p>
<p>Poate fi activată „memoria vizitatorului”: un identificator pseudonim salvat în browserul dumneavoastră și un rezumat al conversațiilor anterioare, ca asistentul să continue discuția la o vizită ulterioară. Puteți cere ștergerea lor la ${mail(OP.email)} sau șterge identificatorul din browser. Nu scrieți în chat informații pe care nu doriți să le împărtășiți.</p>
<h3>Date tehnice</h3>
<p>La fiecare accesare, infrastructura de găzduire înregistrează automat date tehnice (adresa IP, data și ora, pagina solicitată, browserul) pentru livrarea paginii și protecția împotriva atacurilor — interes legitim (art. 6 alin. (1) lit. f)).</p>

<h2>3. Cui transmitem datele</h2>
<p>Nu vindem și nu închiriem datele. Le primesc doar furnizorii care ne ajută să facem serviciul să funcționeze, ca persoane împuternicite:</p>
<ul>
  <li><strong>Cloudflare, Inc.</strong> (SUA) — găzduirea site-ului, procesarea formularului, protecția rețelei și redirecționarea e-mailului către ${OP.site};</li>
  <li><strong>Mailjet</strong> (grupul Sinch, Uniunea Europeană) — trimiterea cererii de apel invers prin e-mail către echipă;</li>
  <li><strong>Google LLC</strong> (SUA) — căsuța de e-mail în care ajung cererile și corespondența; Google Fonts, de la care browserul descarcă fonturile site-ului (vede adresa IP);</li>
  <li><strong>Hetzner Online GmbH</strong> (Germania) — găzduirea asistentului Emmi; <strong>Anthropic, OpenAI, Soniox, Deepgram, Groq, ElevenLabs</strong> (SUA) — furnizorii de IA ai asistentului (vezi mai sus), doar dacă îl folosiți;</li>
  <li>autorităților publice, numai când legea ne obligă.</li>
</ul>
<p>Linkul către TikTok din pagină este un simplu link: nu încărcăm nimic de la TikTok până nu îl accesați.</p>

<h2>4. Transfer în afara Republicii Moldova</h2>
<p>Unii dintre furnizorii de mai sus prelucrează date pe servere din Uniunea Europeană și din Statele Unite ale Americii. Transferul se face doar către furnizori care oferă garanții adecvate de protecție, conform capitolului V din Legea nr. 195/2024 (de exemplu, clauze contractuale standard).</p>

<h2>5. Cât timp păstrăm datele</h2>
<ul>
  <li>Cererile de apel invers și dovada acordului: cel mult 12 luni de la ultima comunicare, dacă nu se încheie un contract; dacă se încheie, pe durata contractului și a termenelor de păstrare impuse de lege.</li>
  <li>Dacă vă retrageți acordul sau cereți ștergerea, ștergem datele fără întârzieri nejustificate, păstrând doar dovada retragerii.</li>
  <li>Datele tehnice de acces: atât cât le păstrează furnizorul de găzduire pentru securitate, de regulă câteva zile.</li>
</ul>

<h2>6. Drepturile dumneavoastră</h2>
<p>Conform Legii nr. 195/2024 aveți dreptul:</p>
<ul>
  <li>de acces la datele dumneavoastră (art. 15) și de a primi o copie;</li>
  <li>la rectificarea datelor inexacte (art. 16);</li>
  <li>la ștergerea datelor (art. 17);</li>
  <li>la restricționarea prelucrării (art. 18);</li>
  <li>la portabilitatea datelor (art. 20);</li>
  <li>de opoziție la prelucrarea bazată pe interes legitim (art. 21);</li>
  <li>de a vă <strong>retrage consimțământul oricând</strong>, la fel de simplu cum l-ați dat: scrieți la ${mail(OP.email)} sau sunați la ${tel}. Retragerea nu afectează legalitatea prelucrării efectuate înainte de ea.</li>
</ul>
<p>Răspundem în cel mult 30 de zile. Dacă considerați că vă încălcăm drepturile, puteți depune o plângere la <strong>Centrul Național pentru Protecția Datelor cu Caracter Personal</strong> al Republicii Moldova (${cnpdcp}).</p>
<p>Nu luăm decizii bazate exclusiv pe prelucrare automată care să producă efecte juridice asupra dumneavoastră.</p>

<h2 id="cookie">7. Cookie-uri și stocare locală</h2>
<p>Site-ul nu folosește cookie-uri de analiză, de publicitate sau de urmărire. Folosim doar stocare strict necesară:</p>
<ul>
  <li><code>enverde.cookie-notice</code> (localStorage, 12 luni) — ține minte că ați văzut mesajul despre cookie-uri;</li>
  <li>stocarea de sesiune a asistentului de chat (sessionStorage, până închideți fila) — dacă fereastra de chat era deschisă;</li>
  <li>dacă deschideți chatul și „memoria vizitatorului” este activă: identificatorul pseudonim Emmi, salvat în browser pe domeniul app.emmi-agent.com;</li>
  <li>Cloudflare poate seta cookie-uri tehnice de securitate, necesare protecției site-ului.</li>
</ul>
<p>Pentru că nu există trackere opționale, nu vă cerem un acord separat pentru cookie-uri. Puteți șterge oricând stocarea locală din setările browserului.</p>

<h2>8. Copii</h2>
<p>Serviciile Enverde se adresează proprietarilor de terenuri și companiilor. Nu colectăm intenționat date de la persoane sub 14 ani; în cazul lor, acordul trebuie dat de reprezentantul legal.</p>

<h2>9. Securitate și modificări</h2>
<p>Site-ul funcționează exclusiv prin HTTPS, iar accesul la cereri îl au doar persoanele care se ocupă de ele. Când modificăm această politică, actualizăm versiunea și data de mai sus.</p>
`,
  },

  ru: {
    title: 'Политика конфиденциальности — Enverde',
    desc: 'Как enverde.md обрабатывает персональные данные: оператор, цели, основания, получатели, сроки и ваши права по Закону № 195/2024.',
    crumb: 'Главная',
    skip: 'Перейти к содержанию',
    h1: 'Политика конфиденциальности',
    label: 'Персональные данные · Закон № 195/2024',
    updated: 'Обновлена',
    version: 'Версия',
    back: '← Вернуться на enverde.md',
    home: '/ru/',
    body: `
<h2>1. Кто обрабатывает данные</h2>
<p>Сайт enverde.md администрирует <strong>${OP.name}</strong> (IDNO ${OP.idno}), которая выступает оператором персональных данных в смысле Закона Республики Молдова № 195/2024 о защите персональных данных.</p>
<ul>
  <li>Юридический адрес (sediul juridic): ${OP.seat}</li>
  <li>Адрес офиса (для корреспонденции): ${OP.addr}</li>
  <li>E-mail для запросов о персональных данных: ${mail(OP.email)}</li>
  <li>Телефон: ${tel}</li>
  <li>Контакт сайта Enverde: ${mail(OP.site)}</li>
</ul>

<h2>2. Какие данные мы собираем и зачем</h2>
<h3>Заявка на обратный звонок (форма «Мы перезвоним»)</h3>
<p><strong>Данные:</strong> имя и номер телефона, которые вы вводите, язык страницы, дата и время заявки, IP-адрес, страна по IP и идентификатор браузера (User-Agent), а также подтверждение согласия: отмеченный текст, версия этой политики и момент отметки.</p>
<p><strong>Цель:</strong> перезвонить вам по вашей заявке (например, для оценки участка) и иметь возможность подтвердить, что вы дали согласие.</p>
<p><strong>Правовое основание:</strong> ваше согласие (ст. 6 ч. (1) п. a) Закона № 195/2024), выраженное отметкой в поле рядом с формой. Если затем заключается договор, данные, нужные для его исполнения, обрабатываются на основании ст. 6 ч. (1) п. b).</p>
<p><strong>Обязательно ли это?</strong> Законной или договорной обязанности предоставлять эти данные нет. Но без имени, телефона и согласия мы не сможем вам перезвонить.</p>
<h3>Письма по e-mail</h3>
<p>Если вы пишете на ${mail(OP.site)} или ${mail(OP.email)}, мы обрабатываем адрес, имя и содержание письма, чтобы ответить (ст. 6 ч. (1) п. b) — действия по вашему запросу до заключения договора — или п. f) — законный интерес отвечать на переписку).</p>
<h3>Чат-ассистент на сайте</h3>
<p>ИИ-ассистент в углу страницы запускается, только когда вы его открываете. Ваши письменные или голосовые сообщения (и имя с телефоном, если вы оставите их там) обрабатываются, чтобы ответить вам и передать заявку команде — основание: ст. 6 ч. (1) п. b) (действия по вашему запросу), а для контактов, оставленных в чате, — ваше согласие.</p>
<p>Ассистент — <strong>Emmi</strong> (app.emmi-agent.com), собственный продукт SCALELAW SOLUTIONS SRL / Applexium, размещённый на серверах Hetzner в Германии. Для ответов Emmi использует поставщиков ИИ, которым текст разговора передаётся в США: <strong>Anthropic</strong> (генерация ответов) и <strong>OpenAI</strong> (поиск по базе знаний). В голосовом режиме речь распознаёт <strong>Soniox</strong> (резерв — <strong>Deepgram</strong> и <strong>Groq</strong>), а голосовой ответ синтезирует <strong>ElevenLabs</strong>.</p>
<p>Может быть включена «память посетителя»: псевдонимный идентификатор в вашем браузере и краткое содержание прошлых разговоров, чтобы ассистент продолжил беседу при следующем визите. Удалить их можно по запросу на ${mail(OP.email)} или очистив идентификатор в браузере. Не пишите в чат то, чем не хотите делиться.</p>
<h3>Технические данные</h3>
<p>При каждом посещении хостинг автоматически фиксирует технические данные (IP-адрес, дату и время, запрошенную страницу, браузер) для доставки страницы и защиты от атак — законный интерес (ст. 6 ч. (1) п. f)).</p>

<h2>3. Кому мы передаём данные</h2>
<p>Мы не продаём и не сдаём данные в аренду. Их получают только поставщики, обеспечивающие работу сервиса, в качестве уполномоченных лиц:</p>
<ul>
  <li><strong>Cloudflare, Inc.</strong> (США) — хостинг сайта, обработка формы, защита сети и переадресация почты на ${OP.site};</li>
  <li><strong>Mailjet</strong> (группа Sinch, Европейский союз) — отправка заявки на обратный звонок письмом команде;</li>
  <li><strong>Google LLC</strong> (США) — почтовый ящик, в который приходят заявки и письма; Google Fonts, откуда браузер загружает шрифты сайта (видит IP-адрес);</li>
  <li><strong>Hetzner Online GmbH</strong> (Германия) — хостинг ассистента Emmi; <strong>Anthropic, OpenAI, Soniox, Deepgram, Groq, ElevenLabs</strong> (США) — поставщики ИИ ассистента (см. выше), только если вы им пользуетесь;</li>
  <li>государственным органам — только когда этого требует закон.</li>
</ul>
<p>Ссылка на TikTok на странице — обычная ссылка: мы ничего не загружаем с TikTok, пока вы по ней не перейдёте.</p>

<h2>4. Передача за пределы Республики Молдова</h2>
<p>Некоторые из перечисленных поставщиков обрабатывают данные на серверах в Европейском союзе и в США. Передача происходит только поставщикам, которые предоставляют надлежащие гарантии защиты, согласно главе V Закона № 195/2024 (например, стандартные договорные условия).</p>

<h2>5. Сколько мы храним данные</h2>
<ul>
  <li>Заявки на обратный звонок и подтверждение согласия — не более 12 месяцев с последнего контакта, если договор не заключён; если заключён — в течение срока договора и сроков хранения, установленных законом.</li>
  <li>Если вы отзываете согласие или просите удалить данные, мы удаляем их без необоснованной задержки, сохраняя только подтверждение отзыва.</li>
  <li>Технические данные доступа — столько, сколько их хранит хостинг-провайдер для безопасности, обычно несколько дней.</li>
</ul>

<h2>6. Ваши права</h2>
<p>По Закону № 195/2024 вы имеете право:</p>
<ul>
  <li>на доступ к своим данным (ст. 15) и получение их копии;</li>
  <li>на исправление неточных данных (ст. 16);</li>
  <li>на удаление данных (ст. 17);</li>
  <li>на ограничение обработки (ст. 18);</li>
  <li>на переносимость данных (ст. 20);</li>
  <li>на возражение против обработки на основании законного интереса (ст. 21);</li>
  <li><strong>отозвать согласие в любой момент</strong> так же просто, как вы его дали: напишите на ${mail(OP.email)} или позвоните по ${tel}. Отзыв не влияет на законность обработки до него.</li>
</ul>
<p>Мы отвечаем не позднее чем через 30 дней. Если вы считаете, что ваши права нарушены, вы можете подать жалобу в <strong>Национальный центр по защите персональных данных</strong> Республики Молдова (${cnpdcp}).</p>
<p>Мы не принимаем решений, основанных исключительно на автоматизированной обработке и влекущих для вас юридические последствия.</p>

<h2 id="cookie">7. Cookie и локальное хранилище</h2>
<p>Сайт не использует аналитические, рекламные или отслеживающие cookie. Мы используем только строго необходимое хранилище:</p>
<ul>
  <li><code>enverde.cookie-notice</code> (localStorage, 12 месяцев) — запоминает, что вы видели сообщение о cookie;</li>
  <li>сессионное хранилище чат-ассистента (sessionStorage, до закрытия вкладки) — было ли открыто окно чата;</li>
  <li>если вы открываете чат и включена «память посетителя»: псевдонимный идентификатор Emmi в браузере на домене app.emmi-agent.com;</li>
  <li>Cloudflare может устанавливать технические cookie безопасности, необходимые для защиты сайта.</li>
</ul>
<p>Поскольку необязательных трекеров нет, отдельного согласия на cookie мы не запрашиваем. Локальное хранилище можно очистить в настройках браузера.</p>

<h2>8. Дети</h2>
<p>Услуги Enverde адресованы владельцам земли и компаниям. Мы сознательно не собираем данные лиц младше 14 лет; за них согласие должен давать законный представитель.</p>

<h2>9. Безопасность и изменения</h2>
<p>Сайт работает только по HTTPS, доступ к заявкам есть только у тех, кто ими занимается. При изменении политики мы обновляем версию и дату выше.</p>
`,
  },

  en: {
    title: 'Privacy Policy — Enverde, Republic of Moldova',
    desc: 'How enverde.md processes personal data: controller, purposes, legal basis, recipients, retention and your rights under Law No. 195/2024.',
    crumb: 'Home',
    skip: 'Skip to content',
    h1: 'Privacy Policy',
    label: 'Personal data · Law No. 195/2024',
    updated: 'Updated',
    version: 'Version',
    back: '← Back to enverde.md',
    home: '/en/',
    body: `
<h2>1. Who processes your data</h2>
<p>The website enverde.md is administered by <strong>${OP.name}</strong> (IDNO ${OP.idno}), which acts as the controller (operator) of personal data within the meaning of Law No. 195/2024 of the Republic of Moldova on personal data protection.</p>
<ul>
  <li>Registered office: ${OP.seatEn}</li>
  <li>Office address (for correspondence): ${OP.addrEn}</li>
  <li>Email for personal-data requests: ${mail(OP.email)}</li>
  <li>Phone: ${tel}</li>
  <li>Enverde site contact: ${mail(OP.site)}</li>
</ul>

<h2>2. What we collect and why</h2>
<h3>Callback request (the “We’ll call you back” form)</h3>
<p><strong>Data:</strong> the name and phone number you enter, the page language, date and time of the request, IP address, country derived from the IP, browser identifier (User-Agent), and the proof of consent: the text you ticked, the version of this policy and the moment you ticked it.</p>
<p><strong>Purpose:</strong> to call you back about your request (for example, to assess a plot) and to be able to demonstrate that you consented.</p>
<p><strong>Legal basis:</strong> your consent (art. 6(1)(a) of Law No. 195/2024), given by ticking the box next to the form. If we then conclude a contract, the data needed to perform it are processed under art. 6(1)(b).</p>
<p><strong>Is it mandatory?</strong> There is no legal or contractual obligation to give us these data, but without a name, phone number and consent we cannot call you.</p>
<h3>Emails</h3>
<p>If you write to ${mail(OP.site)} or ${mail(OP.email)}, we process your address, name and the content of your message to reply (art. 6(1)(b) — steps at your request before a contract — or (f) — our legitimate interest in answering correspondence).</p>
<h3>The chat assistant on the site</h3>
<p>The AI assistant in the corner of the page only starts when you open it. Your written or spoken messages (and your name and phone, if you leave them there) are processed to answer you and pass your request to the team — basis: art. 6(1)(b) (steps at your request) and, for contact details left in the chat, your consent.</p>
<p>The assistant is <strong>Emmi</strong> (app.emmi-agent.com), SCALELAW SOLUTIONS SRL / Applexium’s own product, hosted on Hetzner servers in Germany. To generate answers, Emmi uses AI providers to which the conversation text is transferred in the USA: <strong>Anthropic</strong> (generating replies) and <strong>OpenAI</strong> (knowledge-base search). In voice mode, speech is transcribed by <strong>Soniox</strong> (with <strong>Deepgram</strong> and <strong>Groq</strong> as fallback) and the spoken reply is synthesised by <strong>ElevenLabs</strong>.</p>
<p>“Visitor memory” may be enabled: a pseudonymous identifier stored in your browser and a summary of past conversations, so the assistant can pick up where you left off on a later visit. You can ask for their erasure at ${mail(OP.email)} or clear the identifier in your browser. Please do not write anything in the chat you would not want to share.</p>
<h3>Technical data</h3>
<p>Every visit is automatically logged by the hosting infrastructure (IP address, date and time, requested page, browser) to deliver the page and protect against attacks — legitimate interest (art. 6(1)(f)).</p>

<h2>3. Who receives your data</h2>
<p>We do not sell or rent data. They are only received by providers that make the service work, acting as processors:</p>
<ul>
  <li><strong>Cloudflare, Inc.</strong> (USA) — site hosting, form processing, network protection and forwarding of email sent to ${OP.site};</li>
  <li><strong>Mailjet</strong> (Sinch group, European Union) — delivering the callback request to the team by email;</li>
  <li><strong>Google LLC</strong> (USA) — the mailbox where requests and correspondence arrive; Google Fonts, from which your browser downloads the site’s fonts (it sees your IP address);</li>
  <li><strong>Hetzner Online GmbH</strong> (Germany) — hosting of the Emmi assistant; <strong>Anthropic, OpenAI, Soniox, Deepgram, Groq, ElevenLabs</strong> (USA) — the assistant’s AI providers (see above), only if you use it;</li>
  <li>public authorities, only where the law requires it.</li>
</ul>
<p>The TikTok link on the page is a plain link: nothing is loaded from TikTok unless you follow it.</p>

<h2>4. Transfers outside the Republic of Moldova</h2>
<p>Some of the providers above process data on servers in the European Union and the United States. Data are only transferred to providers offering appropriate safeguards under Chapter V of Law No. 195/2024 (for example, standard contractual clauses).</p>

<h2>5. How long we keep data</h2>
<ul>
  <li>Callback requests and the proof of consent: at most 12 months from the last contact if no contract follows; if one does, for the term of the contract and the retention periods required by law.</li>
  <li>If you withdraw consent or ask for erasure, we delete the data without undue delay, keeping only the record of the withdrawal.</li>
  <li>Technical access data: as long as the hosting provider keeps them for security, usually a few days.</li>
</ul>

<h2>6. Your rights</h2>
<p>Under Law No. 195/2024 you have the right:</p>
<ul>
  <li>of access to your data (art. 15) and to receive a copy;</li>
  <li>to rectification of inaccurate data (art. 16);</li>
  <li>to erasure (art. 17);</li>
  <li>to restriction of processing (art. 18);</li>
  <li>to data portability (art. 20);</li>
  <li>to object to processing based on legitimate interest (art. 21);</li>
  <li>to <strong>withdraw your consent at any time</strong>, as easily as you gave it: write to ${mail(OP.email)} or call ${tel}. Withdrawal does not affect the lawfulness of processing carried out before it.</li>
</ul>
<p>We reply within 30 days. If you believe your rights have been infringed, you may lodge a complaint with the <strong>National Center for Personal Data Protection</strong> of the Republic of Moldova (${cnpdcp}).</p>
<p>We do not make decisions based solely on automated processing that produce legal effects concerning you.</p>

<h2 id="cookie">7. Cookies and local storage</h2>
<p>This site uses no analytics, advertising or tracking cookies. We only use strictly necessary storage:</p>
<ul>
  <li><code>enverde.cookie-notice</code> (localStorage, 12 months) — remembers that you have seen the cookie notice;</li>
  <li>the chat assistant’s session storage (sessionStorage, until you close the tab) — whether the chat window was open;</li>
  <li>if you open the chat and “visitor memory” is on: Emmi’s pseudonymous identifier, stored in your browser under app.emmi-agent.com;</li>
  <li>Cloudflare may set technical security cookies needed to protect the site.</li>
</ul>
<p>As there are no optional trackers, we do not ask for a separate cookie consent. You can clear local storage at any time in your browser settings.</p>

<h2>8. Children</h2>
<p>Enverde’s services are aimed at landowners and businesses. We do not knowingly collect data from persons under 14; for them, consent must be given by a legal representative.</p>

<h2>9. Security and changes</h2>
<p>The site is served over HTTPS only, and requests are accessible only to the people handling them. When we change this policy, we update the version and date above.</p>
`,
  },
};

export const SHELL_CSS = `:root{
  --plate:#E3E7E2;--plate-sunk:#D2D8D1;--plate-edge:#BCC4BB;
  --graphite:#10150F;--graphite-2:#414A40;--graphite-3:#6E786D;
  --machine:#0F5130;--machine-d:#0A3822;--machine-l:#3FA45F;
  --silk:#F2F6EF;--silk-2:#BDD0C1;--signal:#F2540B;
}
*{margin:0;padding:0;box-sizing:border-box}
body{background:var(--plate);color:var(--graphite);font-family:'Archivo',system-ui,sans-serif;
  font-variation-settings:'wdth' 100,'wght' 400;font-size:17px;line-height:1.65;-webkit-font-smoothing:antialiased}
a{color:inherit}
:focus-visible{outline:2px solid var(--signal);outline-offset:3px}
.label{font-family:'Martian Mono',ui-monospace,monospace;font-weight:500;font-size:.62rem;letter-spacing:.16em;text-transform:uppercase;line-height:1.45}
.wrap{max-width:860px;margin:0 auto;padding:0 28px}
header{background:var(--machine-d);color:var(--silk)}
.bar{display:flex;align-items:center;gap:16px;height:62px}
.mark{display:flex;align-items:center;gap:10px;text-decoration:none;color:var(--silk);
  font-variation-settings:'wdth' 112,'wght' 800;font-size:1.18rem;letter-spacing:-.02em;text-transform:lowercase}
.mark i{font-style:normal;color:var(--machine-l)}
.mark img{height:23px;width:auto}
.lang{margin-left:auto;display:flex;border:1px solid rgba(242,246,239,.4)}
.lang a{font-family:'Martian Mono',monospace;font-weight:600;font-size:.58rem;letter-spacing:.1em;text-decoration:none;
  padding:7px 9px;color:var(--silk-2);border-right:1px solid rgba(242,246,239,.28)}
.lang a:last-child{border-right:0}
.lang a[aria-current="page"]{background:var(--signal);color:var(--graphite)}
.head{padding-top:64px;padding-bottom:40px}
.head .label{color:var(--silk-2);display:flex;align-items:center;gap:14px}
.head .label::after{content:'';flex:1;height:1px;background:rgba(242,246,239,.2)}
h1{margin-top:20px;font-variation-settings:'wdth' 118,'wght' 800;text-transform:uppercase;letter-spacing:-.014em;
  line-height:1.02;font-size:clamp(1.45rem,6vw,3.2rem);overflow-wrap:break-word;hyphens:auto}
.meta{margin-top:18px;color:var(--silk-2)}
main{padding:44px 0 88px}
main h2{font-variation-settings:'wdth' 112,'wght' 750;text-transform:uppercase;font-size:1.12rem;letter-spacing:-.005em;
  margin:44px 0 14px;padding-top:16px;border-top:1px solid var(--plate-edge)}
main h2:first-child{margin-top:0}
main h3{font-variation-settings:'wdth' 100,'wght' 700;font-size:1rem;margin:22px 0 8px}
main p,main li{color:var(--graphite-2);max-width:70ch}
main p+p{margin-top:10px}
main ul{margin:10px 0 0 1.1em}
main li{margin-top:6px}
main li::marker{color:var(--machine)}
main strong{color:var(--graphite);font-weight:650}
main a{color:var(--graphite);text-decoration:none;border-bottom:1px solid var(--machine-l)}
main a:hover{color:var(--machine)}
code{font-family:'Martian Mono',monospace;font-size:.78em;background:var(--plate-sunk);padding:1px 5px}
.back{display:inline-block;margin-top:48px;font-family:'Martian Mono',monospace;font-weight:600;font-size:.69rem;
  letter-spacing:.14em;text-transform:uppercase;text-decoration:none;padding:16px 25px;
  background:var(--signal);color:var(--graphite);box-shadow:5px 5px 0 rgba(6,13,8,.9)}
footer{background:var(--graphite);color:#8A9489;padding:28px 0}
.skip{position:fixed;top:0;left:0;z-index:10;transform:translateY(-120%);background:var(--signal);color:var(--graphite);
  font-family:'Martian Mono',monospace;font-weight:600;font-size:.7rem;letter-spacing:.14em;text-transform:uppercase;
  text-decoration:none;padding:14px 20px}
.skip:focus{transform:none}
main:focus{outline:0}
@media (max-width:560px){body{font-size:16px}.wrap{padding:0 20px}.head{padding-top:44px;padding-bottom:30px}}`;

const attr = v => String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;');

export function renderPrivacy(code, ORIGIN, LANGS) {
  const c = T[code];
  const url = `${ORIGIN}/${POLICY_PATHS[code]}`;
  const alternates = LANGS.map(l =>
    `<link rel="alternate" hreflang="${l.code}" href="${ORIGIN}/${POLICY_PATHS[l.code]}">`).join('\n');
  const lang = LANGS.find(l => l.code === code);
  const home = `${ORIGIN}${c.home}`;
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: c.h1,
        description: c.desc,
        inLanguage: code,
        dateModified: POLICY_UPDATED_ISO,
        isPartOf: { '@id': `${ORIGIN}/#website` },
        publisher: { '@id': `${ORIGIN}/#organization` },
        breadcrumb: { '@id': `${url}#breadcrumb` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: c.crumb, item: home },
          { '@type': 'ListItem', position: 2, name: c.h1, item: url },
        ],
      },
      {
        '@type': 'Organization',
        '@id': `${ORIGIN}/#organization`,
        name: 'Enverde',
        url: `${ORIGIN}/`,
        email: 'info@enverde.md',
        logo: { '@type': 'ImageObject', url: `${ORIGIN}/icons/icon-512.png`, width: 512, height: 512 },
        sameAs: ['https://www.tiktok.com/@enverde.md'],
      },
      {
        '@type': 'WebSite',
        '@id': `${ORIGIN}/#website`,
        url: `${ORIGIN}/`,
        name: 'Enverde',
        publisher: { '@id': `${ORIGIN}/#organization` },
      },
    ],
  };
  const switcher = LANGS.map(l =>
    `<a href="/${POLICY_PATHS[l.code]}" hreflang="${l.code}"${l.code === code ? ' aria-current="page"' : ''}>${l.code.toUpperCase()}</a>`).join('');

  return `<!DOCTYPE html>
<html lang="${code}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${c.title}</title>
<meta name="description" content="${attr(c.desc)}">
<link rel="canonical" href="${url}">
${alternates}
<link rel="alternate" hreflang="x-default" href="${ORIGIN}/${POLICY_PATHS.ro}">
<meta name="theme-color" content="#0F5130">
<meta property="og:site_name" content="Enverde">
<meta property="og:type" content="website">
<meta property="og:locale" content="${lang.ogLocale}">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${attr(c.title)}">
<meta property="og:description" content="${attr(c.desc)}">
<meta property="og:image" content="${ORIGIN}/media/og-image.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${attr(c.title)}">
<meta name="twitter:description" content="${attr(c.desc)}">
<meta name="twitter:image" content="${ORIGIN}/media/og-image.jpg">
<script type="application/ld+json">
${JSON.stringify(ld, null, 2)}
</script>
<link rel="icon" href="/icons/favicon.ico" sizes="32x32">
<link rel="icon" type="image/png" href="/icons/icon-192.png" sizes="192x192">
<link rel="apple-touch-icon" href="/icons/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&family=Martian+Mono:wght@200..800&display=swap" rel="stylesheet">
<style>
${SHELL_CSS}
</style>
</head>
<body>
<a class="skip" href="#main">${c.skip}</a>
<header>
  <div class="wrap bar">
    <a class="mark" href="${c.home}"><img src="/icons/mark-light.png" alt="" width="41" height="64"><span>en<i>verde</i></span></a>
    <nav class="lang" aria-label="Language">${switcher}</nav>
  </div>
  <div class="wrap head">
    <div class="label">${c.label}</div>
    <h1>${c.h1}</h1>
    <p class="meta label">${c.updated}: ${POLICY_UPDATED[code]} · ${c.version} ${POLICY_VERSION}</p>
  </div>
</header>
<main class="wrap" id="main" tabindex="-1">
${c.body}
<a class="back" href="${c.home}">${c.back}</a>
</main>
<footer><div class="wrap label">© 2026 Enverde · ${OP.name}</div></footer>
</body>
</html>
`;
}
