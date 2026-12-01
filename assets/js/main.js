/* ==========================================================================
   ANBI CONSULTING, MAIN SCRIPT
   1. Sticky navbar shadow   2. Mobile menu   3. Language toggle (IND/ENG)
   4. Reveal on scroll
   ========================================================================== */

/* ---------- English dictionary ----------
   Key = Indonesian text exactly as on the page (whitespace collapsed).
   When you add or change Indonesian copy in /components, /templates or
   services.template.html, add the matching English line here too.
   Blog article bodies are not translated: they are marked data-no-translate
   and show an "available in Indonesian only" note in English mode. */
const TRANSLATIONS_EN = {
  /* Page titles */
  'ANBI Consulting | PT Anara Business International': 'ANBI Consulting | PT Anara Business International',
  'Layanan Kami, ANBI Consulting': 'Our Services, ANBI Consulting',
  'ANBI Insights | Artikel & Wawasan Bisnis': 'ANBI Insights | Business Articles & Perspectives',
  'Pentingnya Memahami Pajak untuk Pelaku Usaha | ANBI Insights': 'Why Understanding Tax Matters for Business Owners | ANBI Insights',
  'Mengapa NIB Penting untuk UMKM di Tahun 2026? | ANBI Insights': 'Why an NIB Matters for Small Businesses in 2026 | ANBI Insights',

  /* Navbar */
  'Tentang': 'About',
  'Layanan': 'Services',
  'Klien': 'Clients',
  'Mengapa ANBI': 'Why ANBI',
  'Kontak': 'Contact',
  'Pilih bahasa': 'Choose language',
  'Buka menu': 'Open menu',

  /* Homepage: hero */
  'BUSINESS PARTNER': 'BUSINESS PARTNER',
  'Mitra terpercaya untuk legalitas, perizinan, dan pertumbuhan bisnis Anda.': 'Your trusted partner for business legality, licensing, and growth.',
  'PT Anara Business International membantu pelaku usaha dari UMKM hingga perusahaan internasional mengurus legalitas, kepatuhan, dan administrasi bisnis secara lengkap dalam satu pintu.': 'PT Anara Business International helps businesses, from small enterprises to international companies, handle legality, compliance, and business administration end to end through one partner.',
  'Kenali layanan kami': 'Explore our services',
  'Fondasi yang tertata untuk bisnis yang ingin tumbuh dengan percaya diri.': 'A well-organized foundation for businesses ready to grow with confidence.',
  'Panorama kota Surabaya sebagai latar ANBI Consulting': 'Surabaya city skyline as the backdrop for ANBI Consulting',

  /* Homepage: about */
  'Melampaui sekadar perizinan, membangun fondasi bisnis yang kuat.': 'Beyond licensing: building a strong business foundation.',
  'PT Anara Business International (ANBI Consulting) adalah konsultan bisnis dan perizinan yang berbasis di Jawa Timur. Kami membantu pelaku usaha dari UMKM hingga perusahaan internasional mengurus legalitas, kepatuhan, dan administrasi bisnis secara lengkap dalam satu pintu.': 'PT Anara Business International (ANBI Consulting) is a business and licensing consultancy based in East Java. We help businesses, from small enterprises to international companies, handle legality, compliance, and business administration end to end through one partner.',
  'Fokus Kami': 'Our Focus',
  'Menjadi mitra jangka panjang bagi UMKM dan perusahaan di Indonesia dalam mengurus legalitas dan kepatuhan usaha.': 'To be a long-term partner for small businesses and companies in Indonesia in managing business legality and compliance.',
  'Cara Kami Bekerja': 'How We Work',
  'Pendampingan personal, kesepakatan tertulis yang jelas, transparan, dan pembaruan progres berkala di setiap penugasan.': 'Personal guidance, clear and transparent written agreements, and regular progress updates on every engagement.',
  'Jaringan Mitra': 'Partner Network',
  'Didukung jaringan konsultan dan spesialis mulai dari perizinan industri hingga layanan konsultan profesional lainnya.': 'Backed by a network of consultants and specialists, from industrial licensing to other professional advisory services.',
  'Kantor ANBI Consulting': 'ANBI Consulting office',

  /* Services (homepage summary + services page) */
  'Layanan Kami': 'Our Services',
  'Solusi Satu Pintu untuk Legalitas & Administrasi Bisnis': 'One-Stop Solutions for Business Legality & Administration',
  'Pendirian Perusahaan': 'Company Formation',
  'Perizinan Usaha': 'Business Licensing',
  'Akuntansi & Pajak': 'Accounting & Tax',
  'HR & Payroll': 'HR & Payroll',
  'Layanan Ekspatriat': 'Expatriate Services',
  'Audit dan Kepabeanan': 'Audit and Customs',
  'Konsultasi Bisnis': 'Business Consulting',
  'Legal & Dokumen': 'Legal & Documents',
  'Lihat Semua Layanan': 'View All Services',
  'Lihat detail layanan': 'View service details',

  /* CTA blocks */
  'Mari Bekerja Sama': 'Let’s Work Together',
  'Konsultasikan kebutuhan legalitas dan pengembangan bisnis Anda bersama kami.': 'Talk to us about your legal and business development needs.',
  'Konsultasikan Kebutuhan Anda': 'Discuss Your Needs',

  /* Homepage: clients */
  'Klien Kami': 'Our Clients',
  'Kami Melayani Berbagai Bentuk dan Skala Usaha.': 'We Serve Businesses of Every Form and Size.',
  'UMKM & Usaha Perorangan': 'Small Businesses & Sole Proprietors',
  'Startup & Usaha Rintisan': 'Startups & Early-Stage Ventures',
  'CV & Firma': 'Limited & General Partnerships (CV & Firma)',
  'Perseroan Terbatas (PT)': 'Limited Liability Companies (PT)',
  'Yayasan & Perkumpulan': 'Foundations & Associations',
  'Koperasi': 'Cooperatives',
  'Perusahaan Dagang': 'Trading Companies',
  'Manufaktur & Industri': 'Manufacturing & Industry',
  'Profesional & Ekspatriat': 'Professionals & Expatriates',
  'Client Kami': 'Our Clients',
  'Kami melayani': 'We serve',
  'UMKM': 'small businesses',
  'startup': 'startups',
  'CV dan firma': 'partnerships (CV and firma)',
  'PT': 'limited companies (PT)',
  'yayasan': 'foundations',
  'koperasi': 'cooperatives',
  'perusahaan dagang': 'trading companies',
  'manufaktur': 'manufacturers',
  ', hingga': ', as well as',
  'profesional dan ekspatriat': 'professionals and expatriates',

  /* Homepage: why ANBI */
  'Delapan alasan pelaku usaha memilih ANBI sebagai mitra legalitas mereka.': 'Eight reasons businesses choose ANBI as their legal partner.',
  'Dari pendampingan personal hingga jaringan mitra ahli, berikut yang membedakan cara kerja kami.': 'From personal guidance to our network of expert partners, here is what sets our way of working apart.',
  'Fokus pada Solusi': 'Solution-Focused',
  'Layanan yang dirancang sesuai skala dan anggaran usaha kecil-menengah-tinggi.': 'Services designed to fit the scale and budget of small, medium, and large businesses.',
  'Biaya Transparan': 'Transparent Fees',
  'Penawaran tertulis di awal, tanpa biaya tersembunyi.': 'A written quote up front, with no hidden fees.',
  'Proses Jelas & Terukur': 'Clear & Measurable Process',
  'Tahapan kerja dan estimasi waktu disepakati sejak awal.': 'Work stages and time estimates are agreed from the start.',
  'Pendampingan Personal': 'Personal Guidance',
  'Satu konsultan yang memahami bisnis Anda dari awal sampai selesai.': 'One consultant who understands your business from start to finish.',
  'Jaringan Mitra Ahli': 'Expert Partner Network',
  'Bekerja sama dengan spesialis berpengalaman di tiap bidang perizinan.': 'We work with experienced specialists in every licensing field.',
  'Kepatuhan Terjaga': 'Compliance Assured',
  'Semua pengurusan mengikuti ketentuan dan regulasi yang berlaku.': 'Every filing follows the applicable rules and regulations.',
  'Satu Pintu': 'One Partner',
  'Dari pendirian, perizinan, pajak, hingga SDM: cukup satu mitra.': 'From formation and licensing to tax and HR: one partner is enough.',
  'Dekat dengan Anda': 'Close to You',
  'Berbasis di Jawa Timur, melayani seluruh Indonesia.': 'Based in East Java, serving all of Indonesia.',

  /* Homepage: workflow */
  'Proses Kerja': 'Our Process',
  'Alur Kerja Kami': 'How We Work',
  'Proses yang sederhana, transparan, dan terdokumentasi': 'A simple, transparent, and documented process',
  'Konsultasi Awal': 'Initial Consultation',
  'Kami memahami kebutuhan, kondisi, dan target usaha Anda.': 'We learn your business needs, situation, and goals.',
  'Penawaran & Kesepakatan': 'Proposal & Agreement',
  'Lingkup kerja, biaya, dan estimasi waktu disepakati secara tertulis.': 'Scope, fees, and timeline are agreed in writing.',
  'Pengurusan & Update': 'Processing & Updates',
  'Tim kami mengerjakan penugasan dengan pembaruan progres berkala.': 'Our team carries out the work with regular progress updates.',
  'Serah Terima & Pendampingan': 'Handover & Support',
  'Dokumen diserahkan lengkap, disertai pendampingan pasca-layanan.': 'Documents are handed over complete, with after-service support.',

  /* Homepage: why legality matters */
  'Mengapa Legalitas Usaha Penting': 'Why Business Legality Matters',
  'Nilai yang Anda dapatkan ketika usaha Anda tertib legalitas dan kepatuhan.': 'What you gain when your business is legally sound and compliant.',
  'Akses Pembiayaan': 'Access to Financing',
  'Membuka pintu kredit perbankan, investor, dan program pemerintah.': 'Opens the door to bank credit, investors, and government programs.',
  'Tender & Kemitraan': 'Tenders & Partnerships',
  'Syarat utama mengikuti tender dan bermitra dengan perusahaan besar.': 'A key requirement for joining tenders and partnering with large companies.',
  'Kepercayaan Pelanggan': 'Customer Trust',
  'Usaha berbadan hukum lebih dipercaya pelanggan dan pemasok.': 'Registered legal entities earn more trust from customers and suppliers.',
  'Perlindungan Hukum': 'Legal Protection',
  'Aset pribadi terpisah dari risiko usaha, kontrak lebih kuat.': 'Personal assets are separated from business risk, and contracts are stronger.',
  'Kepatuhan Pajak': 'Tax Compliance',
  'Terhindar dari sanksi dan denda, laporan keuangan lebih rapi.': 'Avoid penalties and fines, with tidier financial reports.',
  'Siap Berkembang': 'Ready to Grow',
  'Fondasi legal yang rapi memudahkan ekspansi dan penambahan cabang.': 'A solid legal foundation makes expansion and new branches easier.',

  /* Footer */
  'PT Anara Business International (ANBI Consulting), konsultan bisnis dan perizinan berbasis di Jawa Timur, melayani UMKM hingga perusahaan internasional.': 'PT Anara Business International (ANBI Consulting), a business and licensing consultancy based in East Java, serving small businesses through to international companies.',
  'Perusahaan': 'Company',
  'Tentang Kami': 'About Us',
  'Sidoarjo, Jawa Timur, Indonesia': 'Sidoarjo, East Java, Indonesia',
  '© 2026 PT Anara Business International. Seluruh hak cipta dilindungi.': '© 2026 PT Anara Business International. All rights reserved.',
  'Jembatan Suramadu': 'Suramadu Bridge',
  'ANBI Consulting di LinkedIn': 'ANBI Consulting on LinkedIn',

  /* WhatsApp button */
  'Chat dengan Kami': 'Chat With Us',
  'Chat dengan ANBI Consulting via WhatsApp': 'Chat with ANBI Consulting on WhatsApp',

  /* Services page */
  'Pendampingan untuk Legalitas dan Operasional Bisnis': 'Support for Business Legality and Operations',
  'Dari mendirikan badan usaha hingga mengelola kepatuhan rutin, ANBI membantu Anda menata kebutuhan administratif, keuangan, SDM, dan dokumen bisnis dalam satu alur kerja yang jelas.': 'From establishing a business entity to managing ongoing compliance, ANBI helps you organize your administrative, financial, HR, and business document needs in one clear workflow.',
  'Jelajahi layanan kami': 'Explore our services',
  'Solusi yang jelas untuk bisnis yang ingin tumbuh dengan fondasi yang tertata.': 'Clear solutions for businesses ready to grow on a well-organized foundation.',
  'Panorama kota Surabaya sebagai latar layanan ANBI Consulting': 'Surabaya city skyline as the backdrop for ANBI Consulting services',
  'Mendirikan badan usaha seperti PT Lokal, PT PMA, CV, maupun Yayasan merupakan langkah krusial untuk membangun fondasi bisnis yang legal dan tepercaya di Indonesia. Kami menyederhanakan penyusunan anggaran dasar bersama notaris, pengesahan legalitas, hingga penerbitan dokumen resmi perusahaan secara cepat dan transparan.': 'Establishing a business entity such as a local company (PT), a foreign investment company (PT PMA), a CV, or a foundation is a crucial step toward a legal and trusted business foundation in Indonesia. We simplify drafting the articles of association with a notary, legal approval, and issuance of official company documents, quickly and transparently.',
  'Pendirian PT Lokal, PT PMA, CV, dan Yayasan': 'Formation of local PTs, PT PMAs, CVs, and foundations',
  'Penyusunan anggaran dasar bersama notaris': 'Drafting articles of association with a notary',
  'Pengurusan akta dan SK Kemenkumham': 'Deeds and Ministry of Law and Human Rights approvals',
  'Penerbitan NPWP Badan dan dokumen resmi': 'Corporate tax ID (NPWP) and official documents',
  'Izin usaha adalah kunci agar operasional bisnis berjalan aman dari sanksi dan memenuhi standar regulasi pemerintah. Kami memfasilitasi pengurusan perizinan teknis dan operasional secara terintegrasi, mulai dari NIB dan Sertifikat Standar hingga izin spesifik sektor.': 'Business permits keep your operations safe from penalties and in line with government regulations. We handle technical and operational licensing in one integrated process, from the NIB and Standard Certificate to sector-specific permits.',
  'Pengurusan Nomor Induk Berusaha (NIB)': 'Business Identification Number (NIB) registration',
  'Sertifikat Standar dan izin sektoral': 'Standard Certificates and sector-specific permits',
  'Persyaratan teknis dan kajian pendukung': 'Technical requirements and supporting studies',
  'PBG, SLF, dan izin lingkungan': 'Building approvals (PBG), certificates of fitness (SLF), and environmental permits',
  'Pencatatan keuangan yang rapi dan kepatuhan perpajakan yang tepat membantu menjaga kesehatan finansial perusahaan. ANBI Consulting menyediakan solusi pembukuan dan manajemen pajak yang disesuaikan dengan skala usaha, akurat, efisien, dan transparan.': 'Tidy financial records and correct tax compliance keep a company financially healthy. ANBI Consulting provides bookkeeping and tax management tailored to the size of your business: accurate, efficient, and transparent.',
  'Cost accounting dan pembukuan': 'Cost accounting and bookkeeping',
  'Penyusunan laporan keuangan': 'Financial statement preparation',
  'Pelaporan PPN serta SPT Masa dan Tahunan': 'VAT reporting and monthly and annual tax returns',
  'Perencanaan pajak (tax planning)': 'Tax planning',
  'Administrasi kepegawaian yang tertata membantu menjaga produktivitas sekaligus mengurangi risiko perselisihan hubungan industrial. Kami menangani pengelolaan SDM secara efisien dan patuh terhadap regulasi ketenagakerjaan.': 'Well-organized personnel administration keeps your team productive and reduces the risk of industrial relations disputes. We manage HR efficiently and in line with employment regulations.',
  'Kalkulasi gaji dan payroll bulanan': 'Salary calculation and monthly payroll',
  'Pemotongan serta pelaporan PPh 21': 'Employee income tax (PPh 21) withholding and reporting',
  'Administrasi BPJS Kesehatan dan Ketenagakerjaan': 'BPJS health and employment insurance administration',
  'Penyusunan Peraturan Perusahaan (PP)': 'Drafting company regulations (PP)',
  'Mempekerjakan tenaga kerja asing membutuhkan proses keimigrasian dan kepatuhan hukum ketenagakerjaan yang ketat. Kami menyediakan pendampingan menyeluruh agar seluruh izin tinggal dan kerja TKA diurus tepat waktu sesuai aturan imigrasi dan kementerian ketenagakerjaan.': 'Hiring foreign workers involves strict immigration procedures and employment law compliance. We provide end-to-end support so every residence and work permit is handled on time, in line with immigration and Ministry of Manpower rules.',
  'Pengurusan RPTKA': 'Foreign worker hiring plans (RPTKA)',
  'Visa kerja dan KITAS': 'Work visas and KITAS',
  'SKTT dan dokumen keimigrasian': 'Temporary residence certificates (SKTT) and immigration documents',
  'Pendampingan kepatuhan TKA': 'Foreign worker compliance support',
  'Audit internal dan peninjauan kepatuhan membantu mengidentifikasi celah operasional serta mencegah risiko sejak dini. Kami memeriksa administrasi, pembukuan, dan legalitas korporasi serta mendampingi audit eksternal melalui jaringan KAP terdaftar.': 'Internal audits and compliance reviews help identify operational gaps and prevent risks early. We review administration, bookkeeping, and corporate legality, and support external audits through our network of registered public accounting firms.',
  'Audit internal dan compliance review': 'Internal audit and compliance review',
  'Pemeriksaan administrasi dan pembukuan': 'Administration and bookkeeping review',
  'Peninjauan legalitas korporasi': 'Corporate legality review',
  'Pendampingan audit eksternal, tender, dan LKPM': 'Support for external audits, tenders, and investment reports (LKPM)',
  'Konsultan Kepabeanan': 'Customs consulting',
  'Pertumbuhan bisnis membutuhkan keputusan strategis yang didukung analisis mendalam dan pemahaman terhadap regulasi serta industri di Indonesia. Kami menjadi mitra diskusi melalui layanan retainer maupun pendampingan ad-hoc dengan rekomendasi yang aplikatif dan sesuai anggaran.': 'Business growth calls for strategic decisions backed by in-depth analysis and an understanding of Indonesian regulations and industries. We act as your sounding board through retainer or ad-hoc engagements, with practical recommendations that fit your budget.',
  'Penataan struktur perusahaan': 'Corporate structuring',
  'Analisis kelayakan dan risiko bisnis': 'Business feasibility and risk analysis',
  'Konsultasi retainer dan ad-hoc': 'Retainer and ad-hoc consulting',
  'Rekomendasi strategi ekspansi': 'Expansion strategy recommendations',
  'Kontrak kerja sama dan dokumen korporasi yang disusun dengan cermat menjadi perlindungan utama bagi keberlangsungan bisnis. Kami menyediakan jasa pembuatan, peninjauan, dan legalisasi dokumen agar setiap klausa melindungi kepentingan bisnis Anda.': 'Carefully drafted agreements and corporate documents are a business’s main protection. We draft, review, and legalize documents so every clause protects your business interests.',
  'Draft dan review perjanjian kerja sama': 'Drafting and reviewing cooperation agreements',
  'Perjanjian khusus dan nominee': 'Special and nominee agreements',
  'Risalah RUPS dan dokumen korporasi': 'Shareholder meeting (RUPS) minutes and corporate documents',
  'Pendaftaran HKI dan Merek Dagang': 'Intellectual property and trademark registration',
  'Alur Kerja yang Jelas untuk Setiap Kebutuhan': 'A Clear Workflow for Every Need',
  'Kami mendengarkan kebutuhan Anda secara mendalam untuk memahami tantangan dan tujuan bisnis Anda.': 'We listen closely to understand your business challenges and goals.',
  'Analisis & Perencanaan': 'Analysis & Planning',
  'Tim kami melakukan analisis menyeluruh dan merancang solusi yang sesuai dengan kebutuhan spesifik Anda.': 'Our team analyzes your situation and designs a solution for your specific needs.',
  'Implementasi': 'Implementation',
  'Kami mengeksekusi strategi dengan profesional dan memastikan setiap detail ditangani dengan baik.': 'We carry out the plan professionally and make sure every detail is handled.',
  'Monitoring & Evaluasi': 'Monitoring & Evaluation',
  'Kami terus memantau hasil dan melakukan evaluasi berkala untuk memastikan kesuksesan jangka panjang.': 'We keep monitoring results and review them regularly for long-term success.',

  /* Blog listing */
  'Insight untuk Membantu Bisnis Anda Bertumbuh.': 'Insights to Help Your Business Grow.',
  'Informasi dan perspektif praktis seputar legalitas, perizinan, pajak, kepatuhan, dan pengembangan bisnis.': 'Practical information and perspectives on legality, licensing, tax, compliance, and business development.',
  'ARTIKEL PILIHAN': 'FEATURED ARTICLE',
  'Baca Artikel →': 'Read Article →',
  'Artikel Terbaru': 'Latest Articles',
  'Wawasan ANBI Consulting': 'Perspectives from ANBI Consulting',
  'Baca Selengkapnya →': 'Read More →',
  'Perlu bantuan untuk bisnis Anda?': 'Need help with your business?',
  'Diskusikan kebutuhan bisnis Anda dengan tim ANBI.': 'Discuss your business needs with the ANBI team.',
  'Diskusikan Kebutuhan Anda': 'Discuss Your Needs',

  /* Blog articles: titles and excerpts (bodies stay in Indonesian) */
  'Pentingnya Memahami Pajak untuk Pelaku Usaha': 'Why Understanding Tax Matters for Business Owners',
  'Memahami kewajiban pajak sejak awal membantu usaha Anda terhindar dari sanksi dan berjalan lebih tertib.': 'Understanding your tax obligations early helps your business avoid penalties and run more smoothly.',
  'Mengapa NIB Penting untuk UMKM di Tahun 2026?': 'Why an NIB Matters for Small Businesses in 2026',
  'NIB (Nomor Induk Berusaha) bukan sekadar formalitas. Ini alasan kenapa UMKM tanpa NIB bisa kehilangan banyak peluang bisnis.': 'An NIB (Business Identification Number) is more than a formality. Here is why small businesses without one can miss out on many opportunities.',

  /* Blog article page */
  'Beranda': 'Home',
  'Breadcrumb': 'Breadcrumb',
  'Tim ANBI Consulting': 'ANBI Consulting Team',
  'BUTUH BANTUAN?': 'NEED HELP?',
  'Diskusikan Sekarang': 'Discuss Now',
  'Butuh bantuan mengurus legalitas usaha?': 'Need help with your business legality?',
  'Konsultasikan kebutuhan bisnis Anda bersama tim ANBI Consulting.': 'Talk to the ANBI Consulting team about your business needs.',
  'Konsultasikan Sekarang': 'Consult Now'
};

