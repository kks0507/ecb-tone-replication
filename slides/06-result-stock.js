(window.SLIDES=window.SLIDES||[]).push({
  part:"Part 2 · 논문의 실험 방식과 결과",
  html:`
    <span class="eyebrow market">발견 ① 주식 (Table 5, Figure 1)</span>
    <h2 class="title">긍정 톤이면 EuroStoxx 50이 <span class="hl">+33 bp</span> 더 오른다</h2>
    <div class="result-block">
      <div class="rt">📊 Table 5 — ESX50 ~ Δτ (통제변수를 바꿔도 β는 거의 불변)</div>
      <table>
        <tr><th>Spec</th><th>1 단변량</th><th>2 +정책액션</th><th>3 +텍스트</th><th>5 +Jarociński</th><th>6 +Altavilla</th></tr>
        <tr><td class="lab">β (Δτ)</td><td class="pos">+0.44</td><td class="pos">+0.44</td><td class="pos">+0.46</td><td class="pos">+0.47</td><td class="pos">+0.54</td></tr>
        <tr><td class="lab">t [HC0]</td><td>[2.34]</td><td>[2.65]</td><td>[2.64]</td><td>[2.71]</td><td>[2.82]</td></tr>
        <tr><td class="lab">Adj R²</td><td>3.2%</td><td>7.3%</td><td>6.7%</td><td>7.7%</td><td>11.5%</td></tr>
      </table>
    </div>
    <p>Δτ가 1σ 더 긍정적이면 PC 당일 ESX50이 <strong>약 33 bp ↑</strong> (연 환산 2.6~3.3% — 지수 연평균 수익률과 맞먹는 크기).
      <strong>통제를 무엇을 넣든 β는 0.44~0.54로 안정</strong> → 톤은 정책·정보 충격에 흡수되지 않는 <b class="bk">독립 채널</b>.</p>
    <div class="tip">💡 <b>Figure 1:</b> 전체 평균은 PC 전 상승 드리프트가 PC 이후 <b>반전</b>됩니다(FOMC와 정반대 — Lucca-Moench 2015 대비). 톤으로 나누면 Δτ&gt;0 회의는 오르고 Δτ&lt;0 회의는 떨어져 두 갈래가 뚜렷이 갈라집니다.</div>`
});
