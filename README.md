# ECB 톤 → 자산가격 재현 발표자료

Schmeling & Wagner (2025) *"Does Central Bank Tone Move Asset Prices?"* (JFQA 60(1), 36–67) 재현 발표 슬라이드.

## 구성
모듈형 HTML 프레젠테이션 — 전체 디자인/CSS는 공유하고, 각 슬라이드 콘텐츠는 독립 파일로 분리하여 빠르게 수정 가능.

```
index.html        shell (CSS 링크 + 슬라이드 모듈 로드 + app.js)
css/style.css     공유 디자인 (cream 스타일)
app.js            슬라이드 렌더 + 네비게이션 (← / → · 화살표 · 도트 · 진행바)
slides/           각 슬라이드 = 독립 모듈 (window.SLIDES.push)
  00-cover … 17-qa.js
발표대본.md        슬라이드별 발표 대본 + 예상 Q&A
```

## 발표 흐름 (18 슬라이드)
- **Part 1 · 논문 소개**: Abstract · ECB와 기자회견 · 톤 개념 · 부정 단어
- **Part 2 · 실험 방식과 결과**: 핵심 회귀 · 주식 · 국채 · 변동성/신용 · Risk-based channel
- **Part 3 · 나의 재현**: 범위 · 데이터/QC · 톤 검증 · Table 5 · full-spec · OOS · 결론
- **Q&A**

## 슬라이드 수정 방법
`slides/NN-name.js` 파일 하나만 열어 `html` 템플릿 문자열을 편집하면 됩니다. 전체 디자인은 `css/style.css`에서 일괄 관리.

## 로컬 실행
별도 서버 없이 `index.html`을 브라우저로 바로 열면 됩니다. (각 슬라이드가 `<script>`로 로드되어 file:// 에서도 동작)

---
디자인·구조 참고: [tensw/digital_brosure](https://github.com/tensw/digital_brosure)
