(window.SLIDES=window.SLIDES||[]).push({
  part:"Part 3 · 나의 재현",
  html:`
    <span class="eyebrow">결론과 한계</span>
    <h2 class="title">좁힌 범위 안에서 <span class="hl">핵심 결과 재현</span></h2>
    <div class="verdict">
      <div class="vt">✅ 긍정 톤은 주가·금리를 동시에 끌어올린다 = 위험 프리미엄 채널</div>
      <div class="vb">주식 β&gt;0(1σ→+36bp ≈ 논문 +33bp) · 국채 전 만기 유의 · full-spec에서 β 안정·주식 t=2.90.
        논문(2007–2021 중첩)과 <b>방향·경제적 크기·통제 견고성</b>에서 일치.</div>
    </div>
    <div class="warnbox">
      <b>정직한 한계</b>
      <ul style="margin:6px 0 0 18px; line-height:1.7;">
        <li>표본 2007–2021(151 PC) — 논문 1999–2021(241). 1999–2006은 데이터 가용성으로 제외.</li>
        <li>주식 단변량 유의성 marginal(t=1.59) — full-spec 통제 시 t=2.90으로 해결.</li>
        <li>OOS 2022–2026은 레짐 변화로 패턴 약화(작은 표본 + 인상 사이클).</li>
        <li>정확한 Altavilla 회전 라벨·Jarociński·인트라데이·옵션IV·신용은 스코프 밖(향후 확장).</li>
      </ul>
    </div>
    <div class="cards c3">
      <div class="card"><div class="ic">📓</div><div class="ct">재현 노트북</div><div class="cd">톤·회귀·OOS 직접 실행</div></div>
      <div class="card"><div class="ic">📄</div><div class="ct">재현 보고서</div><div class="cd">8개 섹션 + full-spec 해설</div></div>
      <div class="card"><div class="ic">⚙️</div><div class="ct">파이프라인</div><div class="cd">01~09 스크립트 · 전수 QA</div></div>
    </div>`
});
