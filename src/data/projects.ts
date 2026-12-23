import type { Project } from '../types/portfolio'

/**
 * 주요 프로젝트 데이터 (대표작 4선 노출)
 * - 각 프로젝트의 isPublic 값을 true / false 로 바꿔 화면 노출 여부를 제어할 수 있습니다.
 * - 공개 가능한 개인 프로젝트나 데모 링크가 있다면 githubUrl, demoUrl을 추가해 주세요.
 */
export const projects: Project[] = [
  {
    id: 'ransomware-endpoint-solution',
    isPublic: true,
    title: '랜섬웨어 탐지 및 차단 보안 솔루션',
    subtitle:
      '엔드포인트(PC) 보안 상태를 실시간 모니터링하고 비정상 파일 접근을 탐지·차단하는 자사 보안 솔루션',
    category: 'Full-stack',
    categoryLabel: 'C++ 에이전트 + Java 서버 + JSP 콘솔',
    period: '㈜에스알랩스',
    role: 'PC 에이전트 · 백엔드 · 웹 콘솔 · DB 개발',
    teamSize: '솔루션팀',
    summary: [
      '• 엔드포인트 에이전트(PC): Windows 환경에서 백그라운드 상주 데몬으로 동작하는 C++ 모니터링 클라이언트를 구현하고, 비정상 파일 접근 및 단말 상태를 수집해 중앙 서버로 전송하는 통신 모듈을 개발했습니다.',
      '• 백엔드 서버: Java 기반 서버 아키텍처를 설계하고, 다수 단말에 보안 정책을 배포·제어하는 API를 구현했습니다.',
      '• 관리 콘솔 및 DB: HTML/CSS, JavaScript, JSP 기반의 관리자 웹 콘솔(실시간 모니터링·정책 제어)을 구축하고 MariaDB 스키마를 모델링했습니다.',
    ].join('\n'),
    metrics: [
      'Windows C++ 백그라운드 상주 데몬',
      'Java 정책 배포 백엔드 서버',
      'JSP 관리자 웹 콘솔 · MariaDB 설계',
    ],
    techStack: [
      'C++',
      'Windows',
      'Java',
      'JSP',
      'JavaScript',
      'HTML/CSS',
      'MariaDB',
    ],
  },
  {
    id: 'parental-control-service',
    isPublic: true,
    title: '자녀보호 모바일 앱 및 관제 서비스',
    subtitle:
      '실시간 위치·이동 경로와 앱 사용량을 확인하고 단말을 원격 제어하는 모바일 앱 및 관제 백엔드',
    category: 'App',
    categoryLabel: 'Android App + Node.js + MariaDB',
    period: '㈜에스알랩스',
    role: 'Android 앱 · Node.js 백엔드 · DB 개발',
    teamSize: '솔루션팀',
    summary: [
      '• 모바일 클라이언트(Android): Java 기반 네이티브 앱을 개발하고, 백그라운드 위치 수집 및 서비스 상주 최적화와 안정적인 디바이스 제어 기능을 구현했습니다.',
      '• 백엔드 서버: Node.js/Express 기반 관제 API와 비즈니스 로직 전반을 설계하고, 클라이언트-서버 간 데이터 동기화 및 단말 상태 관리 구조를 구축했습니다.',
      '• 데이터베이스 및 검증: 실시간 위치·안심존(지오펜싱)·사용량 이력 관리를 위한 MariaDB 스키마를 모델링하고 핵심 기능 연동 검증을 완료했습니다.',
    ].join('\n'),
    metrics: [
      'Java 기반 Android 네이티브 앱',
      '백그라운드 위치 수집 · 상주 최적화',
      'Node.js / Express 관제 API · MariaDB',
    ],
    techStack: ['Android', 'Java', 'Node.js', 'Express', 'MariaDB'],
    imageLayout: 'portrait',
    images: [
      {
        src: 'images/projects/wimk_애셋_메인.png',
        caption:
          'WIMK 메인 대시보드 — 실시간 위치 · 배터리 상태 · 안심존(지오펜싱) · 일일 사용량 요약',
      },
      {
        src: 'images/projects/wimk_애셋_위치_상세.png',
        caption:
          '위치 확인 및 이동 기록 타임라인 — 상세 이동 경로 · 안심존 체류 시간 · 날짜별 조회',
      },
      {
        src: 'images/projects/wimk_애셋_사용량_상세.png',
        caption:
          '시간대별 앱 사용 분석 — 시간대별 통계 그래프 · 앱별 사용 내역 · 일자별 조회',
      },
    ],
  },
  {
    id: 'endpoint-monitoring-backup-platform',
    isPublic: true,
    title: '엔드포인트 리소스 이상징후 탐지 및 자동 백업·롤백 플랫폼',
    subtitle:
      'PC 리소스 이상징후를 실시간 감지하고, 장애·침해 시 즉각 원상 복구(Rollback)를 지원하는 보안 관리 플랫폼',
    category: 'Backend',
    categoryLabel: 'C++ 에이전트 + Java 백엔드 + MariaDB',
    period: '㈜에스알랩스',
    role: 'C++ 수집 에이전트 · 관제/백업 백엔드 서버 개발',
    teamSize: '솔루션팀',
    summary: [
      '• 리소스 탐지 에이전트: PC의 CPU, 메모리, 디스크 사용량을 상시 수집하고 이상징후를 판별하는 C++ 에이전트를 구현했습니다.',
      '• 리소스 수집·모니터링 서버: 다수 에이전트에서 전송되는 시스템 리소스 데이터를 안정적으로 수집하고 관제하는 백엔드 API를 개발했습니다.',
      '• 자동 백업·롤백 백엔드: 단말별 정기 백업 스케줄링을 관리하고, 백업 성공/실패 이력과 복구 로그를 수집·모니터링하는 서버 로직을 구축했습니다.',
    ].join('\n'),
    metrics: [
      'CPU·메모리·디스크 상시 수집 에이전트(C++)',
      '다수 에이전트 리소스 수집·모니터링 API',
      '정기 백업 스케줄링 · 복구 로그 관제 서버',
    ],
    techStack: ['C++', 'Java', 'REST API', 'MariaDB'],
  },
  {
    id: 'lsm-hsm-security-rnd',
    isPublic: true,
    title: 'LSM 커널 접근 제어 및 보안토큰(HSM) 선행 연구',
    subtitle:
      '자사 엔드포인트·시스템 보안 솔루션 고도화를 위한 커널 접근 제어 및 하드웨어 보안토큰 선행 연구',
    category: 'Security / R&D',
    categoryLabel: 'Linux LSM + Java Card HSM',
    period: '2014.07 - 2016.12',
    role: '선행 보안 기술 연구 및 프로토타입 개발',
    teamSize: '㈜세이퍼존 · R&D',
    summary: [
      '• LSM 커널 접근 제어(Linux, C++): Linux Security Module 기반으로 주요 시스템 콜 및 커널 자원 접근 시점에 보안 검사를 수행하는 후킹(Hooking) 메커니즘을 분석하고, 악성 프로세스·비인가 파일 접근 차단 테스트베드를 구축했습니다.',
      '• 보안토큰(HSM) 인터페이스(Java Card, 스마트카드): 공인인증서 및 암호화 키의 안전한 저장을 위한 스마트카드 기반 보안 장치를 연구하고, PKCS#11 규격 연동과 카드 내부 키 주입·전자서명 알고리즘 동작을 검증했습니다.',
    ].join('\n'),
    metrics: [
      'LSM 커널 후킹 접근 제어 테스트베드',
      'Java Card 스마트카드 보안토큰 연구',
      'PKCS#11 연동 · 키 주입/서명 검증',
    ],
    techStack: ['Linux', 'C++', 'LSM', 'Java Card', 'PKCS#11'],
  },
  {
    id: 'v2x-cits-security-rnd',
    // 대표작 4선을 깔끔하게 유지하기 위해 기본 숨김 처리 (경력 섹션에 요약 표기됨)
    isPublic: false,
    title: '현대자동차 C-ITS V2X 차량 통신 보안 선행 연구',
    subtitle:
      'IEEE 1609.2 WAVE 보안 아키텍처 분석 및 차량 통신 무결성 검증 테스트 모듈 개발',
    category: 'Security / R&D',
    categoryLabel: 'C++ + IEEE 1609.2 V2X',
    period: '2013.09 - 2014.03',
    role: 'V2X 보안 규격 분석 및 테스트 모듈 구현',
    teamSize: '펜타시큐리티 · R&D',
    summary:
      '현대자동차 차세대 협력형 지능형 교통체계(C-ITS) V2X 보안 선행 연구 과제에 참여해 차량 통신 보안 표준을 분석하고 시뮬레이션용 테스트 모듈을 개발했습니다.',
    metrics: [
      'IEEE 1609.2 WAVE 보안 규격 분석',
      '차량-인프라 통신 암호화 메커니즘 연구',
      '메시지 무결성 검증·서명 테스트 모듈',
    ],
    techStack: ['C++', 'IEEE 1609.2', 'WAVE', 'V2X Security'],
  },
]
