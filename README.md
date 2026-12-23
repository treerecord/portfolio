# 안석화 (Seok Hwa Ahn) — Developer Portfolio

Desktop & Android · Backend · Full-stack 개발자 포트폴리오 웹사이트입니다.  
React, TypeScript, Tailwind CSS 기반의 정적 싱글 페이지 애플리케이션(SPA)으로 구성했습니다.

- **포트폴리오 주소**: https://treerecord.github.io/portfolio/

## Overview

- **About & Core Strengths**: 시스템·애플리케이션, 백엔드·DB, 웹 풀스택, 보안·암호학 4대 핵심 역량 소개
- **Tech Stack**: 주력 기술 및 프로젝트 활용 경험별 기술 스택 정리
- **Selected Projects**: 주요 실무·R&D 프로젝트 소개 및 이미지 갤러리 뷰어
- **Career Timeline & Education**: 경력 타임라인 및 학력 사항
- **Contact**: 원클릭 이메일 복사 및 연락처 안내

## Built With

- **Framework**: React 19, TypeScript
- **Build Tool**: Vite 6
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React

## Project Structure

```text
├── public/
│   └── images/projects/    # 프로젝트 스크린샷 에셋
├── src/
│   ├── components/         # 섹션별 UI 컴포넌트
│   ├── data/               # 프로필, 프로젝트, 경력·학력 데이터
│   └── types/              # TypeScript 타입 정의
└── .github/workflows/      # 자동 빌드 및 배포 워크플로우
```

## Local Development

```bash
npm install
npm run dev
```

### Production Build

```bash
npm run build
npm run preview
```
