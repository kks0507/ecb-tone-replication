(window.SLIDES=window.SLIDES||[]).push({
  part:"Part 3 · 나의 재현",
  html:`
    <span class="eyebrow">재현 범위 — 무엇을, 어디까지</span>
    <h2 class="title">표본 <span class="hl2">2007–2021</span>, 주식·국채 일별, Table 5 베이스라인</h2>
    <p>재현 범위를 다음과 같이 좁혔습니다: <strong>(i) 주식·국채 일별 수익률</strong>, <strong>(ii) Table 5 베이스라인 회귀</strong>가 핵심 산출물.</p>
    <h3>표본 시작이 2007인 이유 (데이터 선정)</h3>
    <table>
      <tr><th>데이터</th><th>소스</th><th>일별 시작</th><th>판정</th></tr>
      <tr><td class="lab">EuroStoxx 50 (종속변수)</td><td>yfinance ^STOXX50E</td><td>2007-03-30</td><td class="mid">⛔ binding</td></tr>
      <tr><td class="lab">독일 Bund 2/5/10Y</td><td>Bundesbank</td><td>1997-08</td><td class="ok">충분</td></tr>
      <tr><td class="lab">Altavilla EA-MPD 4F</td><td>ECB 공식</td><td>2002</td><td class="ok">충분</td></tr>
    </table>
    <p class="small">종속변수(EuroStoxx 50)의 무료 일별 데이터가 2007-03-30부터 제공 → 이것이 표본 시작을 결정.
      논문 원표본(1999–2021) 중 1999–2006은 데이터 가용성으로 제외(한계로 명시). 2007–2021 ≈ <strong>151 PC</strong>(통계력 충분).</p>
    <div class="cards c3" style="margin-top:14px;">
      <div class="card"><div class="ct">P1 재현</div><div class="big">2007–21</div><div class="cd">논문과 중첩 → 수치 대조</div></div>
      <div class="card"><div class="ct">P2 OOS</div><div class="big">2022–26</div><div class="cd">논문 밖 → 일반화 검증</div></div>
      <div class="card"><div class="ct">파이프라인</div><div class="big">8단계</div><div class="cd">수집→QC→톤→시장→회귀</div></div>
    </div>`
});
