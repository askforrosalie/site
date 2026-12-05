;(function () {
      var lb = document.getElementById('flk-lb'), img = lb.querySelector('img'), x = document.getElementById('flk-lb-x')
      var startX = 0, startY = 0
      function closeLb() {
        lb.hidden = true
        img.removeAttribute('src')
        if (document.getElementById('flk-ov').hidden) document.body.classList.remove('flk-lock')
      }
      function openLb(src, alt) {
        img.src = src
        img.alt = alt || ''
        lb.hidden = false
        document.body.classList.add('flk-lock')
      }
      x.addEventListener('click', function (e) { e.stopPropagation(); closeLb() })
      lb.addEventListener('click', closeLb)
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !lb.hidden) closeLb() })
      document.addEventListener('pointerdown', function (e) {
        var t = e.target.closest('.uhh-pf-photo img, img.uhh-tst-photo')
        if (t) { startX = e.clientX; startY = e.clientY }
      })
      document.addEventListener('click', function (e) {
        var t = e.target.closest('.uhh-pf-photo img, img.uhh-tst-photo')
        if (!t) return
        if (Math.abs(e.clientX - startX) > 8 || Math.abs(e.clientY - startY) > 8) return
        e.preventDefault()
        openLb(t.currentSrc || t.src, t.alt)
      })
    })()
