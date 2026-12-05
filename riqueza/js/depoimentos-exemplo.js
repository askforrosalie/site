/* Componente de depoimentos (S02 carrossel + S11 cards). Dados em it/depoimentos-exemplo.json. */
;(function () {
  var hosts = document.querySelectorAll('[data-componente="depoimentos-exemplo"]')
  if (!hosts.length) return
  var SVG_OK = '<svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.4" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"></circle><path d="m8.5 12.2 2.4 2.4 4.6-4.9"></path></svg>'
  var SVG_CK = '<svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="3" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"></path></svg>'
  var SVG_PH = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z"/><path d="M18.5 16.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/></svg>'
  function el(tag, cls, bloco, text) {
    var e = document.createElement(tag)
    if (cls) e.className = cls
    if (bloco) e.setAttribute('data-bloco', bloco)
    if (text != null) e.textContent = text
    return e
  }
  function withIcon(tag, cls, bloco, svg, text) {
    var e = el(tag, cls, bloco); e.innerHTML = svg; e.appendChild(document.createTextNode(text)); return e
  }
  function stars(n, ch) { return new Array((n || 5) + 1).join(ch || '★') }
  function carrossel(host, d) {
    d.carrossel.forEach(function (c) {
      var card = el('div', 'uhh-tst-card'), body = el('div', 'uhh-tst-body'), foto
      var fsrc = d.attivo ? c.foto : c.foto_pubblicato
      if (fsrc) {
        foto = document.createElement('img')
        foto.className = 'uhh-tst-photo'; foto.alt = c.alt || ''; foto.width = 80; foto.height = 80
        foto.decoding = 'async'; foto.loading = 'lazy'; foto.src = fsrc
      } else {
        foto = el('span', 'uhh-tst-photo uhh-tst-badge'); foto.setAttribute('aria-hidden', 'true'); foto.innerHTML = SVG_PH
      }
      var cont = el('div', 'uhh-tst-content')
      if (d.attivo) cont.appendChild(el('span', 'uhh-tst-stars', 'S02-UI01', stars(c.stelle, d.etichette.stella)))
      cont.appendChild(el('p', 'uhh-tst-quote', c.ids.quote, txtOf(d, c.ids.quote)))
      cont.appendChild(el('span', 'uhh-tst-name', c.ids.name, txtOf(d, c.ids.name)))
      body.appendChild(foto); body.appendChild(cont); card.appendChild(body)
      if (d.attivo) card.appendChild(withIcon('span', 'uhh-tst-verified', 'S02-UI02', SVG_OK, d.etichette.verificata))
      host.appendChild(card)
    })
  }
  function cards(host, d) {
    d.cards.forEach(function (c) {
      var card = el('div', 'uhh-pf-card'), ph = el('div', 'uhh-pf-photo')
      var fsrc = d.attivo ? c.foto : c.foto_pubblicato
      if (fsrc) {
        var im = document.createElement('img'); im.alt = d.attivo ? (c.alt || '') : (c.alt_pubblicato || ''); im.decoding = 'async'; im.loading = 'lazy'; im.src = fsrc; ph.appendChild(im)
      } else { ph.classList.add('uhh-pf-ph'); ph.innerHTML = SVG_PH }
      var body = el('div', 'uhh-pf-body'), top = el('div', 'uhh-pf-top')
      if (d.attivo) top.appendChild(el('span', 'uhh-pf-stars', 'S11-UI01', stars(c.stelle, d.etichette.stella)))
      top.appendChild(withIcon('span', 'uhh-pf-badge', c.ids.badge, SVG_CK, txtOf(d, c.ids.badge)))
      var au = el('div', 'uhh-pf-author'), who = el('span', 'uhh-pf-who')
      who.appendChild(el('span', 'uhh-pf-name', c.ids.name, txtOf(d, c.ids.name))); who.appendChild(document.createTextNode(' '))
      who.appendChild(el('span', 'uhh-pf-loc', c.ids.loc, txtOf(d, c.ids.loc)))
      au.appendChild(who); if (d.attivo) au.appendChild(withIcon('span', 'uhh-pf-verified', 'S11-UI02', SVG_OK, d.etichette.verificata))
      body.appendChild(top); body.appendChild(el('p', 'uhh-pf-quote', c.ids.quote, txtOf(d, c.ids.quote))); body.appendChild(au)
      card.appendChild(ph); card.appendChild(body); host.appendChild(card)
    })
  }
  function txtOf(d, id) { var m = d.attivo ? d.esempio : d.pubblicato; return (m && m[id]) || '' }
  function aplicaExemplos(d) {
    if (!d.attivo) return
    Object.keys(d.esempio_html || {}).forEach(function (id) {
      document.querySelectorAll('[data-bloco="' + id + '"]').forEach(function (e) { e.innerHTML = d.esempio_html[id]; e.setAttribute('data-esempio', '1') })
    })
    Object.keys(d.esempio_meta || {}).forEach(function (id) {
      document.querySelectorAll('meta[data-bloco="' + id + '"]').forEach(function (e) { e.setAttribute('content', d.esempio_meta[id]); e.setAttribute('data-esempio', '1') })
    })
  }
  var cache = {}
  hosts.forEach(function (host) {
    var url = host.getAttribute('data-json')
    cache[url] = cache[url] || fetch(url, { cache: 'no-store' }).then(function (r) { return r.json() })
    cache[url].then(function (d) {
      host.textContent = ''
      aplicaExemplos(d)
      if (host.getAttribute('data-parte') === 'carrossel') { carrossel(host, d); esteira(host) }
      else cards(host, d)
    }).catch(function (e) { console.error('depoimentos-exemplo:', e) })
  })

  /* Esteira contínua (regra do Vini): anda sozinha, devagar, loop sem emenda, só bolinhas, sem setas.
     JS compartilhado: vale em /it-claro/ e /it/. Sobrevive ao rebuild da paleta. */
  function esteira(track) {
    if (!track || track.getAttribute('data-esteira') === '1') return
    var cards = track.querySelectorAll(':scope > .uhh-tst-card')
    var n = cards.length
    if (n < 2) return
    track.setAttribute('data-esteira', '1')
    track.classList.add('is-esteira')
    for (var i = 0; i < n; i++) {
      var k = cards[i].cloneNode(true)
      k.setAttribute('aria-hidden', 'true')
      k.setAttribute('inert', '')
      track.appendChild(k)
    }
    var dotsHost = document.getElementById('uhhTstDots') || (track.parentElement && track.parentElement.querySelector('.uhh-tst-dots'))
    var dots = []
    if (dotsHost) {
      dotsHost.textContent = ''
      for (var d = 0; d < n; d++) {
        var b = document.createElement('button')
        b.type = 'button'
        b.className = 'uhh-tst-dot' + (d === 0 ? ' is-on' : '')
        b.setAttribute('tabindex', '-1')
        b.setAttribute('aria-label', 'Depoimento ' + (d + 1) + ' di ' + n)
        dotsHost.appendChild(b)
        dots.push(b)
      }
    }
    var setW = 0, stride = 0, hover = false, drag = false, vis = true
    var last = performance.now(), acc = 0, reduced = false
    try { reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches } catch (e) {}
    function medida() {
      if (!track.children[n]) return
      setW = track.children[n].offsetLeft - track.children[0].offsetLeft
      stride = n ? setW / n : 0
    }
    function wrap() {
      if (setW <= 0) return
      if (track.scrollLeft >= setW) track.scrollLeft -= setW
      else if (track.scrollLeft < 0) track.scrollLeft += setW
    }
    function syncDots() {
      if (!dots.length || stride <= 0) return
      var idx = Math.floor((track.scrollLeft + stride / 2) / stride) % n
      if (idx < 0) idx += n
      for (var i = 0; i < dots.length; i++) dots[i].classList.toggle('is-on', i === idx)
    }
    track.addEventListener('pointerdown', function () { drag = true }, { passive: true })
    track.addEventListener('pointerup', function () { setTimeout(function () { drag = false }, 800) }, { passive: true })
    track.addEventListener('pointercancel', function () { drag = false }, { passive: true })
    track.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') hover = true })
    track.addEventListener('pointerleave', function () { hover = false; drag = false })
    track.addEventListener('scroll', function () { wrap(); syncDots() }, { passive: true })
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (e) { vis = e[0].isIntersecting }).observe(track)
    }
    function onImgs() { medida(); wrap(); syncDots() }
    track.querySelectorAll('img').forEach(function (img) {
      if (!img.complete) img.addEventListener('load', onImgs, { once: true })
    })
    addEventListener('resize', onImgs)
    medida()
    syncDots()
    function tick(now) {
      var dt = Math.min(0.05, (now - last) / 1000)
      last = now
      if (!setW) medida()
      var speed = stride > 0 ? stride / 4.8 : 25
      if (reduced) speed *= 0.6
      if (!hover && !drag && vis && setW > 0) {
        acc += speed * dt
        var px = Math.floor(acc)
        if (px) { track.scrollLeft += px; acc -= px; wrap(); syncDots() }
      }
      requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }
})()
