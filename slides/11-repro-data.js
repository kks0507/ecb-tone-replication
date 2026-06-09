(window.SLIDES=window.SLIDES||[]).push({
  part:"Part 3 · 나의 재현",
  html:`
    <span class="eyebrow">데이터 — 수집과 품질관리(QC)</span>
    <h2 class="title">성명서 <span class="hl">187편</span> 수집 · 전수 QA <span class="hl">0 ERROR</span></h2>
    <p>ECB 공식 아카이브에서 Monetary Policy Statement를 수집, <strong>준비된 성명서 본문만</strong> 추출(Q&amp;A·머리말·꼬리말 제거).</p>
    <div class="cards c3">
      <div class="card"><div class="ct">재현표본 P1</div><div class="big">151</div><div class="cd">2007–2021 PC<br>(월간 2007–14 + 6주 2015–21)</div></div>
      <div class="card"><div class="ct">전수 QA/QC</div><div class="big ok">0</div><div class="cd">ERROR (16개 검사: 요일·갭·중복·Q&amp;A누출·인코딩…)</div></div>
      <div class="card"><div class="ct">제외</div><div class="big">2</div><div class="cd">비통화정책 PC<br>(근거 문서화)</div></div>
    </div>
    <div class="warnbox">⚠️ <b>제외 2편(근거 명시):</b>
      <b>2007-08-02</b> — 정식 기자회견이 아닌 'press briefing'(Trichet 본인 명시) ·
      <b>2014-10-26</b> — 비통화정책 PC(은행 종합평가 발표, 일요일). 연구자 재량 투명성 확보.</div>
    <h3>시장데이터</h3>
    <p>주식 EuroStoxx 50(yfinance) · 국채 독일 Bund 2/5/10Y(Bundesbank). PC 당일 종가-대-종가 수익률(주식)·수익률 변화 bp(국채)로 매칭.
      회귀 가용: 주식 <strong>147/151</strong>, 국채 <strong>150/151</strong>.</p>`
});