/* ---------- Language helpers ---------- */
const LANG_KEY = 'anbi-language';
const TRANSLATED_ATTRS = ['aria-label', 'alt'];
const originalText = new WeakMap();   // text node -> original Indonesian string
const originalAttrs = new WeakMap();  // element -> { attr: original Indonesian value }

const normalize = (s) => s.replace(/\s+/g, ' ').trim();
const toEnglish = (s) => TRANSLATIONS_EN[normalize(s)];
const isExcluded = (el) => !el || ['SCRIPT', 'STYLE'].includes(el.tagName) || el.closest('[data-no-translate]');

function readSavedLanguage() {
  try { return localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'id'; } catch (e) { return 'id'; }
}
function saveLanguage(language) {
  try { localStorage.setItem(LANG_KEY, language); } catch (e) { /* private mode: choice lasts for this page only */ }
}

function applyLanguage(language) {
  const en = language === 'en';
  document.documentElement.lang = en ? 'en' : 'id';

  document.querySelectorAll('.language-option').forEach((button) => {
    const active = button.dataset.language === language;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });

  // Text nodes
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode: (node) => (isExcluded(node.parentElement) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach((node) => {
    if (!originalText.has(node)) {
      if (!node.nodeValue.trim()) return;
      originalText.set(node, node.nodeValue);
    }
    const original = originalText.get(node);
    const translated = en ? toEnglish(original) : null;
    node.nodeValue = translated ? original.replace(original.trim(), translated) : original;
  });

  // Attributes read by screen readers
  document.querySelectorAll(TRANSLATED_ATTRS.map((a) => `[${a}]`).join(',')).forEach((el) => {
    if (isExcluded(el)) return;
    if (!originalAttrs.has(el)) {
      const saved = {};
      TRANSLATED_ATTRS.forEach((a) => { if (el.hasAttribute(a)) saved[a] = el.getAttribute(a); });
      originalAttrs.set(el, saved);
    }
    const saved = originalAttrs.get(el);
    Object.keys(saved).forEach((a) => {
      const translated = en ? toEnglish(saved[a]) : null;
      el.setAttribute(a, translated || saved[a]);
    });
  });

  // Page title
  const title = document.querySelector('title');
  if (title) {
    if (!title.dataset.originalText) title.dataset.originalText = title.textContent.trim();
    const original = title.dataset.originalText;
    title.textContent = (en && toEnglish(original)) || original;
  }

  // Blocks meant for one language only (e.g. "available in Indonesian only" note)
  document.querySelectorAll('[data-lang-only]').forEach((el) => {
    el.hidden = el.dataset.langOnly !== language;
  });
}

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- 1. Sticky navbar shadow on scroll ---------- */
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 12);
    });
  }

  /* ---------- 2. Mobile nav toggle ---------- */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  if (navToggle && navLinks) {
    const setMenu = (open) => {
      navLinks.classList.toggle('open', open);
      navToggle.setAttribute('aria-expanded', String(open));
    };
    navToggle.addEventListener('click', () => {
      const open = !navLinks.classList.contains('open');
      setMenu(open);
      if (open) {
        const first = navLinks.querySelector('a');
        if (first) setTimeout(() => first.focus(), 50);
      }
    });
    navLinks.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => setMenu(false));
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks.classList.contains('open')) {
        setMenu(false);
        navToggle.focus();
      }
    });
  }

  /* ---------- 3. Language toggle (choice is remembered across pages) ---------- */
  document.querySelectorAll('.language-option').forEach((button) => {
    button.addEventListener('click', () => {
      saveLanguage(button.dataset.language);
      applyLanguage(button.dataset.language);
    });
  });
  if (readSavedLanguage() === 'en') applyLanguage('en');

  /* ---------- 4. Reveal sections on scroll ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in'));
  }

});
