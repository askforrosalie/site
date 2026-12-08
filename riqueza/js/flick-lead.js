;(function () {
  var LANG = "it", LOADING = "Sto preparando il tuo rituale…", BUTTON = "✨ Lancia il mio incantesimo"
  var PIXEL_ID = "1013995347798278"
  var OFERTA = "2026-12-feitico-riqueza"
  var LEAD_URL = window.FLK_LEAD_URL || ""
  var ov = document.getElementById('flk-ov'), form = document.getElementById('flk-form')
  var nameIn = document.getElementById('flk-name'), birthIn = document.getElementById('flk-birth')
  var emailIn = document.getElementById('flk-email')
  var go = document.getElementById('flk-go')
  var href = null, sending = false

  function cookie(k) {
    var m = document.cookie.match(new RegExp('(?:^|; )' + k + '=([^;]*)'))
    if (!m) return null
    try { return decodeURIComponent(m[1]) } catch (e) { return m[1] }
  }

  function open(h) {
    href = h || href
    ov.hidden = false
    document.body.classList.add('flk-lock')
    requestAnimationFrame(function () { ov.classList.add('flk-in') })
    setTimeout(function () { try { nameIn.focus() } catch (_) {} }, 250)
  }
  function close() {
    if (sending) return
    ov.classList.remove('flk-in')
    document.body.classList.remove('flk-lock')
    setTimeout(function () { ov.hidden = true }, 200)
  }
  window.flickLeadOpen = open

  function ehCheckout(a) {
    if (!a || !a.href) return false
    var href = String(a.href)
    if (/pay\.(hotmart|cakto)/i.test(href)) return true
    if (a.getAttribute && a.getAttribute('data-cta') && /hotmart|cakto|#CHECKOUT/i.test(href)) return true
    return false
  }

  document.getElementById('flk-x').addEventListener('click', close)
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !ov.hidden) close() })

  document.addEventListener('click', function (e) {
    var a = e.target
    while (a && a.nodeName !== 'A') a = a.parentNode
    if (!ehCheckout(a)) return
    e.preventDefault()
    open(a.href)
  }, true)

  document.querySelectorAll('.flk-open').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault()
      open(href || (document.querySelector('a[href*="pay.hotmart"], a[href*="pay.cakto"]') || {}).href)
    })
    el.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        open(href || (document.querySelector('a[href*="pay.hotmart"], a[href*="pay.cakto"]') || {}).href)
      }
    })
  })

  birthIn.addEventListener('input', function () {
    var d = birthIn.value.replace(/\D/g, '').slice(0, 8)
    birthIn.value = d.length > 4 ? d.slice(0, 2) + '/' + d.slice(2, 4) + '/' + d.slice(4) : d.length > 2 ? d.slice(0, 2) + '/' + d.slice(2) : d
  })
  function mark(id, ok) { document.getElementById(id).classList.toggle('flk-bad', !ok) }
  ;[['flk-name', 'flk-fn'], ['flk-birth', 'flk-fb'], ['flk-email', 'flk-fe']].forEach(function (p) {
    document.getElementById(p[0]).addEventListener('input', function () { mark(p[1], true) })
  })

  var DOMAINS = ['gmail.com', 'hotmail.com', 'outlook.com', 'yahoo.com', 'icloud.com', 'live.com', 'msn.com',
    'me.com', 'mail.com', 'aol.com', 'ymail.com', 'gmx.com', 'proton.me', 'protonmail.com',
    'hotmail.es', 'hotmail.fr', 'hotmail.it', 'hotmail.co.uk', 'outlook.es', 'outlook.pt', 'outlook.fr',
    'yahoo.es', 'yahoo.fr', 'yahoo.co.uk', 'live.co.uk', 'live.com.pt', 'sapo.pt', 'netcabo.pt', 'clix.pt',
    'hotmail.com.br', 'yahoo.com.br', 'outlook.com.br', 'live.com.br', 'bol.com.br', 'uol.com.br',
    'terra.com.br', 'ig.com.br', 'hotmail.com.ar', 'yahoo.com.ar', 'yahoo.com.mx', 'live.com.mx',
    'orange.fr', 'free.fr', 'libero.it', 'web.de', 'gmx.de', 't-online.de',
    'sfr.fr', 'laposte.net', 'wanadoo.fr', 'neuf.fr', 'bbox.fr', 'skynet.be', 'bluewin.ch',
    'virgilio.it', 'tiscali.it', 'alice.it', 'tim.it', 'fastwebnet.it', 'hotmail.it', 'yahoo.it', 'outlook.it', 'live.it']
  var SUG_TEXT = "Intendevi {email}?"
  var sugEl = document.getElementById('flk-sug'), sugBlockedFor = null
  function lev(a, b) {
    var prev = [], cur, i, j
    for (j = 0; j <= b.length; j++) prev[j] = j
    for (i = 1; i <= a.length; i++) {
      cur = [i]
      for (j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
      prev = cur
    }
    return prev[b.length]
  }
  function suggest(email) {
    var at = email.lastIndexOf('@')
    if (at < 1) return null
    var dom = email.slice(at + 1).toLowerCase()
    if (!dom || DOMAINS.indexOf(dom) >= 0) return null
    var best = null, bestD = 99
    for (var i = 0; i < DOMAINS.length; i++) {
      var d = lev(dom, DOMAINS[i]), lim = DOMAINS[i].length >= 8 ? 2 : 1
      if (d <= lim && d < bestD) { best = DOMAINS[i]; bestD = d }
    }
    return best ? email.slice(0, at + 1) + best : null
  }
  function showSug(email) {
    var s = suggest(email)
    sugEl.textContent = ''
    if (!s) { sugEl.hidden = true; return null }
    var parts = SUG_TEXT.split('{email}'), btn = document.createElement('button')
    btn.type = 'button'
    btn.textContent = s
    btn.addEventListener('click', function () { emailIn.value = s; sugEl.hidden = true; mark('flk-fe', true); emailIn.focus() })
    sugEl.appendChild(document.createTextNode(parts[0]))
    sugEl.appendChild(btn)
    sugEl.appendChild(document.createTextNode(parts[1] || ''))
    sugEl.hidden = false
    return s
  }
  emailIn.addEventListener('blur', function () { if (emailIn.value.trim()) showSug(emailIn.value.trim()) })
  emailIn.addEventListener('input', function () { sugEl.hidden = true })

  function validDate(s) {
    var m = s.match(/^(\d{2})\/(\d{2})\/(\d{4})$/)
    if (!m) return false
    var d = +m[1], mo = +m[2], y = +m[3], dt = new Date(y, mo - 1, d), now = new Date()
    return dt.getFullYear() === y && dt.getMonth() === mo - 1 && dt.getDate() === d && y >= 1920 && dt < now
  }

  function checkoutUrl(base, data) {
    var url
    try { url = new URL(base, location.href) } catch (e) {
      url = new URL('https://pay.hotmart.com/Y108812836C?checkoutMode=10&countrycode=IT')
    }
    var page = new URLSearchParams(location.search)
    var keep = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid', 'src', 'sck', 'xcod']
    for (var i = 0; i < keep.length; i++) {
      var k = keep[i]
      if (page.get(k) && !url.searchParams.get(k)) url.searchParams.set(k, page.get(k))
    }
    var sid = cookie('_lab_s')
    if (sid && !url.searchParams.get('xcod')) url.searchParams.set('xcod', 'lv_' + sid)
    if (data.email) url.searchParams.set('email', data.email)
    if (data.hisName) url.searchParams.set('name', data.hisName)
    return url.toString()
  }

  function fireLead(data) {
    try {
      if (!window.fbq) return
      var fn = (data.hisName || '').trim().split(/\s+/)[0].toLowerCase()
      window.fbq('init', PIXEL_ID, { em: (data.email || '').toLowerCase(), fn: fn })
      var eid = (window.__labEventId && window.__labEventId('lead')) || ('lead.' + Date.now())
      window.fbq('track', 'Lead', {}, { eventID: eid })
    } catch (e) {}
  }

  function payload(data) {
    var page = new URLSearchParams(location.search)
    var utm = {}
    ;['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid'].forEach(function (k) {
      if (page.get(k)) utm[k] = page.get(k)
    })
    return {
      oferta: OFERTA,
      name: data.hisName || '',
      email: data.email || '',
      birthDate: data.hisBirthDate || '',
      lang: data.lang || LANG,
      page: location.href.split('#')[0],
      referrer: document.referrer || '',
      utm: utm,
      xcod: cookie('_lab_s') ? ('lv_' + cookie('_lab_s')) : '',
      ts: new Date().toISOString()
    }
  }

  function submitLead(data) {
    return new Promise(function (resolve) {
      if (!LEAD_URL) { resolve(); return }
      var done = false
      var finish = function () { if (done) return; done = true; resolve() }
      setTimeout(finish, 2500)
      try {
        fetch(LEAD_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload(data)),
          keepalive: true
        }).then(function () { finish() }, function () { finish() })
      } catch (e) { finish() }
    })
  }

  window.FlickLead = {
    submit: function (data) {
      fireLead(data)
      var dest = checkoutUrl(href, data)
      return submitLead(data).then(function () { return dest })
    }
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault()
    if (sending) return
    var name = nameIn.value.replace(/\s+/g, ' ').trim()
    var birth = birthIn.value.trim()
    var email = emailIn.value.trim()
    var okName = name.length >= 2
    var okBirth = validDate(birth)
    var okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)
    mark('flk-fn', okName); mark('flk-fb', okBirth); mark('flk-fe', okEmail)
    if (!okName) return nameIn.focus()
    if (!okBirth) return birthIn.focus()
    if (!okEmail) return emailIn.focus()
    if (suggest(email) && sugBlockedFor !== email) {
      sugBlockedFor = email
      showSug(email)
      return emailIn.focus()
    }

    sending = true
    go.disabled = true
    go.textContent = LOADING
    var data = { hisName: name, hisBirthDate: birth, email: email, lang: LANG }
    var fallback = checkoutUrl(href || (document.querySelector('a[href*="pay.hotmart"], a[href*="pay.cakto"]') || {}).href || 'https://pay.hotmart.com/Y108812836C?checkoutMode=10&countrycode=IT', data)
    var done = function (h) { window.location.href = h || fallback }
    if (window.FlickLead && typeof window.FlickLead.submit === 'function') {
      window.FlickLead.submit(data).then(done, function () { done(fallback) })
    } else {
      done(fallback)
    }
    setTimeout(function () { sending = false; go.disabled = false; go.textContent = BUTTON }, 8000)
  })
  window.addEventListener('pageshow', function (e) {
    if (e.persisted) { sending = false; go.disabled = false; go.textContent = BUTTON }
  })
})()
