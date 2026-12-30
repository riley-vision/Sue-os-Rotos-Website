(function () {
  var site = window.SITE || {};
  var root = document.documentElement;
  var es = root.lang === 'es';
  var $ = function (s) { return document.querySelector(s); };
  var all = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var save = function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} };
  var money = function (n) {
    return new Intl.NumberFormat(es ? 'es-US' : 'en-US', {
      style: 'currency', currency: 'USD', maximumFractionDigits: 0
    }).format(n);
  };

  // ── Light and dark ────────────────────────────────────────
  var mode = $('#mode');
  var themeColor = $('meta[name="theme-color"]');
  function showTheme() {
    var dark = root.dataset.theme === 'dark';
    mode.setAttribute('aria-pressed', String(dark));
    themeColor.content = dark ? '#0c4350' : '#62b3b9';
  }
  mode.addEventListener('click', function () {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    save('theme', root.dataset.theme);
    showTheme();
    // The logo jolts as it cracks.
    var logo = $('#logo');
    logo.classList.remove('jolt');
    if (root.dataset.theme === 'dark') { void logo.offsetWidth; logo.classList.add('jolt'); }
  });
  showTheme();

  // ── Language: remember the choice ─────────────────────────
  all('.lang a').forEach(function (a) {
    a.addEventListener('click', function () { save('lang', a.dataset.lang); });
  });

  // ── Phone menu ────────────────────────────────────────────
  var menu = $('.menu');
  document.addEventListener('click', function (e) {
    if (menu.open && (!menu.contains(e.target) || e.target.closest('.menu a'))) menu.open = false;
  });
  menu.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { menu.open = false; menu.querySelector('summary').focus(); }
  });

  // ── Fundraiser (home page only) ───────────────────────────
  var fund = $('#fund');
  var goal = Number(site.goal) || 0;
  var raised = Math.max(0, Number(site.raised) || 0);
  var url = String(site.donateUrl || '').trim();
  var live = /^https:\/\//i.test(url);

  if (fund && goal > 0 && live) {
    var level = Math.min(1, raised / goal);
    if (raised > 0) level = Math.max(0.05, level);
    $('.paleta').classList.add('meter');
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { root.style.setProperty('--level', level); });
    });
    $('#total').textContent = es
      ? money(raised) + ' de ' + money(goal) + ' recaudados'
      : money(raised) + ' raised of ' + money(goal);
  } else if (fund && live) {
    $('#total').hidden = true;
  } else if (fund && goal > 0) {
    // Not open yet: keep the paleta whole and show the goal.
    $('#total').appendChild(document.createElement('br'));
    $('#total').append((es ? 'Meta: ' : 'Goal: ') + money(goal));
  }
  if (fund && !live && site.platformName) {
    $('#soon').textContent = (es ? 'Los donativos abren pronto en ' : 'Donations open soon on ') + site.platformName + '.';
  }

  var uses = (site.uses || []).filter(function (u) { return u && (es ? u.es : u.en); });
  if (fund && uses.length) {
    var list = $('#uses');
    uses.forEach(function (u) {
      var li = document.createElement('li');
      var name = document.createElement('span');
      name.textContent = es ? u.es : u.en;
      li.appendChild(name);
      if (Number(u.amount) > 0) {
        li.appendChild(document.createElement('i'));
        var price = document.createElement('span');
        price.textContent = money(Number(u.amount));
        li.appendChild(price);
      }
      list.appendChild(li);
    });
    list.hidden = false;
  }

  if (fund && live) {
    all('[data-donate]').forEach(function (a) {
      a.href = url;
      a.textContent = es ? 'Donar' : 'Donate';
    });
    $('#soon').hidden = true;
    $('#ready').hidden = false;
    if (site.platformName) {
      var via = $('#via');
      via.textContent = (es ? 'Terminas tu donativo en ' : 'You’ll finish your donation on ') + site.platformName + '.';
      via.hidden = false;
    }
  }

  // ── Contact details ───────────────────────────────────────
  var email = String(site.pressEmail || '').trim();
  if (email) all('[data-email]').forEach(function (p) {
    var a = p.querySelector('a');
    a.href = 'mailto:' + email;
    a.textContent = email;
    p.hidden = false;
  });
  var ig = String(site.instagram || '').trim().replace(/^@/, '');
  if (ig) all('[data-instagram]').forEach(function (p) {
    var a = p.querySelector('a');
    a.href = 'https://www.instagram.com/' + encodeURIComponent(ig) + '/';
    a.textContent = '@' + ig;
    p.hidden = false;
  });

  // ── Phone donate bar: appears when no other donate button is in view ──
  var bar = $('#bar');
  if (bar && 'IntersectionObserver' in window) {
    var seen = new Set();
    var io = new IntersectionObserver(function (items) {
      items.forEach(function (i) { i.isIntersecting ? seen.add(i.target) : seen.delete(i.target); });
      bar.classList.toggle('show', seen.size === 0);
    });
    io.observe($('.give'));
    io.observe(fund);
  }
})();
