import type { Profile } from '../types/portfolio'

/**
 * 기본 프로필 및 기술 스택 데이터
 */
export const profile: Profile = {
  name: '안석화',
  englishName: 'Seok Hwa Ahn',
  role: 'Desktop & Android · Backend · Full-stack Developer',
  headline: '데스크톱 앱부터 백엔드·웹까지, 하나의 제품으로 완성하는 개발자입니다.',
  subheadline:
    '수학·암호학 전공을 기반으로, 실무용 데스크톱·Android 앱 개발부터 안정적인 백엔드 아키텍처 설계 및 풀스택 웹 서비스 배포까지 End-to-End로 문제를 해결합니다.',
  about: [
    '스타트업에서 9년간 핵심 개발자로 근무하며 기획부터 아키텍처 설계, DB 구축, 배포, 운영 모니터링까지 프로덕트의 처음과 끝을 책임졌습니다. 특정 기술 스택에 국한되지 않고 문제 해결에 가장 적합한 기술을 빠르게 습득해 적용하며, 프론트엔드와 백엔드의 경계 없이 유연하게 협업할 수 있습니다.',
    '오랜 실무에서 다져진 시스템 전반에 대한 이해도를 바탕으로, 복잡한 요구사항을 구조화하고 장애 없는 안정적인 서비스를 구축하는 데 기여하겠습니다.',
  ],
  openToWork: true,
  openToWorkText: '구직 중 · 새로운 기회를 찾고 있습니다',
  email: 'ahnsh044@gmail.com',
  links: {
    github: '',
    blog: '',
    linkedin: '',
    resumeUrl: '',
  },
  pillars: [
    {
      title: 'System & Application',
      category: 'App',
      description:
        'C++과 Java를 이용해 Linux/Windows 환경의 시스템 모듈·데스크톱 에이전트 및 Android 모바일 애플리케이션을 개발했습니다.',
      highlights: [
        'Windows/Linux 환경의 백그라운드 데몬 및 시스템 모니터링 모듈 구현',
        'Java 기반 Android 네이티브 앱 개발 및 백엔드 API 연동',
        '안정적인 동작과 유지보수를 고려한 클라이언트 구조 설계',
      ],
    },
    {
      title: 'Backend & Database',
      category: 'Backend',
      description:
        'Java, Node.js(Express), MariaDB 등을 활용해 API 서버를 구축하고 비즈니스 로직에 최적화된 데이터 모델링을 수행했습니다.',
      highlights: [
        'Java · Node.js(Express) 기반 서버 아키텍처 및 REST API 개발',
        'MariaDB 스키마 모델링 및 서비스 요구사항에 맞춘 SQL 쿼리 설계',
        '다수 클라이언트와 안정적으로 연동되는 정책 배포·데이터 동기화 구현',
      ],
    },
    {
      title: 'Web & Full-stack',
      category: 'Full-stack',
      description:
        'HTML, CSS, JavaScript, EJS, JSP 등을 기반으로 운영 및 모니터링에 직관적인 대시보드 웹 인터페이스를 구현했습니다.',
      highlights: [
        'HTML · CSS · JavaScript · jQuery · EJS · JSP 기반 관리 콘솔 구축',
        '기획·설계부터 DB·서버·웹 화면·운영 모니터링까지 End-to-End 수행',
        '프론트엔드와 백엔드의 경계 없이 유연하게 문제를 해결하는 실무 역량',
      ],
    },
    {
      title: 'Security & Cryptography',
      category: 'Security / R&D',
      description:
        '대학원에서 암호학을 전공하며 암호 알고리즘을 연구했고, 이를 바탕으로 데이터 무결성과 보안을 고려한 아키텍처를 지향합니다.',
      highlights: [
        '수학과 학사 · 일반대학원 암호학 전공 기반의 탄탄한 보안 이론',
        'Linux 커널 접근 제어(LSM), 보안토큰(HSM·PKCS#11), V2X 보안 선행 연구',
        '랜섬웨어 탐지·차단 및 백업·롤백 등 엔드포인트 보안 솔루션 실무 경험',
      ],
    },
  ],
  skills: [
    {
      category: 'Desktop & App',
      items: [
        { name: 'C++', primary: true },
        { name: 'Java', primary: true },
        { name: 'Android', primary: true },
        { name: 'Linux' },
        { name: 'Electron' },
      ],
    },
    {
      category: 'Backend / Server',
      items: [
        { name: 'Node.js', primary: true },
        { name: 'Express', primary: true },
        { name: 'Java', primary: true },
        { name: 'JSP' },
        { name: 'Tomcat' },
        { name: 'REST API' },
      ],
    },
    {
      category: 'Web / Frontend',
      items: [
        { name: 'JavaScript', primary: true },
        { name: 'HTML5', primary: true },
        { name: 'CSS3', primary: true },
        { name: 'jQuery' },
        { name: 'EJS' },
      ],
    },
    {
      category: 'Database & DevOps',
      items: [
        { name: 'MariaDB', primary: true },
        { name: 'SQL' },
        { name: 'Docker' },
        { name: 'CI/CD' },
        { name: 'Git / GitHub' },
      ],
    },
  ],
}
