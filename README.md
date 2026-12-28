# 잔향 — 사라진 것들의 전시

철학적 질문을 중심으로 구성한 독립형 디지털 전시 웹사이트입니다. 외부 프레임워크나 빌드 과정 없이 HTML, CSS, JavaScript만으로 작동합니다.

## 실행
`index.html`을 브라우저에서 열면 됩니다. GitHub Pages에 배포하려면 이 저장소의 파일을 루트에 올린 뒤:

1. GitHub 저장소의 **Settings → Pages**로 이동합니다.
2. **Deploy from a branch**를 선택합니다.
3. Branch는 `main`, 폴더는 `/ (root)`로 설정하고 저장합니다.
4. 잠시 후 생성된 Pages 주소에서 사이트를 확인합니다.

## 구성
- `index.html` — 전시의 구조와 문장
- `style.css` — 타이포그래피, 레이아웃, 모션, 반응형 스타일
- `script.js` — 작품 노트 다이얼로그와 관람자 문장 로컬 저장

## 설계 원칙
- 정답을 제시하기보다 관람자에게 질문을 남기는 전시 구조
- 장식적 인터랙션보다 작품의 의미를 보조하는 움직임
- 모바일 대응 및 `prefers-reduced-motion` 지원
- 관람자 기록은 브라우저의 `localStorage`에만 저장하며 서버로 전송하지 않음

## 사용자화
`index.html`에서 작품 제목과 문장을 수정하고, `style.css`의 `--bg`, `--paper`, `--accent` 변수를 조정해 전시의 색채를 바꿀 수 있습니다.
