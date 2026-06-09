(window.SLIDES=window.SLIDES||[]).push({
  part:"Part 3 · 나의 재현",
  html:`
    <span class="eyebrow">핵심 결과 — Table 5 베이스라인 회귀</span>
    <h2 class="title">Δτ 1σ → ESX50 <span class="hl">+35.9 bp</span> (논문 +33 bp)</h2>
    <div class="result-block">
      <div class="rt">📊 주식 EuroStoxx 50 (White HC0)</div>
      <table>
        <tr><th>스펙</th><th>β (Δτ)</th><th>t [HC0]</th><th>adj R²</th><th>N</th></tr>
        <tr><td class="lab">spec 1 (단변량)</td><td class="pos">+0.593</td><td>1.59</td><td>3.0%</td><td>147</td></tr>
        <tr><td class="lab">spec 2 (+ Δτ<sub>t−1</sub>)</td><td class="pos">+0.742</td><td>1.94</td><td>5.6%</td><td>147</td></tr>
        <tr><td class="lab" style="background:#EAF3FB">논문 spec 1</td><td class="pos">+0.44</td><td>2.34</td><td>3.2%</td><td>240</td></tr>
      </table>
    </div>
    <p>부호(+)·경제적 크기 재현 — <strong>1σ 효과 +35.9 bp ≈ 논문 +33 bp</strong>.</p>
    <div class="result-block">
      <div class="rt">📊 국채 독일 Bund 수익률 변화 (bp) — 전 만기 유의</div>
      <table>
        <tr><th>만기</th><th>2Y</th><th>5Y</th><th>10Y</th></tr>
        <tr><td class="lab">β (Δτ)</td><td class="pos">+1.44</td><td class="pos">+1.52</td><td class="pos">+1.40</td></tr>
        <tr><td class="lab">t [HC0]</td><td class="ok">3.33</td><td class="ok">3.69</td><td class="ok">3.07</td></tr>
      </table>
    </div>
    <p class="center"><span class="big-line">긍정 톤 → 주가 ↑ <b>그리고</b> 금리 ↑ (동반상승) = 위험 프리미엄 채널 재현</span></p>`
});
