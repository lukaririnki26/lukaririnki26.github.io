/*
 * Two languages: Indonesian (the original HTML content) and English (the dictionary below).
 * Indonesian text is read from the page on load, so edit index.html for Indonesian and the EN
 * dictionary in this file for English. Keys missing from the dictionary stay in Indonesian.
 */
(function () {
  var EN = {
    'meta.title': 'Fahmi Ramadhani | Developer',
    'meta.description': 'Portfolio of Fahmi Ramadhani, Developer. ERP, financial platforms, and backends with Laravel, Go, PostgreSQL, and Nuxt.',
    'skip': 'Skip to content',
    'nav.aria': 'Main navigation',
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.skills': 'Skills',
    'nav.projects': 'Projects',
    'nav.experience': 'Experience',
    'nav.contact': 'Contact',
    'lang.aria': 'Choose language',
    'theme.aria': 'Toggle light/dark theme',

    'hero.badge': 'Open to projects &amp; collaboration',
    'hero.title': 'A developer who enjoys <span class="accent">untangling hard problems</span>.',
    'hero.lead': 'Hi, I\'m <strong>Fahmi Ramadhani</strong>, a developer. Over the last five years I have worked on ERP systems, mobile apps, and financial platforms, from Laravel and MySQL to Go microservices, PostgreSQL, and Nuxt. The stuck parts usually land on my desk: slow imports, heavy queries, and bugs that are hard to trace.',
    'hero.cta.projects': 'View projects',
    'hero.cta.cv': 'Download CV (English)',
    'hero.social': 'Social links',
    'kaori.toggle': 'Turn on Kaori mode',
    'kaori.off': 'Kaori mode on · turn off',
    'stack.title': 'Main stack',
    'loc.label': 'Location',
    'loc.region': 'East Java',
    'loc.note': 'On-site or remote',
    'stats.years': 'Years of experience',

    'about.kicker': 'About',
    'about.title': 'Five years, from Laravel to Go microservices.',
    'about.p1': 'I started as a Full-Stack Developer in 2021 with Laravel, Bootstrap, jQuery, and MySQL. Over time I kept getting the heavier parts: slow summary reports, large data imports and exports, and ERP modules that all depend on each other. I also built a mobile app with Flutter along the way.',
    'about.p2': 'Since 2025 most of my time has gone into a large financial platform: from its Laravel version to its new version built on Go microservices and Nuxt, including the import engine, workflows, reporting, and the AI assistant. In between came other projects: a backend API, an admin panel, and a Kafka integration. Outside the code I draw flowcharts, lead modules, and talk to clients directly.',
    'about.photo.alt': 'Fahmi Ramadhani smiling and giving a peace sign in front of an event backdrop',
    'about.photo.cap': 'At a company event in Semarang.',
    'about.v1': '<strong>Communication.</strong> Turning client needs into flowcharts, then into features.',
    'about.v2': '<strong>Leadership.</strong> Owning ERP modules and giving the team technical direction.',
    'about.v3': '<strong>Problem-solving.</strong> I dig into slow imports, heavy queries, and hard-to-trace bugs until the root cause turns up, then check the result against real data.',

    'skills.kicker': 'Skills',
    'skills.title': 'The tools I use every day.',
    'skills.backend.t': 'Backend',
    'skills.backend.d': 'REST and gRPC, microservices with a message queue, and Laravel monoliths that have been running for years.',
    'skills.data.t': 'Databases',
    'skills.data.d': 'Partitioning, indexing, stored procedures, and importing millions of rows without disturbing other users.',
    'skills.fe.t': 'Frontend &amp; Mobile',
    'skills.fe.d': 'Form builders, dashboards, and registration wizards on the web, plus mobile apps with Flutter.',
    'skills.ai.t': 'AI &amp; Tooling',
    'skills.ai.d': 'An in-app chat assistant with RAG, MCP tools for the team, and a Chrome extension.',
    'skills.ops.t': 'DevOps',
    'skills.ops.d': 'Docker Compose, CI that builds images, server deployment, and monitoring for metrics and logs.',
    'skills.qa.t': 'Analysis &amp; Teamwork',
    'skills.qa.d': 'Process flowcharts, requirement discussions with clients, reviews, and a pull-request based Git flow.',

    'projects.kicker': 'Selected Projects',
    'projects.title': 'Things I built on my own, and team projects I worked on.',
    'projects.filter': 'Filter projects',
    'projects.all': 'All',
    'p1.badge': 'Featured',
    'p1.t': 'Low-Code Financial Platform (Semi-Microservice)',
    'p1.d': 'Rebuilt a running financial platform into one low-code app on a semi-microservice Go + Nuxt architecture. Auth, page, report, chart, workflow, and notification builders are unified so teams can compose pages, forms, workflows, reports, charts, and notifications without writing new code.',
    'p1.m1': '<strong>6 builders</strong> in one platform',
    'p1.m2': '<strong>Semi-microservice</strong> Go + Nuxt',
    'p1.m3': '<strong>No code</strong> features via configuration',
    'p2.t': 'Financial Platform (Laravel)',
    'p2.d': 'The version users rely on every day: bulk transactions from Excel, claims and payments, tax calculation, reports, and invoicing. Many changes came straight from user feedback.',
    'p2.m1': '<strong>Claims</strong> &amp; payments',
    'p2.m2': '<strong>Bulk transactions</strong> via Excel',
    'p2.m3': '<strong>Reports</strong> &amp; invoices',
    'p3.t': 'Large-Scale Excel/CSV Import Engine',
    'p3.d': 'Users upload Excel or CSV files of up to about 1 GB. Each column is mapped to its target field through a template, then every row is validated: required fields, formats, allowed values, and duplicates. Rows that fail come back as an Excel file with the reason on each row, so users fix them and upload again. Valid rows are loaded with COPY into a separate table and attached as a partition, so tables in use are never locked.',
    'p3.m1': '<strong>1 million</strong> rows in &lt; 5 min',
    'p3.m2': '<strong>Per-row</strong> validation',
    'p3.m3': '<strong>Excel</strong> report of failed rows',
    'p4.t': 'In-App AI Assistant',
    'p4.d': 'A chat assistant that answers from user guides (RAG) and application data, with per-role access and personal data that is never sent to the model.',
    'p4.m1': '<strong>RAG</strong> with pgvector',
    'p4.m2': '<strong>Per-role</strong> access',
    'p4.m3': '<strong>Personal data</strong> filtered out',
    'p5.t': 'ERP Modules, Reports, and a Mobile App',
    'p5.d': 'ERP module development for clients, including as project leader. Summary reports were sped up with MongoDB, large exports and imports moved to Python Flask with a queue, and a mobile app was built with Flutter on top of a Laravel API.',
    'p6.d': 'A Chrome extension that fills forms with realistic test data. Fields are recognised from autocomplete hints, ARIA labels, and nearby text; it works with React, Vue, Angular, PrimeVue, and MUI, with Indonesian (NIK, NPWP, phone numbers) and English data.',
    'p6.shot': 'A registration form filled in automatically by Smart Filler with synthetic data',
    'link.discuss': 'Let\'s talk →',
    'link.github': 'View on GitHub →',
    'link.cws': 'Install from the Chrome Web Store →',

    'exp.kicker': 'Experience',
    'exp.title': 'Five years of owning the hard parts.',
    'exp.0.when': 'Aug 2025 – Nov 2026',
    'exp.0.t': 'Backend Developer (Contract) · <span>PT Dynamic Talenta Navigator</span>',
    'exp.0.d': '<strong>Semarang, on-site</strong> — core backend for a large financial platform: from its Laravel monolith to a low-code semi-microservice rebuild on Go + Nuxt, including a ~1 GB import engine and an in-app AI assistant.',
    'exp.0.a': 'Helped rebuild the financial platform from a Laravel monolith into a low-code app on a semi-microservice Go + Nuxt architecture; unified auth, page, report, chart, workflow, and notification builders so features are configurable without writing new code.',
    'exp.0.b': 'Built an Excel/CSV import engine (Go, PostgreSQL, MinIO, 2PC) for ~1 GB files: template-based column mapping, per-row validation, an Excel report of failed rows, and COPY into a separate partition — <strong>1 million rows in under 5 minutes</strong> without locking production tables.',
    'exp.0.c': 'Built an in-app AI assistant (RAG + pgvector, function calling) with role-based access and PII filtering, so sensitive data never reaches the model.',
    'exp.0.g': 'Built a REST API with Hono (Deno) + Supabase with email/OAuth login, OTP, and CI/CD; developed a Nuxt + Firebase admin panel for a client app.',
    'exp.0.e': 'Integrated Kafka (producer & consumer) into a Laravel backend, then set up Docker deployment, GitHub Actions CI, and Grafana/Prometheus/Loki observability across several servers.',
    'exp.f.when': 'Jul 2025 – Aug 2025',
    'exp.f.t': 'Backend Developer (Freelance) · <span>PT Dynamic Talenta Navigator</span>',
    'exp.f.d': '<strong>Remote</strong> — short-term engagement to ship Laravel API features for a financial platform with an Angular frontend.',
    'exp.1.when': 'Sep 2023 – Feb 2025',
    'exp.1.d': '<strong>Bali &amp; Jakarta</strong> — owned several ERP modules from client requirements to release while leading the team as project leader.',
    'exp.1.a': 'Led ERP modules end-to-end: turned client requirements into process flowcharts and gave the team technical direction as project leader.',
    'exp.1.b': 'Sped up summary reports with MongoDB and moved large imports/exports to Python Flask + a job queue, so heavy jobs no longer tie up the main application.',
    'exp.1.c': 'Developed and optimized ERP modules and integrated new features safely into the running system.',
    'exp.1.e': 'Built a Flutter mobile app on a Laravel API, extending the product from web to mobile.',
    'exp.2.when': 'Jun 2021 – Sep 2023',
    'exp.2.d': '<strong>Bandung &amp; Banten</strong> — full-stack foundation: shipped responsive client web apps with Laravel, Bootstrap, jQuery, and MySQL, talking directly to users.',
    'exp.2.a': 'Added and updated features in live web systems, keeping performance and layout responsive.',
    'exp.2.b': 'Worked directly with clients to translate needs into features, then iterated quickly through a Git workflow.',
    'exp.2.c': 'Collaborated with the team through Git to keep the codebase tidy and maintainable.',
    'exp.3.when': 'Oct 2019 – Mar 2020',
    'exp.3.t': 'Desktop Programmer (Internship) · <span>VEDC Malang</span>',
    'exp.3.d': 'Built a Delphi desktop app to help civil servants work more efficiently and supported user training sessions.',
    'edu.title': 'Education',
    'exp.4.d': '· Vocational high school, Software Engineering, Pasuruan, East Java',

    'contact.kicker': 'Contact',
    'contact.title': 'Want to talk about work?',
    'contact.p': 'I am open to full-time roles as well as freelance projects, on-site or remote. Email is the fastest way to reach me; I usually reply the same day.',
    'contact.cv': 'Download PDF (English)',
    'contact.cv.id': 'Download PDF (Indonesian)',
    'contact.loc': 'Location',
    'contact.locv': 'Pasuruan, East Java · open to remote',
    'contact.copy': 'Copy',

    'footer.top': 'Back to top ↑',

    // Dynamic strings used by main.js
    'js.menu.open': 'Open menu',
    'js.menu.close': 'Close menu',
    'js.copy.ok': 'Copied',
    'js.copy.manual': 'Copy manually: '
  };

  var ID_DYNAMIC = {
    'js.menu.open': 'Buka menu',
    'js.menu.close': 'Tutup menu',
    'js.copy.ok': 'Tersalin',
    'js.copy.manual': 'Salin manual: '
  };

  var root = document.documentElement;
  var ID = {};
  var listeners = [];

  // Capture the Indonesian text from the page once, before it is replaced.
  document.querySelectorAll('[data-i18n]').forEach(function (el) {
    ID[el.getAttribute('data-i18n')] = el.innerHTML;
  });
  document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
    el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
      var p = pair.split(':');
      if (p.length === 2) ID[p[1].trim()] = el.getAttribute(p[0].trim());
    });
  });
  Object.keys(ID_DYNAMIC).forEach(function (k) { ID[k] = ID_DYNAMIC[k]; });

  var lang = root.getAttribute('data-lang') === 'en' ? 'en' : 'id';

  function t(key) {
    var dict = lang === 'en' ? EN : ID;
    return dict[key] != null ? dict[key] : ID[key];
  }

  function apply() {
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var v = t(el.getAttribute('data-i18n'));
      if (v != null && el.innerHTML !== v) el.innerHTML = v;
    });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var p = pair.split(':');
        if (p.length !== 2) return;
        var v = t(p[1].trim());
        if (v != null) el.setAttribute(p[0].trim(), v);
      });
    });
    root.setAttribute('lang', lang);
    root.setAttribute('data-lang', lang);
    document.querySelectorAll('[data-lang-btn]').forEach(function (b) {
      var on = b.getAttribute('data-lang-btn') === lang;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    root.classList.remove('i18n-pending');
    listeners.forEach(function (fn) { fn(lang); });
  }

  function setLang(next) {
    if (next !== 'id' && next !== 'en') return;
    lang = next;
    try { localStorage.setItem('lang', next); } catch (e) {}
    apply();
  }

  document.querySelectorAll('[data-lang-btn]').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-lang-btn')); });
  });

  window.i18n = {
    t: t,
    lang: function () { return lang; },
    set: setLang,
    onChange: function (fn) { listeners.push(fn); }
  };

  apply();
})();
