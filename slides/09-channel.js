(window.SLIDES=window.SLIDES||[]).push({
  part:"Part 2 · 논문의 실험 방식과 결과",
  html:`
    <span class="eyebrow market">왜 그런가 — Risk-Based Channel (결론)</span>
    <h2 class="title">톤 → 투자자 <span class="hl">위험회피 ↓</span> → 네 시장 동시 반응</h2>
    <div class="cards c3">
      <div class="card" style="border-color:var(--ecb)"><div class="ic">❌</div><div class="ct" style="color:var(--ecb)">① 단순 할인율</div>
        <div class="cd">주가↑만 설명. 채권 수익률 동반 상승 설명 못함 → 기각</div></div>
      <div class="card" style="border-color:var(--ecb)"><div class="ic">❌</div><div class="ct" style="color:var(--ecb)">② 정보 효과</div>
        <div class="cd">주가·금리 동반은 설명되나 VRP 하락 설명 못함. 정보충격 통제해도 톤 효과 유지 → 기각</div></div>
      <div class="card" style="border-color:var(--market); background:linear-gradient(135deg,#FFF6E0,#FCEBDF);"><div class="ic">✅</div><div class="ct" style="color:var(--market)">③ Risk-based</div>
        <div class="cd">위험감수 ↑ → 모든 위험 프리미엄 동시 축소. 네 패턴을 <b>일관되게</b> 설명 → <b>결론</b></div></div>
    </div>
    <div class="result-block">
      <div class="rt">📊 Table 8 — 정책·정보 충격(Jarociński-Karadi)을 통제해도 톤은 살아남는다</div>
      <table>
        <tr><th>종속</th><th>ESX50</th><th>2Y Bund</th><th>VSTOXX</th><th>VRP</th><th>Credit(Fin)</th></tr>
        <tr><td class="lab">β(Δτ)</td><td class="pos">+0.27</td><td class="pos">+0.01</td><td class="neg">−0.96</td><td class="neg">−94.8</td><td class="neg">−0.02</td></tr>
        <tr><td class="lab">t</td><td>[2.27]</td><td>[2.75]</td><td>[−2.05]</td><td>[−1.96]</td><td>[−2.68]</td></tr>
      </table>
    </div>
    <p class="center"><span class="big-line">"Monetary policy is 98% talk"의 실증적 메커니즘</span></p>`
});
