(window.SLIDES=window.SLIDES||[]).push({
  part:"Part 2 · 논문의 실험 방식과 결과",
  html:`
    <span class="eyebrow market">실험 방식 — 한 줄의 회귀가 모든 표의 골격</span>
    <h2 class="title">자산수익률을 <span class="hl">톤 변화</span>로 회귀</h2>
    <div class="eq">R<sub>ESX50, t</sub> = α + β · Δτ<sub>t</sub> + ε<sub>t</sub>
      <span class="lbl">spec 1 (단변량) — PC 당일 EuroStoxx 50 수익률을 톤 변화로 설명</span></div>
    <div class="eq" style="font-size:clamp(14px,1.8vw,17px);">
      R<sub>t</sub> = α + β·Δτ<sub>t</sub> + ρ·Δτ<sub>t−1</sub> + 정책액션 + 정책충격 + 텍스트특성 + PC전 시장상태 + ε<sub>t</sub>
      <span class="lbl">spec 6 (full) — 통제변수를 모두 넣어도 β가 살아남는지 확인</span></div>
    <div class="cards c2">
      <div class="card"><div class="ct" style="color:var(--market)">가설</div>
        <div class="cd">H₀: β = 0 (톤은 효과 없음). 결과는 <strong>β &gt; 0, 강하게 유의</strong>.</div></div>
      <div class="card"><div class="ct" style="color:var(--ecb)">White (1980) HC0</div>
        <div class="cd">이분산 강건 표준오차. PC 평균 간격 23일이라 자기상관 없음 → Newey-West 불필요. 모든 메인 표의 t값 기준.</div></div>
    </div>
    <div class="tip">💡 평균회귀(AR(1)=−0.403) 때문에 <b>Δτ<sub>t−1</sub>를 반드시 통제</b>. 빼먹으면 t값이 달라집니다.</div>`
});
