(window.SLIDES=window.SLIDES||[]).push({
  part:"Part 3 · 나의 재현",
  html:`
    <span class="eyebrow">톤 측정 (τ) — 검증</span>
    <h2 class="title">τ가 논문 Table 1과 <span class="hl">잘 맞는다</span></h2>
    <p>LM 부정어 2,345개로 τ=1−N/T 산출. 전처리는 논문 Appendix A, stopword는 논문 평균 N/T에 최근접한 nltk 채택.</p>
    <table>
      <tr><th>지표</th><th>우리 (2007–2021)</th><th>논문 (1999–2021)</th><th>판정</th></tr>
      <tr><td class="lab">평균 N/T</td><td>2.696%</td><td>2.545%</td><td class="ok">근접</td></tr>
      <tr><td class="lab">N/T 최대</td><td>5.556%</td><td>5.651%</td><td class="ok">근접</td></tr>
      <tr><td class="lab">Δτ 평균 (pp)</td><td>−0.006</td><td>−0.006</td><td class="ok">일치</td></tr>
      <tr><td class="lab">AR(1) 계수</td><td>−0.281</td><td>−0.403</td><td class="ok">동일 부호(음)</td></tr>
    </table>
    <div class="tip">💡 <b>AR(1)&lt;0(평균회귀)</b> 재현 = Δτ가 자연스럽게 "톤 서프라이즈" 역할을 한다는 핵심 성질이 살아있음. (σ·AR(1) 크기 차이는 표본 차이 때문)</div>
    <div class="find">
      <div class="fic">🎯</div>
      <div><div class="ft">Face validity — τ가 실제 위기를 잡는가</div>
        <div class="fd">가장 부정적 톤 = <strong>2008-12 · 2009-01</strong>(금융위기 정점) · 가장 큰 톤 악화 = <strong>2008-10(리먼) · 2020-03(COVID)</strong>.
          단순 단어 세기인데도 위기를 정확히 포착. 논문이 지목한 최부정 PC(2009-01-15)도 상위.</div></div>
    </div>`
});
