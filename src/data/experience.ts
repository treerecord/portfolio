import type { ExperienceItem } from '../types/portfolio'

/**
 * 경력 · 학력 요약 데이터 (타임라인 중심)
 * - 주요 프로젝트의 상세 구현 내용은 src/data/projects.ts 와 역할이 겹치지 않도록
 *   경력 섹션에서는 회사별 기간·직책·핵심 역할 요약에 집중합니다.
 * - isPublic: false 로 개별 항목을 숨길 수 있습니다.
 */
export const experiences: ExperienceItem[] = [
  {
    id: 'career-srlabs',
    isPublic: true,
    type: 'career',
    organization: '㈜에스알랩스',
    title: '개발 · 대리 (솔루션)',
    period: '2017.04 - 2026.09',
    duration: '9년 6개월',
    description:
      '자사 엔드포인트 보안 솔루션 및 모바일 관제 서비스의 클라이언트(C++/Android)·백엔드(Java/Node.js)·웹 콘솔·DB 전반 개발을 담당했습니다.',
    highlights: [
      '랜섬웨어 탐지·차단 솔루션 전 구간 개발 (Windows C++ 데몬, Java 서버, JSP 관리 콘솔, MariaDB)',
      '자녀보호 서비스 Android 네이티브 앱(Java) 및 Node.js/Express 관제 백엔드 구축',
      '엔드포인트(PC) 리소스 이상징후 탐지 에이전트(C++) 및 자동 백업·롤백 관리 백엔드 개발',
    ],
  },
  {
    id: 'career-saferzone',
    isPublic: true,
    type: 'career',
    organization: '㈜세이퍼존',
    title: '대리 (R&D)',
    period: '2014.07 - 2016.12',
    duration: '2년 6개월',
    description:
      '자사 엔드포인트·시스템 보안 솔루션 고도화 및 커널·하드웨어 기반 선행 보안 기술을 연구했습니다.',
    highlights: [
      'LSM(Linux Security Module) 기반 커널 후킹 접근 제어 메커니즘 분석 및 테스트베드 구축 (Linux, C++)',
      'Java Card 스마트카드 보안토큰(HSM) PKCS#11 연동 및 키 주입·서명 알고리즘 동작 검증',
    ],
  },
  {
    id: 'career-pentasecurity',
    isPublic: true,
    type: 'career',
    organization: '펜타시큐리티',
    title: '임시직/프리랜서 (R&D)',
    period: '2013.09 - 2014.03',
    duration: '7개월',
    description:
      '현대자동차 차세대 협력형 지능형 교통체계(C-ITS) V2X 보안 선행 연구 과제를 수행했습니다.',
    highlights: [
      'IEEE 1609.2 표준 기반 WAVE 보안 아키텍처 및 차량-인프라 통신 암호화 메커니즘 연구',
      '차량 간 통신 메시지 무결성 검증 및 서명 생성 시뮬레이션 테스트 모듈 구현',
    ],
  },
  {
    id: 'edu-kookmin-ms',
    isPublic: true,
    type: 'education',
    organization: '국민대학교 일반대학원',
    title: '암호학 전공 석사 졸업 (주간 · 서울)',
    period: '2012.03 - 2014.02',
    highlights: ['암호학 전공', '학점 4.17 / 4.5'],
  },
  {
    id: 'edu-kookmin-bs',
    isPublic: true,
    type: 'education',
    organization: '국민대학교',
    title: '수학과 학사 졸업 (주간 · 서울)',
    period: '2006.03 - 2012.02',
    highlights: ['수학 전공', '학점 3.15 / 4.5'],
  },
  {
    id: 'edu-gyeongju-hs',
    isPublic: true,
    type: 'education',
    organization: '경주고등학교',
    title: '이과계열 졸업',
    period: '2002.03 - 2005.02',
  },
]
