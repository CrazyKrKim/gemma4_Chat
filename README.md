# gemma4_Chat

Gemma AI 백엔드와 연동되는 Next.js 기반의 현대적이고 반응형인 챗봇 웹 인터페이스입니다.

## 🚀 주요 기능

- **인터랙티브 채팅 인터페이스**: 원활한 AI 대화를 위한 깔끔하고 직관적인 UI.
- **Next.js 14 App Router**: 성능과 확장성을 위해 최신 React 패턴 활용.
- **마크다운 지원**: AI가 생성한 콘텐츠(시, 코드 등)를 아름답게 렌더링.
- **API 프록싱**: 로컬 Gemma 모델과의 통신을 처리하는 통합 백엔드 프록시.
- **반응형 디자인**: 데스크톱과 모바일 환경 모두에 최적화된 화면.
- **실시간 피드백**: 부드러운 사용자 경험을 위한 로딩 상태 표시 및 에러 처리.

## 🛠 기술 스택

- **프론트엔드**: [Next.js](https://nextjs.org/) (App Router), [TypeScript](https://www.typescriptlang.org/)
- **스타일링**: Vanilla CSS / CSS Modules
- **AI 연동**: 커스텀 Gemma 기반 백엔드 API
- **마크다운 렌더링**: `react-markdown`

## 🏁 시작하기

### 사전 준비 사항

- Node.js 18.17 이상
- `http://localhost:3000/api/chat`에서 실행 중인 Gemma AI 백엔드 (또는 설정된 주소)

### 설치 방법

1. 저장소 클론:
   ```bash
   git clone https://github.com/CrazyKrKim/gemma4_Chat.git
   cd gemma4_Chat
   ```

2. 의존성 설치:
   ```bash
   npm install
   ```

3. 개발 서버 실행:
   ```bash
   npm run dev
   ```

4. 브라우저에서 [http://localhost:3001](http://localhost:3001) (또는 터미널에 표시된 포트)을 열어 결과를 확인하세요.

## 📁 프로젝트 구조

- `app/`: Next.js App Router 파일 (페이지 및 API 라우트)
- `docs/01-plan/`: 프로젝트 계획 및 PDCA 문서
- `public/`: 정적 자산
- `styles/`: 글로벌 및 컴포넌트별 CSS

## 📄 라이선스

이 프로젝트는 MIT 라이선스를 따릅니다.
