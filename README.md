# 📝 To-Do List Challenge

> **Nomad Coders React Master Challenge** > React 19, TypeScript, 그리고 Redux Toolkit을 활용하여 개발한 투두 리스트(To-Do List) 애플리케이션입니다.

![Version](https://img.shields.io/badge/version-0.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## 🔗 배포 링크

🚀 **Live Demo:** [https://mogoo-copy.github.io/nc-todo-challenge](https://mogoo-copy.github.io/nc-todo-challenge)

---

## 🛠️ 기술 스택

이 프로젝트는 최신 React 19 환경과 강력한 상태 관리 라이브러리를 기반으로 구축되었습니다.

### **Core & Build**

![React](https://img.shields.io/badge/React_19-20232a.svg?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=Vite&logoColor=white)

### **State Management & Form**

![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-593D88?style=for-the-badge&logo=redux&logoColor=white)
![React Hook Form](https://img.shields.io/badge/React_Hook_Form-EC5990?style=for-the-badge&logo=reacthookform&logoColor=white)

### **Styling & UI**

![Styled Components](https://img.shields.io/badge/Styled_Components-DB7093?style=for-the-badge&logo=styled-components&logoColor=white)
![FontAwesome](https://img.shields.io/badge/Font_Awesome-339AF0?style=for-the-badge&logo=fontawesome&logoColor=white)

---

## ✨ 주요 기능

- **할 일 관리:** 할 일을 생성할 수 있습니다.
- **카테고리 분류:** 할 일을 상태별(To Do, Doing, Done 등)로 분류하여 관리합니다.
- **폼 유효성 검사:** React Hook Form을 사용하여 입력값 검증을 최적화했습니다.
- **상태 관리:** Redux Toolkit을 사용하여 애플리케이션의 전역 상태를 효율적으로 관리합니다.
- **고유 ID 관리:** uuid를 활용하여 데이터의 무결성을 보장합니다.

---

## 🚀 설치 및 실행 방법

이 프로젝트를 로컬 환경에서 실행하려면 다음 단계를 따르세요.

**1. 레포지토리 클론**

```bash
git clone [https://github.com/mogoo-copy/nc-todo-challenge.git](https://github.com/mogoo-copy/nc-todo-challenge.git)
cd nc-todo-challenge
```

**2. 패키지 설치**

```bash
npm install
```

**3. 개발 서버 실행**

```bash
npm run dev
```

**4. 빌드**

```bash
npm run build
```

## 📂 프로젝트 구조 (Directory Structure)

```bash
nc-todo-challenge/
├── src/
│   ├── components/      # 재사용 가능한 UI 컴포넌트
│   ├── store/           # Redux Toolkit 상태 관리 (Slices)
│   ├── theme/           # Styled-components 테마 설정
│   ├── App.tsx          # 메인 앱 컴포넌트
│   └── main.tsx         # 진입점 (Entry Point)
├── public/              # 정적 파일
├── index.html           # HTML 템플릿
├── package.json         # 의존성 및 스크립트 관리
└── vite.config.ts       # Vite 설정 파일
```

## 📝 배포 (Deployment)

이 프로젝트는 gh-pages를 통해 배포되었습니다.

```bash
# 배포 명령어
npm run deploy
```
