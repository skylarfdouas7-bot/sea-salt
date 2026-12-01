/* Sea Salt Guesthouse — sample site. Plain JS, no build step. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var root = document.documentElement;
  var LITE = root.classList.contains('lite');
  var IMG = 'assets/img/';
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var smooth = function (a, b, v) { var t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

  /* ---------- data (one source for every price on the page) ---------- */
  var ROOMS = [
    { id: 'garden', name: 'Garden Double', count: 2, from: 38, high: 45, max: 2, stairs: 0,
      feel: 'Breakfast steps from your door, under the frangipani tree.',
      chips: ['22 m²', '1 queen bed', 'Up to 2 guests', 'Garden view', 'Air conditioning'],
      bathShort: 'Rain shower, hot water, low 10 cm step', stairsShort: 'Ground floor, no steps from the car park',
      facts: [['Size', '22 m²'], ['Bed', '1 queen (160 cm)'], ['Guests', 'Up to 2'], ['Cooling', 'Air conditioning + ceiling fan'], ['View', 'Garden'], ['Bathroom', 'Rain shower, hot water, low 10 cm shower step, no bathtub'], ['Floor', 'Ground floor, no steps from the car park'], ['In the room', 'Mosquito net, safe, small fridge, kettle, tea and coffee, desk']],
      photos: [['11-garden-room', 'Garden Double from the door corner: queen bed, mosquito net, teak desk'], ['12-garden-bed', 'Garden Double bed with frangipani flowers on the pillow'], ['13-garden-bath', 'Garden Double bathroom: rain shower with a low step, teak counter', 1], ['14-garden-door', 'View from the Garden Double door to the patio, garden and pool', 1]] },
    { id: 'sea', name: 'Sea View Double', count: 2, from: 55, high: 65, max: 2, stairs: 14,
      feel: 'Wake up to the fishing boats heading out.',
      chips: ['26 m² + balcony', '1 king bed', 'Up to 2 guests', 'Sea view', 'Air conditioning'],
      bathShort: 'Rain shower, hot water, no step', stairsShort: 'First floor, 14 steps, no lift',
      facts: [['Size', '26 m² + 5 m² private balcony'], ['Bed', '1 king (180 cm)'], ['Guests', 'Up to 2'], ['Cooling', 'Air conditioning + ceiling fan'], ['View', 'Sea, from the balcony'], ['Bathroom', 'Rain shower, hot water, no step'], ['Floor', 'First floor, 14 steps, no lift'], ['In the room', 'Everything in the Garden Double, plus a hairdryer and 2 sun loungers on the balcony']],
      photos: [['15-seaview-room', 'Sea View Double from the corner, glass doors open to the balcony and the sea'], ['16-seaview-balcony', 'Private balcony with two teak sun loungers and the ocean beyond'], ['17-seaview-bath', 'Sea View Double bathroom: rain shower, teak vanity, hairdryer', 1], ['18-seaview-bed', 'King bed with a towel elephant and a frangipani flower']] },
    { id: 'family', name: 'Family Room', count: 1, from: 72, high: 85, max: 4, stairs: 1,
      feel: 'Room for everyone, and the pool right outside.',
      chips: ['34 m²', '1 queen + 2 singles', 'Up to 4 guests', 'Garden & pool view', 'Air conditioning'],
      bathShort: 'Walk-in shower, hot water, step stool for kids', stairsShort: 'Ground floor, 1 small step at the door',
      facts: [['Size', '34 m²'], ['Beds', '1 queen + 2 singles'], ['Guests', 'Up to 4 (2 adults + 2 children, or 3 adults)'], ['Cooling', 'Air conditioning + 2 ceiling fans'], ['View', 'Garden and pool'], ['Bathroom', 'Walk-in shower, hot water, step stool for kids'], ['Floor', 'Ground floor, 1 small step at the door'], ['In the room', 'Free cot on request, safe, fridge, kettle, blackout curtains'], ['Price covers', 'Up to 2 adults and 2 children under 12']],
      photos: [['19-family-room', 'Family Room from the corner: queen bed and two single beds, pool view'], ['20-family-singles', 'The two single beds with a soft toy elephant'], ['21-family-bath', 'Family Room bathroom: walk-in shower and a step stool for kids', 1], ['22-family-kids', 'Kids corner with books, wooden toys and a cot']] },
    { id: 'roof', name: 'Rooftop Suite', count: 1, from: 89, high: 105, max: 3, stairs: 28,
      feel: 'Your own roof terrace. Sunset is the show.',
      chips: ['40 m² + roof terrace', '1 king + sofa bed', 'Up to 3 guests', 'Sea & sunset view', 'Bathtub'],
      bathShort: 'Bathtub + rain shower, hot water', stairsShort: 'Second floor, 28 steps, no lift',
      facts: [['Size', '40 m² + 20 m² private roof terrace'], ['Bed', '1 king + sofa bed'], ['Guests', 'Up to 3'], ['Cooling', 'Air conditioning + ceiling fan'], ['View', 'Sea, and the sunset over the rooftops'], ['Bathroom', 'Bathtub + rain shower, hot water'], ['Floor', 'Second floor, 28 steps, no lift'], ['In the room', 'Everything in the Sea View Double, plus a coffee machine, bathrobes, a terrace day bed and a Bluetooth speaker']],
      photos: [['23-rooftop-suite', 'Rooftop Suite from the corner: king bed, sofa bed, doors to the roof terrace'], ['24-rooftop-bathtub', 'Freestanding bathtub by a window over the rooftops to the sea'], ['25-rooftop-terrace', 'Private roof terrace with a day bed at sunset'], ['26-rooftop-bath', 'Rooftop Suite bathroom with a double teak vanity']] }
  ];
  var byId = {}; ROOMS.forEach(function (r) { byId[r.id] = r; });

  var GALLERY = [
    ['Outside', [['07-gate', 'The blue front gate and Sea Salt sign on the lane'], ['08-house-garden', 'The house from the garden, with palms and the plunge pool'], ['28-pool', 'The plunge pool with sun loungers'], ['10-car-park', 'The car park, with space for 3 cars'], ['06-story-today', 'The guesthouse at dusk']]],
    ['Rooms', [].concat.apply([], ROOMS.map(function (r) { return r.photos; }))],
    ['Food', [['01-hero-wide', 'Breakfast tray on a balcony at sunset'], ['02-hero-phone', 'Tea, king coconut and fruit on the balcony', 1], ['u-food-leaf', 'Rice and curry on a lotus leaf'], ['u-breakfast', 'Sri Lankan breakfast', 1], ['u-ricecurry', 'Rice and 5 curries', 1], ['u-prawns', 'Prawns for dinner'], ['u-platter', 'Seafood platter for 2'], ['u-coconut', 'King coconuts', 1]]],
    ['Beach', [['u-beach-sunset', 'Sunset on Negombo beach (area photo)'], ['u-beach-boat', 'Fishing boat on the sand at Ettukala, Negombo (area photo)'], ['x-beach', 'Negombo beach, 2 minutes away (area photo)']]]
  ];
  var PLACES = [
    ['u-beach-sunset', 'Negombo beach', '2 min walk', 'Swimming Nov–Apr, sunset every evening'],
    ['u-dryfish', 'Lellama fish market', '15 min by tuk-tuk', 'Go at 6:00 to see the boats come in and the fish drying on the sand'],
    ['x-canal', 'Dutch canal (Hamilton Canal)', '10 min by tuk-tuk', 'Boat or kayak along the old canal'],
    ['u-lagoon', 'Negombo Lagoon', '15 min by tuk-tuk', 'Mangroves, birds, fishing villages'],
    ['x-church', "St Mary's Church", '10 min by tuk-tuk', 'The painted ceiling'],
    ['x-fort', 'Old Dutch Fort', '15 min by tuk-tuk', 'The 1678 gate and clock tower'],
    ['x-wetland', 'Muthurajawela wetland', '35 min by car', 'Boat safari: birds, monitor lizards, crocodiles'],
    ['u-colombo', 'Colombo', '1 hour by car', 'Day trip']
  ];
  var EXTRAS = [
    ['Airport pickup or drop, car (up to 3 people)', 15, ' · free on direct stays of 2+ nights'],
    ['Airport pickup or drop, van (up to 6 people)', 22],
    ['Lagoon boat trip, 2 hours', 25, ' per person'],
    ['Canal kayak, 2 hours', 20, ' per person'],
    ['Muthurajawela safari with transport', 35, ' per person'],
    ['Snorkelling trip (Nov–Apr)', 45, ' per person'],
    ['Colombo day trip, car with driver', 55, ' per car'],
    ['Car to Sigiriya / Kandy / Galle / Ella', [95, 80, 85, 140]],
    ['Late check-out to 18:00 (good for night flights)', 15],
    ['Laundry', 5, ' a bag'],
    ['Cooking class', 20, ' per person']
  ];
  var CREDITS = window.SEA_SALT_CREDITS || [];

  /* ---------- currency ---------- */
  var RATES = { USD: [1, '$'], EUR: [0.86, '€'], GBP: [0.75, '£'], INR: [88, '₹'], RUB: [80, '₽'] }; /* approximate, display only */
  var cur = 'USD';
  try { cur = localStorage.getItem('seasalt-cur') || 'USD'; } catch (e) {}
  if (!RATES[cur]) cur = 'USD';
  function money(usd) {
    if (cur === 'USD') return '$' + usd;
    var r = RATES[cur], v = usd * r[0];
    v = v >= 1000 ? Math.round(v / 10) * 10 : Math.round(v);
    return '≈ ' + r[1] + v.toLocaleString('en-US');
  }
  function paintPrices(animate) {
    $$('.price[data-usd]').forEach(function (el) {
      var t = money(+el.getAttribute('data-usd'));
      if (el.textContent === t) return;
      if (animate && !LITE && el.animate) {
        el.animate([{ transform: 'translateY(0)', opacity: 1 }, { transform: 'translateY(-40%)', opacity: 0 }], { duration: 140, easing: 'ease-in' }).onfinish = function () {
          el.textContent = t;
          el.animate([{ transform: 'translateY(40%)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1 }], { duration: 220, easing: 'cubic-bezier(.2,.7,.2,1)' });
        };
      } else el.textContent = t;
      el.title = cur === 'USD' ? '' : 'Approximate. You are charged in US dollars.';
    });
  }
  var P = function (usd, cls) { return '<span class="price' + (cls ? ' ' + cls : '') + '" data-usd="' + usd + '"></span>'; };

  /* ---------- rooms ---------- */
  var grid = $('[data-room-grid]');
  grid.innerHTML = ROOMS.map(function (r) {
    return '<article class="room" data-room="' + r.id + '">' +
      '<span class="room__badge">Best match for you</span>' +
      '<button class="room__pic" type="button" data-room-open="' + r.id + '" aria-label="See photos and details of the ' + r.name + '">' +
      '<img src="' + IMG + r.photos[0][0] + '-800.webp" alt="' + r.photos[0][1] + '" width="800" height="600" loading="lazy"><span class="room__more">4 photos</span></button>' +
      '<div class="room__b"><div class="room__h"><h3>' + r.name + '</h3><span class="room__n">' + r.count + (r.count > 1 ? ' rooms' : ' room') + '</span></div>' +
      '<p class="room__feel">"' + r.feel + '"</p>' +
      '<p class="room__price">From ' + P(r.from, 'price--big') + ' / night<br><span class="small">' + P(r.high) + ' Nov–Apr · ' + P(r.from) + ' May–Oct · breakfast, Wi-Fi and taxes included</span></p>' +
      '<ul class="facts">' + r.chips.map(function (c) { return '<li>' + c + '</li>'; }).join('') + '</ul>' +
      '<p class="room__line"><strong>Bathroom:</strong> ' + r.bathShort + '</p>' +
      '<p class="room__line"><strong>Stairs:</strong> ' + r.stairsShort + '</p>' +
      '<div class="room__btns"><button class="btn btn--line" type="button" data-room-open="' + r.id + '">See the room</button>' +
      '<button class="btn btn--wa" type="button" data-wa="room:' + r.id + '"><svg><use href="#i-wa"/></svg>Ask for this room</button></div>' +
      '</div></article>';
  }).join('');
  $$('[data-room-select]').forEach(function (s) { ROOMS.forEach(function (r) { var o = document.createElement('option'); o.value = r.id; o.textContent = r.name; s.appendChild(o); }); });

  var sv = byId.sea, n = 3, tot = sv.high * n, dep = Math.round(tot * 0.2);
  $('[data-total-example]').innerHTML = n + ' nights in a ' + sv.name + ' in January = <strong>' + P(tot) + '</strong> for 2 people, breakfast and taxes included.<br>Pay a <strong>' + P(dep) + ' deposit</strong> by card now, and the <strong>' + P(tot - dep) + '</strong> balance when you arrive. Free pickup is included.';

  var rows = [['Size', ['22 m²', '26 m² + balcony', '34 m²', '40 m² + roof terrace']], ['Beds', ['1 queen', '1 king', '1 queen + 2 singles', '1 king + sofa bed']], ['Max guests', ROOMS.map(function (r) { return r.max; })], ['View', ['Garden', 'Sea', 'Garden + pool', 'Sea + sunset']], ['Bathroom', ['Shower (low step)', 'Shower', 'Walk-in shower', 'Bathtub + shower']], ['Stairs', ['None', '14', '1 small step', '28']], ['High / low season', ROOMS.map(function (r) { return P(r.high) + ' / ' + P(r.from); })], ['Rooms of this kind', ROOMS.map(function (r) { return r.count; })]];
  $('[data-compare]').innerHTML = '<tr><th></th>' + ROOMS.map(function (r) { return '<th>' + r.name + '</th>'; }).join('') + '</tr>' + rows.map(function (row) { return '<tr><td>' + row[0] + '</td>' + row[1].map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('');

  /* ---------- extras, places, gallery ---------- */
  $('[data-extras]').innerHTML = EXTRAS.map(function (x, i) {
    var p = Array.isArray(x[1]) ? x[1].map(function (v) { return P(v); }).join(' / ') : P(x[1]) + (x[2] || '');
    return '<tr><td>' + x[0] + '</td><td class="p">' + p + '</td><td><button class="wa-mini" type="button" data-wa="extra:' + i + '" aria-label="Ask about: ' + x[0] + '"><svg><use href="#i-wa"/></svg></button></td></tr>';
  }).join('');
  $('[data-places]').innerHTML = PLACES.map(function (p) {
    return '<article class="place"><img src="' + IMG + p[0] + '-800.webp" alt="' + p[1] + '" width="800" height="600" loading="lazy"><div><p class="far">' + p[2] + '</p><h3>' + p[1] + '</h3><p>' + p[3] + '</p></div></article>';
  }).join('');

  var tabs = $('[data-gal-tabs]'), rail = $('[data-gal-rail]');
  function showTab(i) {
    $$('button', tabs).forEach(function (b, j) { b.setAttribute('aria-selected', i === j); });
    rail.innerHTML = GALLERY[i][1].map(function (g) {
      return '<button class="shot' + (g[2] ? ' tall' : '') + '" type="button" data-lb="' + g[0] + '" data-cap="' + g[1] + '"><img src="' + IMG + g[0] + '-800.webp" alt="' + g[1] + '" loading="lazy"><span>' + g[1] + '</span></button>';
    }).join('');
    rail.scrollLeft = 0;
  }
  tabs.innerHTML = GALLERY.map(function (g, i) { return '<button type="button" role="tab">' + g[0] + ' (' + g[1].length + ')</button>'; }).join('');
  $$('button', tabs).forEach(function (b, i) { b.addEventListener('click', function () { showTab(i); }); });
  showTab(0);

  /* credits */
  var cr = $('[data-credits]');
  if (cr) cr.innerHTML = ['<p>Guesthouse, room and family photos: AI-generated samples made for this demo.</p>', '<p>Drone footage: Pexels (free licence).</p>'].concat(CREDITS.map(function (c) {
    return '<p>' + c.name + ': <a href="' + c.src + '" target="_blank" rel="noopener">' + c.title + '</a> by ' + c.by + ', ' + c.lic + ' (resized)</p>';
  })).join('');

  paintPrices(false);
  var curSel = $('[data-currency]');
  curSel.value = cur;
  var toastT;
  curSel.addEventListener('change', function () {
    cur = curSel.value; try { localStorage.setItem('seasalt-cur', cur); } catch (e) {}
    paintPrices(true);
    if (cur !== 'USD') toast('Prices in ' + cur + ' are approximate. You\'re charged in US dollars.');
  });
  function toast(t) {
    var el = $('.toast') || document.body.appendChild(Object.assign(document.createElement('div'), { className: 'toast', role: 'status' }));
    el.textContent = t; el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(function () { el.classList.remove('on'); }, 3200);
  }

  /* ---------- dialogs ---------- */
  function openDlg(d) { if (!d.open) { if (d.showModal) d.showModal(); else d.setAttribute('open', ''); } }
  function closeDlg(d) { if (d.close) d.close(); else d.removeAttribute('open'); }
  $$('dialog').forEach(function (d) {
    d.addEventListener('click', function (e) { if (e.target === d || e.target.closest('[data-close]')) closeDlg(d); });
  });

  /* WhatsApp: on this sample site the button shows the ready-made message instead of texting a made-up number */
  var waDlg = $('[data-wa-dlg]'), waMsg = $('[data-wa-msg]');
  var MSG = {
    general: "Hi Sea Salt! I'd like to check your dates. (Sent from your website)",
    'room-q': 'Hi Sea Salt! I have a question about your rooms. (Sent from your website)',
    table: 'Hi, a table for 2 at 19:30 tonight, please.'
  };
  function wa(text) { waMsg.textContent = text; openDlg(waDlg); }
  // sample number: show what a call would do instead of dialling
  var callDlg = $('[data-call-dlg]');
  document.addEventListener('click', function (e) { if (e.target.closest('[data-call]')) { e.preventDefault(); openDlg(callDlg); } });
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-wa]'); if (!b) return;
    var k = b.getAttribute('data-wa'), t = MSG[k];
    if (k.indexOf('room:') === 0) t = "Hi Sea Salt! I'd like to ask about the " + byId[k.slice(5)].name + '. Is it free on my dates? (Sent from your website)';
    if (k.indexOf('extra:') === 0) t = 'Hi Sea Salt! Can we book this: ' + EXTRAS[+k.slice(6)][0] + '? (Sent from your website)';
    if (t) { e.preventDefault(); wa(t); }
  });

  /* booking forms */
  var iso = function (d) { return d.toISOString().slice(0, 10); };
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var nice = function (s, yr) { var p = s.split('-'); return +p[2] + ' ' + MON[+p[1] - 1] + (yr ? ' ' + p[0] : ''); };
  $$('[data-book]').forEach(function (f) {
    var a = f.elements['in'], b = f.elements.out, btn = $('.btn--wa', f);
    a.min = iso(new Date());
    a.addEventListener('change', function () {
      if (!a.value) return;
      var nx = new Date(a.value); nx.setDate(nx.getDate() + 1); b.min = iso(nx);
      if (!b.value || b.value <= a.value) { nx.setDate(nx.getDate() + 1); b.value = iso(nx); }
      ready();
    });
    b.addEventListener('change', ready);
    function ready() { if (a.value && b.value && btn) { btn.classList.remove('is-ready'); void btn.offsetWidth; btn.classList.add('is-ready'); } }
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!f.reportValidity()) return;
      var ad = +f.elements.ad.value, ch = +f.elements.ch.value, room = f.elements.room && f.elements.room.value, fl = f.elements.flight && f.elements.flight.value.trim();
      var sameYr = a.value.slice(0, 4) === b.value.slice(0, 4);
      var t = "Hi Sea Salt! I'd like to stay from " + nice(a.value, !sameYr) + ' to ' + nice(b.value, true) + ', ' + ad + (ad > 1 ? ' adults' : ' adult') + (ch ? ', ' + ch + (ch > 1 ? ' children' : ' child') : '') + (room ? ', in the ' + byId[room].name : '') + '.' + (fl ? ' My flight is ' + fl.toUpperCase() + '.' : '') + ' Is it free? (Sent from your website)';
      var sh = f.closest('dialog'); if (sh) closeDlg(sh);
      wa(t);
    });
  });
  $$('[data-sheet-open]').forEach(function (b) { b.addEventListener('click', function () { openDlg($('[data-sheet]')); }); });

  /* room detail (grows out of the card where the browser supports view transitions) */
  var roomDlg = $('[data-room-dlg]'), roomBody = $('[data-room-body]');
  function roomHTML(r) {
    return '<div class="rd__pics">' + r.photos.map(function (p, i) { return '<img src="' + IMG + p[0] + '.webp" alt="' + p[1] + '"' + (i === 0 ? ' style="view-transition-name:room-pic"' : ' loading="lazy"') + '>'; }).join('') + '</div>' +
      '<p class="rd__dots">Swipe for all 4 photos →</p><div class="rd__b"><h2>' + r.name + '</h2><p class="room__feel">"' + r.feel + '"</p>' +
      '<p class="room__price">From ' + P(r.from, 'price--big') + ' / night · ' + P(r.high) + ' Nov–Apr · ' + P(r.from) + ' May–Oct</p>' +
      '<table class="rd__tbl">' + r.facts.map(function (f) { return '<tr><th>' + f[0] + '</th><td>' + f[1] + '</td></tr>'; }).join('') + '</table>' +
      '<button class="btn btn--wa btn--big" type="button" data-wa="room:' + r.id + '"><svg><use href="#i-wa"/></svg>Ask for this room on WhatsApp</button></div>';
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-room-open]'); if (!b) return;
    var r = byId[b.getAttribute('data-room-open')], card = b.closest('.room'), img = card && $('.room__pic img', card);
    var go = function () { roomBody.innerHTML = roomHTML(r); paintPrices(false); openDlg(roomDlg); };
    if (document.startViewTransition && !LITE && img) {
      img.style.viewTransitionName = 'room-pic';
      var vt = document.startViewTransition(function () { img.style.viewTransitionName = ''; go(); });
      vt.finished.then(function () { var p = $('.rd__pics img', roomBody); if (p) p.style.viewTransitionName = ''; });
    } else go();
  });

  $('[data-compare-open]').addEventListener('click', function () { openDlg($('[data-compare-dlg]')); });
  $('[data-plan-open]').addEventListener('click', function () { openDlg($('[data-plan-dlg]')); });
  var lb = $('[data-lightbox]');
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-lb]'); if (!b) return;
    $('[data-lb-img]').src = IMG + b.getAttribute('data-lb') + '.webp';
    $('[data-lb-img]').alt = b.getAttribute('data-cap');
    $('[data-lb-cap]').textContent = b.getAttribute('data-cap');
    openDlg(lb);
  });
  var TEXT = {
    privacy: '<h2 class="h3">Privacy</h2><p>We only use the details you send us (name, dates, contact) to answer you and manage your stay. We never sell them. Card payments are handled by the bank\'s secure payment page; we never see your full card number.</p><p class="small muted">Sample text for the demo.</p>',
    terms: '<h2 class="h3">Terms</h2><p>Bookings are confirmed when the 20% deposit is paid. The cancellation policy on this page applies. Prices are per room per night in US dollars, including breakfast, Wi-Fi and taxes.</p><p class="small muted">Sample text for the demo.</p>',
    access: '<h2 class="h3">Accessibility statement</h2><p>Our two Garden Double rooms are on the ground floor with no steps from the car park; the shower has a low 10 cm step. Other rooms have stairs and there is no lift. This website aims to meet WCAG 2.2 AA: it works with a keyboard, has text for every photo, and follows your phone\'s "reduce motion" setting. If something doesn\'t work for you, WhatsApp us and we\'ll help.</p><p class="small muted">Sample text for the demo.</p>'
  };
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-legal],[data-access-open]'); if (!b) return;
    $('[data-text-body]').innerHTML = TEXT[b.getAttribute('data-legal') || 'access']; openDlg($('[data-text-dlg]'));
  });
  var cf = $('[data-cform]');
  cf.addEventListener('submit', function (e) { e.preventDefault(); if (!cf.reportValidity()) return; $('.cform__ok', cf).hidden = false; $('.cform__ok', cf).scrollIntoView({ block: 'nearest' }); });

  /* ---------- room finder: the cards rearrange themselves ---------- */
  var SCORE = {
    couple: { garden: 2, sea: 3, family: 0, roof: 3 }, family: { garden: 0, sea: 0, family: 6, roof: 2 }, friends: { garden: 1, sea: 1, family: 3, roof: 3 },
    sea: { garden: 0, sea: 3, family: 0, roof: 3 }, price: { garden: 4, sea: 2, family: 0, roof: 0 }, stairs: { garden: 5, sea: -3, family: 4, roof: -4 }
  };
  var pick = {};
  $$('[data-finder] .chips').forEach(function (g) {
    $$('button', g).forEach(function (b) {
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', function () {
        $$('button', g).forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
        pick[g.getAttribute('data-q')] = b.getAttribute('data-v'); sortRooms();
      });
    });
  });
  function sortRooms() {
    var cards = $$('.room', grid);
    var order = cards.slice().sort(function (a, b) {
      var s = function (c) { var id = c.getAttribute('data-room'); return (pick.who ? SCORE[pick.who][id] : 0) + (pick.want ? SCORE[pick.want][id] : 0) - byId[id].from / 1000; };
      return s(b) - s(a);
    });
    var first = cards.map(function (c) { return c.getBoundingClientRect(); });
    order.forEach(function (c) { grid.appendChild(c); c.classList.remove('is-match'); });
    order[0].classList.add('is-match');
    var top = byId[order[0].getAttribute('data-room')];
    $('[data-finder-out]').textContent = 'Best match: ' + top.name + '. "' + top.feel + '"';
    if (LITE) return;
    cards.forEach(function (c, i) {
      var last = c.getBoundingClientRect(), dx = first[i].left - last.left, dy = first[i].top - last.top;
      if (dx || dy) c.animate([{ transform: 'translate(' + dx + 'px,' + dy + 'px)' }, { transform: 'none' }], { duration: 650, easing: 'cubic-bezier(.2,.7,.2,1)' });
    });
    var t0 = order[0].getBoundingClientRect().top;
    if (t0 < 80 || t0 > innerHeight - 200) scrollToY(scrollY + t0 - 90);
  }

  /* ---------- reveals ---------- */
  // plays every time: in when it comes into view, reset once it is fully off screen,
  // so it animates again whether you scroll down or back up
  var IO = 'IntersectionObserver' in window;
  var io = IO ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) e.target.classList.add('in'); });
  }, { rootMargin: '0px 0px -12% 0px' }) : null;
  var ioOut = IO ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) return;
      e.target.classList.remove('in');
      e.target.classList.toggle('from-top', e.boundingClientRect.top < 0);
    });
  }) : null;
  $$('.rv, .room').forEach(function (el) { if (io && !LITE) { io.observe(el); ioOut.observe(el); } else el.classList.add('in'); });

  /* ---------- hero: fly in from the sea (scroll-scrubbed frames) ---------- */
  var hero = $('[data-fly]'), canvas = $('[data-fly-canvas]'), endPic = $('[data-fly-end]');
  var phone = matchMedia('(max-width: 699px)').matches;
  var FLY = phone ? { n: 60, dir: 'assets/fly/m/' } : { n: 80, dir: 'assets/fly/dd/' };
  var frames = [], loaded = [], ctx = canvas.getContext('2d'), lastDrawn = -1, flyOn = !LITE;
  requestAnimationFrame(function () { hero.classList.add('is-in'); });
  function fname(i) { return FLY.dir + 'f' + String(i + 1).padStart(3, '0') + '.webp'; }
  function loadFrame(i) {
    return new Promise(function (res) {
      var im = new Image(); im.decoding = 'async';
      im.onload = function () { frames[i] = im; loaded[i] = true; res(true); };
      im.onerror = function () { res(false); };
      im.src = fname(i);
    });
  }
  function sizeCanvas() {
    var d = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(canvas.clientWidth * d); canvas.height = Math.round(canvas.clientHeight * d); lastDrawn = -1;
  }
  function draw(i) {
    var k = i; while (k > 0 && !loaded[k]) k--;
    if (!loaded[k] || k === lastDrawn) return;
    var im = frames[k], cw = canvas.width, ch = canvas.height, s = Math.max(cw / im.width, ch / im.height);
    var w = im.width * s, h = im.height * s;
    ctx.drawImage(im, (cw - w) / 2, (ch - h) / 2, w, h); lastDrawn = k;
  }
  function flyUpdate() {
    if (!flyOn) return;
    var r = hero.getBoundingClientRect(), span = r.height - innerHeight;
    var p = span > 0 ? clamp(-r.top / span, 0, 1) : 1;
    draw(Math.round(clamp(p / 0.8, 0, 1) * (FLY.n - 1)));
    endPic.style.opacity = smooth(0.66, 0.94, p);
  }
  if (flyOn) {
    sizeCanvas();
    loadFrame(0).then(function (ok) {
      if (!ok) { flyOn = false; root.classList.add('lite-hero'); hero.style.height = 'auto'; endPic.style.opacity = 1; canvas.style.display = 'none'; return; }
      flyUpdate();
      var go = function () { var i = 1; (function next() { if (i >= FLY.n) return; var batch = []; for (var j = 0; j < 6 && i < FLY.n; j++, i++) batch.push(loadFrame(i)); Promise.all(batch).then(function () { flyUpdate(); next(); }); })(); };
      if (document.readyState === 'complete') go(); else addEventListener('load', go);
    });
    addEventListener('resize', function () { sizeCanvas(); flyUpdate(); });
  }

  /* ---------- story: sideways on desktop ---------- */
  var story = $('[data-story]'), track = $('[data-story-track]');
  var storyMQ = matchMedia('(min-width: 1024px)');
  function storyUpdate() {
    if (LITE || !storyMQ.matches) { track.style.transform = ''; return; }
    var r = story.getBoundingClientRect(), span = r.height - innerHeight;
    var p = clamp(-r.top / span, 0, 1), dist = track.scrollWidth - innerWidth;
    track.style.transform = 'translate3d(' + (-dist * smooth(0.05, 0.95, p)) + 'px,0,0)';
  }

  /* ---------- arrival night: plane lands, van drives the route ---------- */
  var arrive = $('[data-arrive]'), stage = $('.arrive__stage'), icon = $('[data-arrive-icon]'), steps = $$('.arrive__steps li');
  var aSvg = $$('.arrive__svg'), aLen = {}, beam = $('[data-arrive-beam]'), clock = $('[data-clock]'), km = $('[data-km]');
  // stars for the night sky
  (function () {
    var sky = $('.arrive__sky'), html = '';
    for (var i = 0; i < 46; i++) {
      var s = (Math.random() * 1.6 + 1).toFixed(1);
      html += '<span class="arrive__star" style="left:' + (Math.random() * 100).toFixed(1) + '%;top:' + (Math.random() * 62).toFixed(1) + '%;width:' + s + 'px;height:' + s + 'px;animation-delay:-' + (Math.random() * 5).toFixed(1) + 's;animation-duration:' + (3 + Math.random() * 3).toFixed(1) + 's"></span>';
    }
    sky.insertAdjacentHTML('beforeend', html);
  })();
  function hhmm(min) { var h = Math.floor(min / 60), m = Math.round(min % 60); if (m === 60) { h++; m = 0; } return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0'); }
  function arriveUpdate() {
    var ar = arrive.getBoundingClientRect();
    if (ar.bottom < -200 || ar.top > innerHeight + 200) return;
    // dusk -> night as the band comes in
    var n = LITE ? 1 : clamp((innerHeight * 0.95 - ar.top) / (innerHeight * 0.55), 0, 1);
    arrive.style.setProperty('--n', n.toFixed(3));
    arrive.classList.toggle('is-night', n > 0.45);
    var svg = aSvg.filter(function (s) { return getComputedStyle(s).display !== 'none'; })[0]; if (!svg) return;
    var path = $('.arrive__done', svg), key = svg.classList.contains('arrive__svg--v') ? 'v' : 'h';
    var len = aLen[key] || (aLen[key] = path.getTotalLength());
    var r = stage.getBoundingClientRect(), m = svg.getScreenCTM();
    var p = LITE ? 1 : clamp((innerHeight * 0.8 - r.top) / (r.height + innerHeight * 0.25), 0, 1);
    // 0-.12: the plane comes down onto the runway, then the road
    var q = clamp((p - 0.12) / 0.88, 0, 1), land = clamp(p / 0.12, 0, 1);
    path.style.strokeDasharray = len; path.style.strokeDashoffset = len * (1 - q);
    if (m) {
      var at = len * q, a = path.getPointAtLength(at).matrixTransform(m);
      var b = path.getPointAtLength(Math.min(len, at + 6)).matrixTransform(m), c = path.getPointAtLength(Math.max(0, at - 6)).matrixTransform(m);
      var ang = Math.atan2(b.y - c.y, b.x - c.x) * 180 / Math.PI;
      var e = 1 - Math.pow(1 - land, 3), ox = key === 'h' ? -170 * (1 - e) : -50 * (1 - e), oy = (key === 'h' ? -80 : -110) * (1 - e);
      var x = a.x - r.left + ox, y = a.y - r.top + oy;
      icon.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
      beam.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0) rotate(' + ang + 'deg) translateX(20px)';
    }
    var van = p > 0.26;
    icon.classList.toggle('is-van', van); beam.classList.toggle('on', van && p < 0.97);
    arrive.classList.toggle('is-home', p >= 0.95);
    // clock: land 01:40, bags and meet until 02:05, then a 25-minute drive (14 km, as in Getting here)
    var t = p < 0.12 ? 98 + 2 * land : p < 0.26 ? 100 + 25 * (p - 0.12) / 0.14 : 125 + 25 * clamp((p - 0.26) / 0.69, 0, 1);
    clock.textContent = hhmm(t);
    km.textContent = (14 * clamp((p - 0.26) / 0.69, 0, 1)).toFixed(1) + ' km';
    steps.forEach(function (s) { s.classList.toggle('on', p >= +s.getAttribute('data-at')); });
  }

  /* ---------- closing photo drifts slowly ---------- */
  var closeBg = $('.close__bg'), closeSec = $('.close');
  function closeUpdate() {
    if (LITE) return;
    var r = closeSec.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
    var p = (innerHeight - r.top) / (innerHeight + r.height);
    closeBg.style.transform = 'translate3d(0,' + ((p - 0.5) * -10) + '%,0)';
  }

  /* ---------- one scroll loop ---------- */
  var hd = $('[data-hd]'), ticking = false;
  function update() {
    ticking = false;
    hd.classList.toggle('is-scrolled', scrollY > 10);
    flyUpdate(); storyUpdate(); arriveUpdate(); closeUpdate();
    if (tourOn) placeTour();
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', function () { aLen = {}; onScroll(); });
  update();

  /* smooth scroll on desktop only */
  var lenis = null;
  function scrollToY(y) { y = Math.max(0, y); if (lenis) lenis.scrollTo(y, { duration: 1 }); else scrollTo({ top: y, behavior: LITE ? 'auto' : 'smooth' }); }
  function startLenis() {
    if (LITE || !window.Lenis || !matchMedia('(min-width: 1024px) and (pointer: fine)').matches) return;
    lenis = new window.Lenis({ lerp: 0.11 });
    (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(performance.now());
    $$('a[href^="#"]').forEach(function (a) { a.addEventListener('click', function (e) { var id = a.getAttribute('href'); if (id.length > 1 && $(id)) { e.preventDefault(); lenis.scrollTo(id, { offset: -72 }); } }); });
  }
  if (document.readyState === 'complete') startLenis(); else addEventListener('load', startLenis);

  /* ---------- owner tour ---------- */
  var TOUR = [
    ['[data-tour="hero"]', 'A guest who finds you on Booking.com googles your name. This is what they see first: your best photo, minutes to the airport, and a reason to book with you instead.'],
    ['#direct', 'Most guests pick Booking.com when the price is the same. These 3 perks give them a reason to book you direct, and you keep the commission.'],
    ['#bookForm', 'The guest picks dates and taps once. The booking request arrives on your WhatsApp already written. No booking software, no monthly fee.'],
    ['#roomGrid .room .room__b','Guests leave when one fact is missing, like "shower or bathtub?". Every room shows size, bed, view, bathroom and stairs, so they don\'t have to ask.'],
    ['[data-tour="price"]', '12 of 14 famous small hotels hide their prices. Showing yours, with the total, is what makes guests trust you.'],
    ['[data-tour="reviews"]', 'Your real Google and Booking.com scores, linked. Guests believe those more than quotes on your own site.'],
    ['#promise', 'Guests are scared of fake guesthouses on WhatsApp. This promise and the card-only deposit take that fear away.'],
    ['#arrival', 'Pickup price, flight tracking, what happens at 2am. The questions you answer 10 times a week, answered once.'],
    ['#faq .faq__g', '30 answers. Fewer late-night "is there hot water?" messages for you.'],
    [null, 'On a phone, the WhatsApp button never leaves the screen. Want this for your place?']
  ];
  var layer = $('[data-tour-layer]'), spot = $('[data-tour-spot]'), card = $('[data-tour-card]'), tourOn = false, ti = 0, tEl = null;
  function tourTarget(i) { return TOUR[i][0] ? $(TOUR[i][0]) : (matchMedia('(max-width: 899px)').matches ? $('.bar-m') : $('[data-tour="close"]')); }
  function placeTour() {
    if (!tEl) return;
    var r = tEl.getBoundingClientRect(), pad = 10, top = Math.max(r.top - pad, 8), bot = Math.min(r.bottom + pad, innerHeight - 8);
    spot.style.top = top + 'px'; spot.style.left = Math.max(r.left - pad, 6) + 'px'; spot.style.width = Math.min(r.width + pad * 2, innerWidth - 12) + 'px'; spot.style.height = Math.max(bot - top, 40) + 'px';
    var ch = card.offsetHeight, cw = card.offsetWidth, y, x = clamp(r.left, 12, innerWidth - cw - 12);
    if (innerHeight - bot > ch + 24) y = bot + 14; else if (top > ch + 24) y = top - ch - 14;
    else if (innerWidth - r.right > cw + 34) { x = r.right + 24; y = clamp(top, 12, innerHeight - ch - 12); }
    else if (r.left > cw + 34) { x = r.left - cw - 24; y = clamp(top, 12, innerHeight - ch - 12); }
    else y = innerHeight - ch - 12;
    card.style.top = y + 'px'; card.style.left = x + 'px';
  }
  function tourGo(i) {
    ti = i; tEl = tourTarget(i);
    $('[data-tour-n]').textContent = 'Owner tour · ' + (i + 1) + ' of ' + TOUR.length;
    $('[data-tour-t]').textContent = TOUR[i][1];
    var last = i === TOUR.length - 1;
    $('[data-tour-next]').textContent = last ? 'Finish' : 'Next';
    $('[data-tour-extra]').innerHTML = last ? '<a class="btn btn--wa" target="_blank" rel="noopener" href="https://wa.me/94728728483?text=Hi!%20I%20took%20the%20Sea%20Salt%20tour.%20Yes,%20make%20mine."><svg><use href="#i-wa"/></svg>Yes, make mine</a>' : '';
    var r = tEl.getBoundingClientRect(), tall = r.height > innerHeight * 0.6;
    var y = scrollY + r.top - (tall ? 90 : (innerHeight - r.height) / 2 - 40);
    if (tEl.closest('.bar-m')) y = scrollY;
    scrollToY(y);
    placeTour(); setTimeout(placeTour, 450); setTimeout(placeTour, 950);
    $('[data-tour-next]').focus({ preventScroll: true });
  }
  function tourEnd() { tourOn = false; layer.hidden = true; tEl = null; }
  $$('[data-tour-start]').forEach(function (b) { b.addEventListener('click', function () { tourOn = true; layer.hidden = false; tourGo(0); }); });
  $('[data-tour-next]').addEventListener('click', function () { if (ti < TOUR.length - 1) tourGo(ti + 1); else tourEnd(); });
  $('[data-tour-skip]').addEventListener('click', tourEnd);
  addEventListener('keydown', function (e) {
    if (!tourOn) return;
    if (e.key === 'Escape') tourEnd();
    if (e.key === 'ArrowRight') $('[data-tour-next]').click();
    if (e.key === 'ArrowLeft' && ti > 0) tourGo(ti - 1);
  });

  /* ---------- text motion: words, lines, letters, stars, markers, counters ---------- */
  // every piece replays like the reveals: on when it comes into view, reset once fully off screen
  var TM = io && !LITE;
  function watch(el) { if (TM) { io.observe(el); ioOut.observe(el); } else el.classList.add('in'); }
  function inDlg(el) { return !!el.closest('dialog'); }
  // wrap each word of el's text (keeping <em>, <strong> etc.) in spans; cb(span) styles it
  function splitWords(el, outer, inner, cb) {
    Array.prototype.slice.call(el.childNodes).forEach(function (n) {
      if (n.nodeType === 1) { if (n.tagName !== 'BR' && n.tagName !== 'svg') splitWords(n, outer, inner, cb); return; }
      if (n.nodeType !== 3 || !n.nodeValue.trim()) return;
      var frag = document.createDocumentFragment();
      n.nodeValue.split(/(\s+)/).forEach(function (part) {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
        var s = document.createElement('span'); s.className = inner; s.textContent = part;
        if (outer) { var o = document.createElement('span'); o.className = outer; o.appendChild(s); frag.appendChild(o); } else frag.appendChild(s);
        cb(s);
      });
      n.parentNode.replaceChild(frag, n);
    });
  }
  // 1. headings rise word by word from behind a mask
  if (TM) $$('.h2, .arrive__h').forEach(function (h) {
    if (inDlg(h)) return;
    var i = 0; splitWords(h, 'w', 'wi', function (s) { s.style.setProperty('--i', i++); });
    watch(h);
  });
  // 7. hero headline: each word goes from blur to sharp on load
  if (!LITE) { var hi = 0; $$('.hero__h .l').forEach(function (l) { splitWords(l, '', 'hb', function (s) { s.style.setProperty('--i', hi++); }); }); }
  // 4. paragraphs come in line by line
  var leads = $$('.lead').filter(function (p) { return !inDlg(p); });
  function markLines() {
    leads.forEach(function (p) {
      var top = null, line = -1;
      $$('.lw', p).forEach(function (w) { var t = w.offsetTop; if (top === null || t > top + 4) { top = t; line++; } w.style.setProperty('--l', line); });
    });
  }
  if (TM) {
    leads.forEach(function (p) { splitWords(p, '', 'lw', function () {}); watch(p); });
    markLines();
    var lt; addEventListener('resize', function () { clearTimeout(lt); lt = setTimeout(markLines, 150); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(markLines);
  }
  // 5. eyebrows: a short line draws out, then the letters fade in
  $$('.eyebrow').forEach(function (e) {
    if (inDlg(e)) return;
    e.classList.add('ey');
    if (TM) {
      var txt = e.textContent, vis = document.createElement('span'), sr = document.createElement('span');
      vis.setAttribute('aria-hidden', 'true'); sr.className = 'vh'; sr.textContent = txt;
      txt.split('').forEach(function (c, k) { var s = document.createElement('span'); s.className = 'ch'; s.textContent = c; s.style.setProperty('--c', k); vis.appendChild(s); });
      e.textContent = ''; e.appendChild(vis); e.appendChild(sr);
    }
    watch(e);
  });
  // 6. stars fill one by one (review stars and the Google score stars)
  $$('.q__s').forEach(function (q) {
    if (TM) { var t = q.textContent; q.textContent = ''; t.split('').forEach(function (c, k) { var s = document.createElement('span'); s.className = 'st'; s.textContent = c; s.style.setProperty('--c', k); q.appendChild(s); }); }
    watch(q);
  });
  $$('.stars').forEach(function (s) { $$('svg', s).forEach(function (v, k) { v.style.setProperty('--c', k); }); watch(s); });
  // 3. marker swipe under the key selling phrases
  $$('.hl').forEach(watch);
  // 2. numbers count up (scores, review counts, years, km, minutes, prices)
  if (TM) {
    var ease = function (k) { return 1 - Math.pow(1 - k, 3); };
    var count = function (el) {
      if (el._counting) return;
      var isPrice = el.classList.contains('price'), end, from, dec, t0 = performance.now(), dur = isPrice ? 900 : 1300;
      if (!isPrice) {
        end = el._end || (el._end = el.textContent.trim());
        dec = (end.split('.')[1] || '').length; from = +(el.getAttribute('data-from') || 0);
      }
      el._counting = true;
      (function frame(now) {
        var k = Math.min(1, (now - t0) / dur), e = ease(k);
        if (isPrice) {
          var t = money(+el.getAttribute('data-usd')), n = +(t.match(/[\d,]+/) || ['0'])[0].replace(/,/g, '');
          el.textContent = k < 1 ? t.replace(/[\d,]+/, Math.round(n * e).toLocaleString('en-US')) : t;
        } else el.textContent = k < 1 ? (from + (+end - from) * e).toFixed(dec) : end;
        if (k < 1) requestAnimationFrame(frame); else el._counting = false;
      })(t0);
    };
    var armed = new WeakMap();
    var cIn = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting && armed.get(e.target) !== false) { armed.set(e.target, false); count(e.target); }
      });
    }, { rootMargin: '0px 0px -12% 0px' });
    var cOut = new IntersectionObserver(function (es) { es.forEach(function (e) { if (!e.isIntersecting) armed.set(e.target, true); }); });
    $$('[data-count], .price[data-usd]').forEach(function (el) { if (inDlg(el)) return; cIn.observe(el); cOut.observe(el); });
  }
})();
