(window.SLIDES=window.SLIDES||[]).push({
  part:"Part 3 · 나의 재현",
  html:`
    <span class="eyebrow">방향성 검증 &amp; Out-of-Sample (2022–2026)</span>
    <h2 class="title">논문 구간은 <span class="hl">방향 일치</span>, 논문 밖은 <span class="hl2">레짐 의존</span></h2>
    <table>
      <tr><th>표본</th><th>주식 β [t]</th><th>2Y β [t]</th><th>10Y β [t]</th><th>방향성</th></tr>
      <tr><td class="lab">재현 2007–2021 <span class="small">(N≈148)</span></td><td class="pos">+0.59 [1.59]</td><td class="pos">+1.44 [3.33]</td><td class="pos">+1.40 [3.07]</td><td class="ok">✅ 전부 양</td></tr>
      <tr><td class="lab">전체 2007–2026 <span class="small">(N≈183)</span></td><td class="pos">+0.49 [1.56]</td><td class="pos">+0.80 [1.75]</td><td class="pos">+1.27 [2.86]</td><td class="ok">✅ 전부 양</td></tr>
      <tr><td class="lab">OOS 2022–2026 <span class="small">(N=35)</span></td><td>+0.06 [0.16]</td><td class="neg">−2.16 [−1.61]</td><td>+0.65 [0.48]</td><td class="mid">⚠️ 부호 혼재</td></tr>
    </table>
    <div class="tip">💡 <b>방향성:</b> 논문과 겹치는 재현·전체 구간에서 주가·국채 β가 <strong>모두 양(논문 방향)</strong>, 1σ 효과 +36bp≈논문 +33bp. <b>방향성은 올바르게 재현</b>.</div>
    <div class="warnbox">⚠️ <b>OOS 2022–2026은 깨끗이 이어지지 않음(정직 보고):</b> 주식 ≈0, 단기금리(2Y) 오히려 음(−2.16).
      원인 추정: ① 표본 극소(35건) ② <strong>레짐 변화</strong> — 고인플레·급격한 인상→인하 사이클에서 단기금리가 정책기대에 지배되어 톤–금리 관계 약화·반전.
      → 톤의 위험 프리미엄 채널은 <b>레짐 의존적</b>일 가능성.</div>`
});
