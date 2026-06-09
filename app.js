/* ============================================================
   app.js — 슬라이드 렌더러 + 네비게이션
   window.SLIDES (각 slides/*.js 가 push) 를 읽어 덱을 구성.
   가로 전환 · 키보드(←/→, Space) · 화살표 · 도트 · 진행바.
   ============================================================ */
(function () {
  var SLIDES = window.SLIDES || [];
  var deck = document.getElementById('deck');
  var current = 0;

  // 슬라이드 렌더
  SLIDES.forEach(function (s, i) {
    var sec = document.createElement('section');
    sec.className = 'slide' + (s.cover ? ' cover' : '') + (i === 0 ? ' active' : '');
    sec.setAttribute('data-index', i);
    var part = s.part ? '<div class="partbar"><span>' + s.part + '</span></div>' : '';
    sec.innerHTML = part + '<div class="slide-inner">' + s.html + '</div>';
    deck.appendChild(sec);
  });

  var slides = Array.prototype.slice.call(document.querySelectorAll('.slide'));
  var total = slides.length;

  // 진행바
  var prog = document.createElement('div'); prog.className = 'progress'; document.body.appendChild(prog);
  // 화살표
  var aL = document.createElement('button'); aL.className = 'nav-arrow left'; aL.innerHTML = '‹'; aL.setAttribute('aria-label', '이전');
  var aR = document.createElement('button'); aR.className = 'nav-arrow right'; aR.innerHTML = '›'; aR.setAttribute('aria-label', '다음');
  document.body.appendChild(aL); document.body.appendChild(aR);
  aL.onclick = function () { go(current - 1); };
  aR.onclick = function () { go(current + 1); };
  // 카운터
  var counter = document.createElement('div'); counter.className = 'counter'; document.body.appendChild(counter);
  // 도트
  var dotsWrap = document.createElement('div'); dotsWrap.className = 'dots';
  slides.forEach(function (_, i) {
    var d = document.createElement('button'); d.className = 'dot' + (i === 0 ? ' active' : '');
    d.setAttribute('aria-label', '슬라이드 ' + (i + 1));
    d.onclick = function () { go(i); };
    dotsWrap.appendChild(d);
  });
  document.body.appendChild(dotsWrap);
  var dots = Array.prototype.slice.call(dotsWrap.children);

  function go(n) {
    n = Math.max(0, Math.min(total - 1, n));
    if (n === current) return;
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = n;
    slides[current].classList.add('active');
    slides[current].scrollTop = 0;
    dots[current].classList.add('active');
    update();
  }
  function update() {
    prog.style.width = ((current + 1) / total * 100) + '%';
    counter.textContent = (current + 1) + ' / ' + total;
  }
  window.go = go;

  document.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); go(current + 1); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); go(current - 1); }
    else if (e.key === ' ' && !e.shiftKey) { e.preventDefault(); go(current + 1); }
    else if (e.key === 'Home') { go(0); }
    else if (e.key === 'End') { go(total - 1); }
  });
  update();
})();
