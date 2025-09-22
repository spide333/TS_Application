# 토스 게임 챌린지 🎮

토스 게임공모전에 참가하기 위한 TypeScript 기반 웹 게임입니다.

## 🚀 시작하기

### 필요한 환경
- Node.js 18+ 버전
- npm 또는 yarn

### 설치 및 실행

1. **의존성 설치**
   ```bash
   npm install
   ```

2. **개발 서버 실행**
   ```bash
   npm run dev
   ```
   
3. **빌드 (배포용)**
   ```bash
   npm run build
   ```

4. **빌드 결과 미리보기**
   ```bash
   npm run preview
   ```

## 🎯 게임 특징

- **TypeScript 기반**: 타입 안전성과 코드 품질 보장
- **반응형 디자인**: 다양한 화면 크기에 최적화
- **모던 웹 기술**: Vite 번들러로 빠른 개발 환경
- **접근성 고려**: 키보드 조작 및 고대비 모드 지원
- **시각적 효과**: Canvas Confetti를 이용한 레벨업 이펙트

## 🎮 게임 조작법

- **마우스 클릭**: 게임 플레이 (점수 획득)
- **스페이스바**: 게임 일시정지/재개
- **ESC키**: 게임 종료
- **일시정지 버튼**: UI를 통한 게임 제어

## 📁 프로젝트 구조

```
TS_Application/
├── src/
│   ├── game/
│   │   └── Game.ts          # 메인 게임 클래스
│   ├── main.ts              # 애플리케이션 진입점
│   └── style.css            # 스타일시트
├── index.html               # HTML 템플릿
├── package.json             # 프로젝트 설정 및 의존성
├── tsconfig.json            # TypeScript 설정
├── tsconfig.node.json       # Node.js용 TypeScript 설정
├── vite.config.ts           # Vite 번들러 설정
└── README.md                # 프로젝트 문서
```

## 🛠 기술 스택

- **TypeScript**: 정적 타입 검사
- **Vite**: 빠른 개발 서버 및 번들링
- **HTML5 Canvas**: 게임 렌더링
- **CSS3**: 현대적인 스타일링
- **Canvas Confetti**: 시각적 효과

## 🎨 게임 개발 가이드

### 게임 로직 확장
`src/game/Game.ts` 파일의 다음 메서드들을 수정하여 게임을 확장할 수 있습니다:

- `update(deltaTime)`: 게임 상태 업데이트 로직
- `render()`: 화면 렌더링 로직
- `handleCanvasClick()`: 마우스 클릭 처리
- `renderGameElements()`: 게임 요소 그리기

### 새로운 기능 추가
1. `src/game/` 디렉토리에 새 클래스 파일 생성
2. `Game.ts`에서 새 클래스를 import하여 사용
3. 필요한 경우 `style.css`에 스타일 추가

## 📦 배포

프로덕션 빌드를 생성하려면:

```bash
npm run build
```

빌드된 파일들은 `dist/` 폴더에 생성되며, 이를 웹 서버에 업로드하면 됩니다.

## 🤝 기여하기

1. 이 레포지토리를 포크합니다
2. 기능 브랜치를 생성합니다 (`git checkout -b feature/AmazingFeature`)
3. 변경사항을 커밋합니다 (`git commit -m 'Add some AmazingFeature'`)
4. 브랜치에 푸시합니다 (`git push origin feature/AmazingFeature`)
5. Pull Request를 생성합니다

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다.

---

🎮 **토스 게임공모전을 위한 멋진 게임을 만들어보세요!**
