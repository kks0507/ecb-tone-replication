(window.SLIDES=window.SLIDES||[]).push({
  part:"예상 질문과 답변 (Q&A)",
  html:`
    <span class="eyebrow market">예상 질문과 답변</span>
    <h2 class="title">핵심 Q&amp;A</h2>
    <div class="qa"><div class="q">왜 논문처럼 1999년부터가 아니라 2007–2021인가요?</div>
      <div class="a">종속변수 EuroStoxx 50의 무료·재현가능 일별 데이터가 <b>2007-03-30부터</b> 제공됩니다(Altavilla 통제도 2002~). 표본 시작을 결정한 binding 제약이며, 방향성·경제적 크기는 논문과 일치합니다.</div></div>
    <div class="qa"><div class="q">주식 t값(1.59)이 논문(2.34)보다 낮은데 재현 실패 아닌가요?</div>
      <div class="a">부호·경제적 크기는 재현됩니다(1σ→+36bp ≈ 논문 +33bp). t가 낮았던 건 표본이 작아서(147 vs 240)이고, <b>full-spec 통제를 넣으면 t=2.90으로 유의</b>해집니다(논문 2.34 상회).</div></div>
    <div class="qa"><div class="q">full-spec 통제는 2008 위기를 제외한 건가요?</div>
      <div class="a">아니요. 통제는 관측치를 빼는 게 아니라 <b>설명변수를 추가</b>하는 것입니다(위기 포함 그대로). 정책충격·문구변화를 흡수해 순수 톤 효과만 남기며, 그 결과 잡음이 줄어 t값이 오릅니다.</div></div>
    <div class="qa"><div class="q">Altavilla 4-factor를 정확히 안 쓰고 주성분을 썼는데 괜찮나요?</div>
      <div class="a">OLS에서 통제는 <b>회전 불변</b>입니다. Altavilla 4-factor는 EA-MPD OIS 변화 주성분의 직교 회전이므로, 주성분을 통제하면 Δτ 계수가 4-factor를 통제한 것과 동일합니다.</div></div>
    <div class="qa"><div class="q">톤 효과가 단순 '주가 오름'이 아니라는 증거는?</div>
      <div class="a">긍정 톤일 때 <b>주가↑와 국채 금리↑가 동시에</b> 발생합니다. 단순 할인율 효과라면 반대 방향(금리↓)이어야 합니다. 동반 상승 = 위험 프리미엄 채널의 증거입니다.</div></div>
    <div class="qa"><div class="q">OOS(2022–2026)가 안 맞으면 재현이 틀린 것 아닌가요?</div>
      <div class="a">OOS는 논문 표본 밖입니다. 표본이 극소(35건)이고 고인플레·인상 사이클이라는 <b>레짐 변화</b>로 약화된 것으로, 논문 구간에서는 일치합니다. 오히려 채널의 레짐 의존성을 시사하는 발견입니다.</div></div>`
});
