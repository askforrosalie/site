;(function () {
      var LANG = "it", LOADING = "Sto preparando il tuo rituale…", BUTTON = "✨ Lancia il mio incantesimo"
      var ov = document.getElementById('flk-ov'), form = document.getElementById('flk-form')
      var nameIn = document.getElementById('flk-name'), birthIn = document.getElementById('flk-birth')
      var noDate = document.getElementById('flk-nodate'), emailIn = document.getElementById('flk-email')
      var go = document.getElementById('flk-go')
      var href = null, sending = false

      function open(h) {
        href = h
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
      // O tracker do dash chama isto no clique do botão de compra
      window.flickLeadOpen = open

      document.getElementById('flk-x').addEventListener('click', close)
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !ov.hidden) close() })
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

      // DD/MM/AAAA enquanto digita
      birthIn.addEventListener('input', function () {
        var d = birthIn.value.replace(/\D/g, '').slice(0, 8)
        birthIn.value = d.length > 4 ? d.slice(0, 2) + '/' + d.slice(2, 4) + '/' + d.slice(4) : d.length > 2 ? d.slice(0, 2) + '/' + d.slice(2) : d
      })
      noDate.addEventListener('change', function () {
        birthIn.disabled = noDate.checked
        if (noDate.checked) { birthIn.value = ''; mark('flk-fb', true) }
      })

      function mark(id, ok) { document.getElementById(id).classList.toggle('flk-bad', !ok) }
      // O erro some assim que ela começa a corrigir o campo
      ;[['flk-name', 'flk-fn'], ['flk-birth', 'flk-fb'], ['flk-email', 'flk-fe']].forEach(function (p) {
        document.getElementById(p[0]).addEventListener('input', function () { mark(p[1], true) })
      })
      // Erro de digitação no domínio (homail.com, gmial.com, gmail.con...): sugere a correção.
      // Segura o envio uma vez; se ela enviar de novo, segue com o que digitou.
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

      form.addEventListener('submit', function (e) {
        e.preventDefault()
        if (sending) return
        var name = nameIn.value.replace(/\s+/g, ' ').trim()
        var birth = birthIn.value.trim()
        var email = emailIn.value.trim()
        var okName = name.length >= 2
        var okBirth = noDate.checked || !birth || validDate(birth)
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
        var data = { hisName: name, hisBirthDate: (noDate.checked || !birth) ? '' : birth, email: email, lang: LANG }
        var fallback = href || (document.querySelector('a[href*="pay.hotmart"], a[href*="pay.cakto"]') || {}).href
        var done = function (h) { window.location.href = h || fallback }
        // Sem o tracker (bloqueado ou fora do ar), segue pro checkout mesmo assim
        if (window.FlickLead && typeof window.FlickLead.submit === 'function') {
          window.FlickLead.submit(data).then(done, function () { done(fallback) })
        } else {
          done(fallback)
        }
        // Se voltar do checkout pelo botão "voltar", o formulário fica utilizável de novo
        setTimeout(function () { sending = false; go.disabled = false; go.textContent = BUTTON }, 8000)
      })
      window.addEventListener('pageshow', function (e) {
        if (e.persisted) { sending = false; go.disabled = false; go.textContent = BUTTON }
      })
    })()
