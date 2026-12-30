# 예시장 AI · 경주마 컨디션 예측 (Paddock AI)

설치형 PWA(Progressive Web App). GitHub Pages 주소:

**https://hakmin0509.github.io/Paddock-ai/**

## 무엇을 하나요

- **예시장 비전 분석** — 경주마 사진(직접 촬영·업로드 또는 샘플 3두)을 스캔해 `걸음·자세 밸런스 / 근육·어깨 탄력 / 눈빛·귀 집중도 / 발한·피로 안정 / 최근 보폭 리듬` 5개 지표(0~100)와 종합 등급(S~D)을 냅니다. 키 없이도 내장 분석 엔진으로 100% 오프라인 동작합니다.
- **10두 출전표 · 승률·켈리** — 600m 스프린트, 보폭 변화, 배당률, 컨디션 점수를 합산해 승률(합계 100%)·가치 지수·Half-Kelly 배분 금액을 계산합니다.
- **적용 논문 7선 & 촬영 팁** — JRA TabTransformer, UPenn 켈리 베팅, 호주·브라질 보폭/부상 필터, 스마트폰 보행 비대칭(2.2mm), EquiFACS 표정, Horse Grimace Scale CNN 등 해외 논문 7편의 DOI·PMC 원문 링크.
- **선택 기능**
  - **Google Gemini 무료 API**(기본 · 추천) — [Google AI Studio](https://aistudio.google.com/apikey)에서 무료 키를 받아 `gemini-3.5-flash-lite`(기본, 대체 `gemini-3.5-pro` / `gemini-3.5-flash`)로 예시장 사진을 분석합니다. 키는 `localStorage`(`paddock_gemini_key`)에만 저장됩니다.
  - OpenAI Vision API(`gpt-6.3-astra`, 대체 `gpt-4o`) 직접 연결 — 키는 `localStorage`(`paddock_openai_key`)에만 저장됩니다.
  - 한국마사회(KRA) 출전표 자동 불러오기 — 공공데이터포털 인증키(무료, 하루 3,000건)를 입력하면 `localStorage`(`paddock_kra_key`)에만 저장됩니다.

## 설치 방법 (Android / iPhone)

1. Chrome(Android) 또는 Safari(iPhone)에서 https://hakmin0509.github.io/Paddock-ai/ 를 엽니다.
2. Chrome: 주소창 메뉴 → **앱 설치** / **홈 화면에 추가**. Safari: 공유 → **홈 화면에 추가**.
3. 홈 화면의 금색 경주마 아이콘을 누르면 주소창 없는 독립 앱(standalone)으로 열립니다. 한 번 열어 두면 오프라인에서도 앱 껍데기와 내장 분석 엔진이 그대로 동작합니다.

## 알아둘 점

- **KRA 인증키**: 공공데이터포털(apis.data.go.kr)은 브라우저 직접 호출을 CORS로 막는 경우가 있습니다. 그때는 입력한 키가 브라우저에 저장된 채로 "브라우저에서 직접 호출이 막혔습니다" 안내가 뜨며, 출전표는 직접 입력하거나 백엔드 중계가 있는 미니앱에서 불러오면 됩니다.
- **Gemini·OpenAI 키**: 브라우저에서 generativelanguage.googleapis.com(Google Gemini) 또는 api.openai.com(OpenAI)으로 바로 호출됩니다. 키는 외부로 저장되지 않으며, 공용 기기에서는 사용 후 지워 주세요. 제공자 선택은 `paddock_ai_provider`에 저장됩니다.
- **면책**: 논문 근거를 참고한 참고용·오락용 분석 도구입니다. 실제 베팅 결과와 수익을 보장하지 않습니다.

## 파일 구성

| 파일 | 설명 |
|---|---|
| `index.html` | 앱 전체 (화면·스타일·내장 비전 분석·승률/켈리 계산·KRA/Gemini/OpenAI 연결·서비스워커 등록) |
| `manifest.webmanifest` | PWA 매니페스트 (이름, 테마 `#10b981`, 배경 `#0b1120`, 아이콘) |
| `intro.html` | 소개 페이지 — 히어로·3단계 사용법·주요 특징·예시 출전표·논문 7선·FAQ·앱 열기 (`./`) |
| `assets/intro-1.jpg` ~ `intro-3.jpg` | 소개 페이지에 넣은 실제 앱 화면 3장 (390×844 @2x) |
| `sw.js` | 서비스워커 `paddock-ai-v4` — HTML·매니페스트·아이콘 오프라인 캐시 (외부 API는 통과). 앱 껍데기 응답만 index.html 캐시에 저장해 intro.html 이동이 덮어쓰지 않음 |
| `icon-192.png` / `icon-512.png` | 앱 아이콘 (네이비 배경 + 금색 경주마 + 에메랄드 스캔 프레임) |
| `icon.svg` | 아이콘 원본 벡터 |
