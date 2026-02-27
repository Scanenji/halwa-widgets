/* Centro Halwa — Widget JS v1.0 */
/* https://halwaduo.com */
/* Caricato via CDN — nessun limite Squarespace */

(function () {
  'use strict';

  // =============================================
  // SVG ICONS
  // =============================================

  var ICONS = {
    whatsapp: '<svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>',
    star: '<svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>',
    google: '<svg viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>',
    arrowLeft: '<svg viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/></svg>',
    arrowRight: '<svg viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>',
    globe: '<svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>'
  };

  // =============================================
  // UTILITY FUNCTIONS
  // =============================================

  function createEl(tag, className, innerHTML) {
    var el = document.createElement(tag);
    if (className) el.className = className;
    if (innerHTML) el.innerHTML = innerHTML;
    return el;
  }

  function generateStars(count) {
    var html = '';
    for (var i = 0; i < count; i++) html += ICONS.star;
    return html;
  }

  // =============================================
  // 1. WHATSAPP CHAT BUTTON (globale)
  // =============================================

  var WA_CONFIG = {
    phone: '393701198393',
    message: 'Ciao! Vorrei informazioni sui corsi',
    tooltip: 'Chatta con noi',
    delay: 2000
  };

  function initWhatsApp() {
    if (document.querySelector('.halwa-wa-button')) return;
    var link = document.createElement('a');
    link.href = 'https://wa.me/' + WA_CONFIG.phone + '?text=' + encodeURIComponent(WA_CONFIG.message);
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.className = 'halwa-wa-button';
    link.setAttribute('aria-label', 'Contattaci su WhatsApp');
    link.style.opacity = '0';
    link.style.transition = 'opacity 0.5s ease';
    link.innerHTML =
      '<span class="halwa-wa-button__tooltip">' + WA_CONFIG.tooltip + '</span>' +
      '<span class="halwa-wa-button__icon">' + ICONS.whatsapp + '</span>';
    document.body.appendChild(link);
    setTimeout(function () { link.style.opacity = '1'; }, WA_CONFIG.delay);
  }

  // =============================================
  // 2. GOOGLE REVIEWS CAROUSEL
  // =============================================

  var REVIEWS_CONFIG = {
    placeUrl: 'https://g.page/r/CXKPHzKhbO5EEBM/review',
    averageRating: 5.0,
    totalReviews: 48,
    reviews: [
      { name: 'Marco R.', rating: 5, text: "Esperienza incredibile! Il workshop Wim Hof con Federico \u00e8 stato trasformativo. La respirazione e il bagno nel ghiaccio hanno cambiato il mio approccio allo stress.", date: '2 settimane fa' },
      { name: 'Giulia F.', rating: 5, text: "Il weekend in Valtellina \u00e8 stata una delle esperienze pi\u00f9 belle della mia vita. Federico e Marta sono professionali e appassionati.", date: '1 mese fa' },
      { name: 'Sara M.', rating: 5, text: "Yoga con Marta \u00e8 un'oasi di pace. La combinazione con il bagno sonoro \u00e8 magica. Lo consiglio a chiunque cerchi un momento di vera rilassatezza.", date: '1 mese fa' },
      { name: 'Luca T.', rating: 5, text: "Il corso di Handpan mi ha aperto un mondo. Federico \u00e8 un insegnante paziente e preparato. Ho anche acquistato il mio primo handpan dal loro store!", date: '2 mesi fa' },
      { name: 'Alessia P.', rating: 5, text: "Incredibile il bagno sonoro con le campane tibetane! Un'esperienza sensoriale unica. Torner\u00f2 sicuramente per provare anche il Wim Hof.", date: '2 mesi fa' },
      { name: 'Matteo B.', rating: 5, text: "\u00c8 stata una bellissima esperienza. Sfidante, ma anche rilassante, divertente. Il gruppo era fantastico e gli istruttori al top.", date: '3 mesi fa' },
      { name: 'Elena V.', rating: 5, text: "Un weekend che mi ha smosso profondamente. La combinazione di freddo, respirazione e natura in montagna \u00e8 qualcosa di indescrivibile.", date: '3 mesi fa' },
      { name: 'Andrea D.', rating: 5, text: "Ho partecipato al workshop Wim Hof a Roma. Consigliatissimo! Federico spiega benissimo la teoria e la pratica \u00e8 guidata con cura.", date: '4 mesi fa' },
      { name: 'Francesca L.', rating: 5, text: "Le lezioni di Hatha Yoga con Marta sono perfette. Attenzione a ogni allievo, atmosfera accogliente. Il centro \u00e8 bellissimo.", date: '4 mesi fa' }
    ]
  };

  function initReviews() {
    var container = document.getElementById('halwa-reviews');
    if (!container || container.hasChildNodes()) return;

    var currentIndex = 0;
    function getCardsPerView() {
      if (window.innerWidth <= 600) return 1;
      if (window.innerWidth <= 900) return 2;
      return 3;
    }
    var cardsPerView = getCardsPerView();
    var maxIndex = Math.max(0, REVIEWS_CONFIG.reviews.length - cardsPerView);
    var autoplayTimer;

    var header = createEl('div', 'halwa-reviews__header');
    header.innerHTML =
      '<div class="halwa-reviews__badge">' +
      '<div class="halwa-reviews__badge-icon">' + ICONS.google + '</div>' +
      '<div class="halwa-reviews__badge-info">' +
      '<div class="halwa-reviews__badge-score">' + REVIEWS_CONFIG.averageRating.toFixed(1) + '</div>' +
      '<div class="halwa-reviews__badge-stars">' + generateStars(5) + '</div>' +
      '<div class="halwa-reviews__badge-count">' + REVIEWS_CONFIG.totalReviews + ' recensioni su Google</div>' +
      '</div></div>';

    var trackWrapper = createEl('div', 'halwa-reviews__track-wrapper');
    var track = createEl('div', 'halwa-reviews__track');
    REVIEWS_CONFIG.reviews.forEach(function (review) {
      var card = createEl('div', 'halwa-reviews__card');
      card.innerHTML =
        '<div class="halwa-reviews__card-header">' +
        '<div class="halwa-reviews__card-avatar">' + review.name.charAt(0) + '</div>' +
        '<div><div class="halwa-reviews__card-name">' + review.name + '</div>' +
        '<div class="halwa-reviews__card-date">' + review.date + '</div></div></div>' +
        '<div class="halwa-reviews__card-stars">' + generateStars(review.rating) + '</div>' +
        '<div class="halwa-reviews__card-text">' + review.text + '</div>' +
        '<div class="halwa-reviews__card-google">' + ICONS.google + ' Recensione Google</div>';
      track.appendChild(card);
    });

    var prevBtn = createEl('button', 'halwa-reviews__arrow halwa-reviews__arrow--prev', ICONS.arrowLeft);
    var nextBtn = createEl('button', 'halwa-reviews__arrow halwa-reviews__arrow--next', ICONS.arrowRight);
    trackWrapper.appendChild(track);
    trackWrapper.appendChild(prevBtn);
    trackWrapper.appendChild(nextBtn);

    var dotsContainer = createEl('div', 'halwa-reviews__dots');
    for (var i = 0; i <= maxIndex; i++) {
      var dot = createEl('button', 'halwa-reviews__dot' + (i === 0 ? ' halwa-reviews__dot--active' : ''));
      dot.dataset.index = i;
      dotsContainer.appendChild(dot);
    }

    var cta = createEl('div', 'halwa-reviews__cta');
    cta.innerHTML = '<a href="' + REVIEWS_CONFIG.placeUrl + '" target="_blank" rel="noopener">Lascia una Recensione</a>';

    container.classList.add('halwa-reviews');
    container.appendChild(header);
    container.appendChild(trackWrapper);
    container.appendChild(dotsContainer);
    container.appendChild(cta);

    function updateSlide() {
      var cardWidth = track.children[0].offsetWidth + 20;
      track.style.transform = 'translateX(-' + (currentIndex * cardWidth) + 'px)';
      dotsContainer.querySelectorAll('.halwa-reviews__dot').forEach(function (d, idx) {
        d.classList.toggle('halwa-reviews__dot--active', idx === currentIndex);
      });
    }

    prevBtn.onclick = function () { currentIndex = Math.max(0, currentIndex - 1); updateSlide(); resetAutoplay(); };
    nextBtn.onclick = function () { currentIndex = Math.min(maxIndex, currentIndex + 1); updateSlide(); resetAutoplay(); };
    dotsContainer.onclick = function (e) {
      var d = e.target.closest('.halwa-reviews__dot');
      if (d) { currentIndex = parseInt(d.dataset.index); updateSlide(); resetAutoplay(); }
    };

    function startAutoplay() { autoplayTimer = setInterval(function () { currentIndex = currentIndex >= maxIndex ? 0 : currentIndex + 1; updateSlide(); }, 5000); }
    function resetAutoplay() { clearInterval(autoplayTimer); startAutoplay(); }
    trackWrapper.onmouseenter = function () { clearInterval(autoplayTimer); };
    trackWrapper.onmouseleave = startAutoplay;

    var touchStartX = 0;
    trackWrapper.addEventListener('touchstart', function (e) { touchStartX = e.changedTouches[0].screenX; clearInterval(autoplayTimer); }, { passive: true });
    trackWrapper.addEventListener('touchend', function (e) {
      var diff = touchStartX - e.changedTouches[0].screenX;
      if (Math.abs(diff) > 50) { if (diff > 0 && currentIndex < maxIndex) currentIndex++; if (diff < 0 && currentIndex > 0) currentIndex--; updateSlide(); }
      startAutoplay();
    }, { passive: true });

    window.addEventListener('resize', function () {
      cardsPerView = getCardsPerView();
      maxIndex = Math.max(0, REVIEWS_CONFIG.reviews.length - cardsPerView);
      if (currentIndex > maxIndex) currentIndex = maxIndex;
      updateSlide();
      dotsContainer.innerHTML = '';
      for (var j = 0; j <= maxIndex; j++) {
        var nd = createEl('button', 'halwa-reviews__dot' + (j === currentIndex ? ' halwa-reviews__dot--active' : ''));
        nd.dataset.index = j;
        dotsContainer.appendChild(nd);
      }
    });

    startAutoplay();
  }

  // =============================================
  // 3. TESTIMONIALS SLIDER
  // =============================================

  var TESTIMONIALS_DATA = {
    weekend: [
      { text: "Un weekend che mi ha smosso profondamente. La combinazione di freddo, respirazione e natura in montagna \u00e8 qualcosa di indescrivibile. Torner\u00f2 sicuramente.", author: "Elena V.", event: "Weekend Wim Hof \u2014 Valtellina", rating: 5 },
      { text: "\u00c8 stata una bellissima esperienza. Sfidante, ma anche rilassante, divertente. Il gruppo era fantastico e gli istruttori incredibilmente preparati.", author: "Matteo B.", event: "Weekend Wim Hof \u2014 Lagdei", rating: 5 },
      { text: "Mi sono regalata questo weekend e non potevo fare scelta migliore. Federico e Marta creano un ambiente sicuro dove superare i propri limiti.", author: "Carlotta P.", event: "Weekend Wim Hof \u2014 Valtellina", rating: 5 },
      { text: "Il bagno nel torrente gelato \u00e8 stato il momento pi\u00f9 potente della mia vita. E la sera con l'handpan davanti al fuoco... magia pura.", author: "Alessandro R.", event: "Weekend Wim Hof \u2014 Val Masino", rating: 5 },
      { text: "Ho partecipato con mia moglie ed entrambi siamo tornati cambiati. La respirazione, il freddo, la meditazione: tutto perfettamente bilanciato.", author: "Marco D.", event: "Weekend Wim Hof \u2014 Valtellina", rating: 5 }
    ],
    fundamentals: [
      { text: "Il corso base \u00e8 perfetto per iniziare. Federico spiega la teoria in modo chiaro e la pratica \u00e8 guidata passo passo. Dopo 5 ore ti senti un'altra persona.", author: "Sara M.", event: "Corso Base Wim Hof \u2014 Roma", rating: 5 },
      { text: "Non pensavo di riuscire a fare il bagno nel ghiaccio, ma con la respirazione guidata \u00e8 stato naturale. Un'esperienza che consiglio a tutti.", author: "Luca F.", event: "Corso Base Wim Hof \u2014 Milano", rating: 5 },
      { text: "Avevo letto molto sul Metodo Wim Hof ma praticarlo dal vivo \u00e8 tutta un'altra cosa. Federico \u00e8 un istruttore eccezionale, paziente e motivante.", author: "Giulia T.", event: "Corso Base Wim Hof \u2014 Empoli", rating: 5 },
      { text: "Soffro di ansia da anni e dopo il corso ho iniziato a fare la respirazione ogni mattina. I risultati sono incredibili. Grazie Centro Halwa!", author: "Andrea B.", event: "Corso Base Wim Hof \u2014 Roma", rating: 5 }
    ]
  };

  function initTestimonials() {
    var containers = document.querySelectorAll('.halwa-testimonials[data-set]');
    if (!containers.length) return;

    containers.forEach(function (container) {
      if (container.hasChildNodes()) return;
      var setName = container.dataset.set;
      var slides = TESTIMONIALS_DATA[setName];
      if (!slides || !slides.length) return;

      var currentSlide = 0;
      var autoTimer;

      var wrapper = createEl('div', 'halwa-testimonials__slide-wrapper');
      var track = createEl('div', 'halwa-testimonials__track');
      slides.forEach(function (slide) {
        var slideEl = createEl('div', 'halwa-testimonials__slide');
        slideEl.innerHTML =
          '<div class="halwa-testimonials__quote-icon">\u201C</div>' +
          '<div class="halwa-testimonials__stars">' + generateStars(slide.rating) + '</div>' +
          '<div class="halwa-testimonials__text">' + slide.text + '</div>' +
          '<div class="halwa-testimonials__author">' + slide.author + '</div>' +
          '<div class="halwa-testimonials__event">' + slide.event + '</div>';
        track.appendChild(slideEl);
      });
      wrapper.appendChild(track);

      var prevBtn = createEl('button', 'halwa-testimonials__arrow halwa-testimonials__arrow--prev', ICONS.arrowLeft);
      var nextBtn = createEl('button', 'halwa-testimonials__arrow halwa-testimonials__arrow--next', ICONS.arrowRight);
      var dots = createEl('div', 'halwa-testimonials__dots');
      slides.forEach(function (_, idx) {
        var dot = createEl('button', 'halwa-testimonials__dot' + (idx === 0 ? ' halwa-testimonials__dot--active' : ''));
        dot.dataset.index = idx;
        dots.appendChild(dot);
      });

      container.appendChild(wrapper);
      container.appendChild(prevBtn);
      container.appendChild(nextBtn);
      container.appendChild(dots);

      function goTo(idx) {
        currentSlide = idx;
        track.style.transform = 'translateX(-' + (currentSlide * 100) + '%)';
        dots.querySelectorAll('.halwa-testimonials__dot').forEach(function (d, i) {
          d.classList.toggle('halwa-testimonials__dot--active', i === currentSlide);
        });
      }

      prevBtn.onclick = function () { goTo(currentSlide <= 0 ? slides.length - 1 : currentSlide - 1); resetAuto(); };
      nextBtn.onclick = function () { goTo(currentSlide >= slides.length - 1 ? 0 : currentSlide + 1); resetAuto(); };
      dots.onclick = function (e) { var d = e.target.closest('.halwa-testimonials__dot'); if (d) { goTo(parseInt(d.dataset.index)); resetAuto(); } };

      var startX = 0;
      wrapper.addEventListener('touchstart', function (e) { startX = e.changedTouches[0].screenX; clearInterval(autoTimer); }, { passive: true });
      wrapper.addEventListener('touchend', function (e) {
        var diff = startX - e.changedTouches[0].screenX;
        if (Math.abs(diff) > 50) { if (diff > 0) goTo(currentSlide >= slides.length - 1 ? 0 : currentSlide + 1); else goTo(currentSlide <= 0 ? slides.length - 1 : currentSlide - 1); }
        startAuto();
      }, { passive: true });

      function startAuto() { autoTimer = setInterval(function () { goTo(currentSlide >= slides.length - 1 ? 0 : currentSlide + 1); }, 5000); }
      function resetAuto() { clearInterval(autoTimer); startAuto(); }
      wrapper.onmouseenter = function () { clearInterval(autoTimer); };
      wrapper.onmouseleave = startAuto;
      startAuto();
    });
  }

  // =============================================
  // 4. COUNTDOWN TIMER
  // =============================================

  function initCountdowns() {
    var timers = document.querySelectorAll('.halwa-countdown[data-target]');
    if (!timers.length) return;

    timers.forEach(function (container) {
      if (container.hasChildNodes()) return;
      var targetDate = new Date(container.dataset.target).getTime();
      var label = container.dataset.label || '';
      var link = container.dataset.link || '';
      var ctaText = container.dataset.cta || 'Prenota Ora';

      container.innerHTML =
        (label ? '<div class="halwa-countdown__label">' + label + '</div>' : '') +
        '<div class="halwa-countdown__timer">' +
        '<div class="halwa-countdown__unit"><span class="halwa-countdown__number" data-unit="days">00</span><span class="halwa-countdown__name">Giorni</span></div>' +
        '<span class="halwa-countdown__separator">:</span>' +
        '<div class="halwa-countdown__unit"><span class="halwa-countdown__number" data-unit="hours">00</span><span class="halwa-countdown__name">Ore</span></div>' +
        '<span class="halwa-countdown__separator">:</span>' +
        '<div class="halwa-countdown__unit"><span class="halwa-countdown__number" data-unit="minutes">00</span><span class="halwa-countdown__name">Minuti</span></div>' +
        '<span class="halwa-countdown__separator">:</span>' +
        '<div class="halwa-countdown__unit"><span class="halwa-countdown__number" data-unit="seconds">00</span><span class="halwa-countdown__name">Secondi</span></div>' +
        '</div>' +
        (link ? '<div class="halwa-countdown__cta"><a href="' + link + '">' + ctaText + '</a></div>' : '');

      var daysEl = container.querySelector('[data-unit="days"]');
      var hoursEl = container.querySelector('[data-unit="hours"]');
      var minutesEl = container.querySelector('[data-unit="minutes"]');
      var secondsEl = container.querySelector('[data-unit="seconds"]');

      function update() {
        var diff = targetDate - Date.now();
        if (diff <= 0) {
          container.classList.add('halwa-countdown--ended');
          container.querySelector('.halwa-countdown__timer').innerHTML = '<span class="halwa-countdown__ended-msg">Evento in corso!</span>';
          return;
        }
        var d = Math.floor(diff / 864e5);
        var h = Math.floor(diff % 864e5 / 36e5);
        var m = Math.floor(diff % 36e5 / 6e4);
        var s = Math.floor(diff % 6e4 / 1e3);
        daysEl.textContent = d < 10 ? '0' + d : d;
        hoursEl.textContent = h < 10 ? '0' + h : h;
        minutesEl.textContent = m < 10 ? '0' + m : m;
        secondsEl.textContent = s < 10 ? '0' + s : s;
      }
      update();
      setInterval(update, 1000);
    });
  }

  // =============================================
  // 5. WEBSITE TRANSLATOR
  // =============================================

  var TRANSLATOR_LANGUAGES = [
    { code: 'it', name: 'Italiano', flag: '\uD83C\uDDEE\uD83C\uDDF9' },
    { code: 'en', name: 'English', flag: '\uD83C\uDDEC\uD83C\uDDE7' },
    { code: 'de', name: 'Deutsch', flag: '\uD83C\uDDE9\uD83C\uDDEA' },
    { code: 'fr', name: 'Fran\u00e7ais', flag: '\uD83C\uDDEB\uD83C\uDDF7' },
    { code: 'es', name: 'Espa\u00f1ol', flag: '\uD83C\uDDEA\uD83C\uDDF8' }
  ];

  function initTranslator() {
    var container = document.getElementById('halwa-translator');
    if (!container || container.hasChildNodes()) return;

    container.classList.add('halwa-translator');
    var toggle = createEl('button', 'halwa-translator__toggle');
    toggle.innerHTML = ICONS.globe + ' <span>IT</span>';
    var dropdown = createEl('div', 'halwa-translator__dropdown');
    TRANSLATOR_LANGUAGES.forEach(function (lang) {
      var option = createEl('button', 'halwa-translator__option' + (lang.code === 'it' ? ' halwa-translator__option--active' : ''));
      option.innerHTML = '<span class="halwa-translator__flag">' + lang.flag + '</span> ' + lang.name;
      option.dataset.lang = lang.code;
      dropdown.appendChild(option);
    });
    container.appendChild(toggle);
    container.appendChild(dropdown);

    toggle.onclick = function (e) { e.stopPropagation(); dropdown.classList.toggle('halwa-translator__dropdown--open'); };
    document.addEventListener('click', function () { dropdown.classList.remove('halwa-translator__dropdown--open'); });
    dropdown.addEventListener('click', function (e) {
      e.stopPropagation();
      var option = e.target.closest('.halwa-translator__option');
      if (!option) return;
      var langCode = option.dataset.lang;
      dropdown.querySelectorAll('.halwa-translator__option').forEach(function (o) { o.classList.remove('halwa-translator__option--active'); });
      option.classList.add('halwa-translator__option--active');
      toggle.querySelector('span').textContent = langCode.toUpperCase();
      var combo = document.querySelector('.goog-te-combo');
      if (combo) { combo.value = langCode === 'it' ? '' : langCode; combo.dispatchEvent(new Event('change')); }
      dropdown.classList.remove('halwa-translator__dropdown--open');
    });

    var gtDiv = document.createElement('div');
    gtDiv.id = 'google_translate_element';
    gtDiv.style.display = 'none';
    document.body.appendChild(gtDiv);
    window.googleTranslateElementInit = function () {
      new google.translate.TranslateElement({
        pageLanguage: 'it',
        includedLanguages: TRANSLATOR_LANGUAGES.map(function (l) { return l.code; }).join(','),
        layout: google.translate.TranslateElement.InlineLayout.SIMPLE,
        autoDisplay: false
      }, 'google_translate_element');
    };
    var script = document.createElement('script');
    script.src = '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    script.async = true;
    document.body.appendChild(script);
  }

  // =============================================
  // INIT — Inizializzazione ultra-robusta
  // =============================================

  var initialized = false;

  function init() {
    if (initialized) return;

    try { initWhatsApp(); } catch (e) { console.error('[Halwa] WhatsApp error:', e); }
    try { initReviews(); } catch (e) { console.error('[Halwa] Reviews error:', e); }
    try { initTestimonials(); } catch (e) { console.error('[Halwa] Testimonials error:', e); }
    try { initCountdowns(); } catch (e) { console.error('[Halwa] Countdown error:', e); }
    try { initTranslator(); } catch (e) { console.error('[Halwa] Translator error:', e); }

    var hasWA = document.querySelector('.halwa-wa-button');
    var reviewsEl = document.getElementById('halwa-reviews');
    var hasReviews = reviewsEl && reviewsEl.hasChildNodes();
    var hasTestimonials = document.querySelector('.halwa-testimonials[data-set] > *');
    var hasCountdown = document.querySelector('.halwa-countdown[data-target] > *');

    if (hasReviews || hasTestimonials || hasCountdown || hasWA) {
      initialized = true;
      console.log('[Halwa Widgets] OK');
    }
  }

  // Strategy 1: DOMContentLoaded
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Strategy 2: Retry (Squarespace lazy loading)
  setTimeout(init, 1000);
  setTimeout(init, 3000);
  setTimeout(init, 6000);

  // Strategy 3: MutationObserver
  if (typeof MutationObserver !== 'undefined') {
    var observer = new MutationObserver(function () {
      if (initialized) { observer.disconnect(); return; }
      var hasTarget = document.getElementById('halwa-reviews') ||
                      document.querySelector('.halwa-testimonials[data-set]') ||
                      document.querySelector('.halwa-countdown[data-target]');
      if (hasTarget) init();
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
    setTimeout(function () { observer.disconnect(); }, 30000);
  }

  // Strategy 4: Squarespace AJAX navigation
  window.addEventListener('popstate', function () {
    initialized = false;
    setTimeout(init, 500);
  });

})();
