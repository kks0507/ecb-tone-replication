(window.SLIDES=window.SLIDES||[]).push({
  part:"Part 3 · 나의 재현",
  html:`
    <span class="eyebrow">full-spec — 통제를 넣어도 톤 효과가 살아남는가</span>
    <h2 class="title">통제 추가 → 주식 t <span class="hl">1.59 → 2.90</span> (유의해짐)</h2>
    <p class="small">통제 추가 = 관측치 제거가 아니라 <b>설명변수 추가</b>(정책충격·문구변화 흡수). 정책충격은 EA-MPD(Altavilla) OIS 주성분 — <b>OLS 회전 불변</b>이라 4-factor 통제와 동일.</p>
    <table>
      <tr><th>종속</th><th>spec1 단변량</th><th>spec2 +Δτ<sub>t−1</sub></th><th>spec3 +텍스트</th><th>spec4 +정책충격</th></tr>
      <tr><td class="lab">주식 ESX50 β</td><td class="pos">+0.59</td><td class="pos">+0.74</td><td class="pos">+0.77</td><td class="pos">+0.89</td></tr>
      <tr><td class="lab">　[t, HC0]</td><td>[1.59]</td><td>[1.94]</td><td>[2.07]</td><td class="ok">[2.90]</td></tr>
      <tr><td class="lab">　adj R²</td><td>3.0%</td><td>5.6%</td><td>4.6%</td><td>18.3%</td></tr>
      <tr><td class="lab" style="background:#EAF3FB">국채 10Y β</td><td class="pos">+1.40</td><td class="pos">+1.46</td><td class="pos">+1.37</td><td class="pos">+1.41</td></tr>
      <tr><td class="lab" style="background:#EAF3FB">　[t, HC0]</td><td class="ok">[3.07]</td><td class="ok">[3.10]</td><td class="ok">[2.84]</td><td class="ok">[2.92]</td></tr>
    </table>
    <div class="verdict">
      <div class="vt">✅ 톤은 정책충격·문구변화에 흡수되지 않는 독립 채널</div>
      <div class="vb"><b>① β가 죽지 않는다</b> — 주식 β 양 유지(+0.59→+0.89), 국채 β 거의 불변(+1.40→+1.41).
        <b>② 주식 t가 오히려 커진다</b>(1.59→2.90) — 통제가 잡음 흡수(adjR² 3%→18%)해 표준오차↓ → 톤 신호 또렷.
        → 논문 Table 5 핵심("통제해도 β 안정") 재현. 이전에 marginal하던 주식 유의성도 해결.</div>
    </div>`
});
