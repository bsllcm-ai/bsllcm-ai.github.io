# GitHub Pages 포트폴리오

GitHub Pages에 바로 올릴 수 있는 정적 원페이지 포트폴리오입니다. 빌드 도구 없이 `index.html`, `styles.css`, `script.js`만으로 동작합니다.

## 구성 파일

- `index.html`: 섹션 구조와 기본 콘텐츠
- `styles.css`: 전체 디자인, 반응형 레이아웃, 카드 UI
- `script.js`: 모바일 메뉴, 현재 섹션 하이라이트, 스크롤 등장 효과, 이력서 링크 보강
- `assets/`: 이력서 PDF나 이미지 파일을 넣는 폴더

## 바로 수정할 항목

`index.html`에서 아래 정보를 먼저 바꾸면 됩니다.

- 이름: `홍길동`, `Hong Gil Dong`
- 이메일: `hello@example.com`
- GitHub 링크: `https://github.com/username`
- 프로젝트 제목, 설명, 기술, 결과
- 학습 이력 / 교육 이력

## 이력서 파일

- `assets/resume.pdf` 경로에 실제 PDF를 넣으면 버튼이 자동으로 활성화됩니다.
- 파일이 없으면 화면은 유지되고, 이력서 버튼은 비활성화됩니다.

## GitHub Pages 배포

1. GitHub에서 저장소 이름을 실제 계정명에 맞춰 `<username>.github.io`로 생성합니다.
2. 현재 파일들을 저장소 루트에 올립니다.
3. 저장소 `Settings > Pages`에서 배포 소스를 `Deploy from a branch`로 두고, `main` 브랜치 `/ (root)`를 선택합니다.
4. 몇 분 뒤 `https://<username>.github.io/`에서 사이트를 확인합니다.

## 참고

- 현재 콘텐츠는 빠르게 교체 가능한 샘플입니다.
- 모든 자산 경로는 상대경로로 작성되어 있어 GitHub Pages 사용자 사이트 기준으로 바로 동작합니다.
