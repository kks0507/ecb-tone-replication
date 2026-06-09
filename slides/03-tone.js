(window.SLIDES=window.SLIDES||[]).push({
  part:"Part 1 · 논문 소개",
  html:`
    <span class="eyebrow ecb">들어가기 전 ② — 가장 중요한 개념: '톤(Tone)'</span>
    <h2 class="title">톤 = <span class="hl">"부정 단어가 전체의 몇 %인가"</span></h2>
    <div class="talk">
      <div class="bubble careful"><span class="tag">😟 부정 톤</span>"global imbalances, <b class="bk">disorderly correction, weaker than expected, financial market volatility</b>…"</div>
      <div class="bubble sure"><span class="tag">😊 덜 부정 톤</span>"economic activity continues, growth is expected to recover, prices remain stable…"</div>
    </div>
    <div class="eq">τ<sub>t</sub> = 1 − N<sub>t</sub> / T<sub>t</sub>
      <span class="lbl">N = 부정 단어 수 · T = 총 단어 수 · τ가 높을수록 덜 부정적 = "더 긍정적"</span></div>
    <p>시장이 반응하는 건 톤의 절대값이 아니라 <strong>전 회의 대비 변화</strong> →
      <b class="bk">Δτ = τ<sub>t</sub> − τ<sub>t−1</sub></b> (이게 모든 회귀의 핵심 변수).</p>
    <div class="tip">💡 <b>왜 '부정 단어'만 세나?</b> (Loughran &amp; McDonald 2016)
      ① 긍정어는 자주 부정됨("낙관적이지 <b>않다</b>") ② 나쁜 뉴스는 긍정어로 포장됨("위험에 <b>주의</b>").
      → 부정어만 신뢰성 있음.</div>`
});
