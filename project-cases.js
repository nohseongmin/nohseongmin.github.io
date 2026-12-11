window.portfolioCases = {
  ggk: {
    status: '산학협력 프로젝트',
    event: '게이트고메코리아 시스템 개발 공모 프로젝트',
    facts: [
      ['과제', '기내식 작업을 수기로 기록하면 부서별 현황을 확인하기 위해 여러 기록을 다시 모아야 했습니다.'],
      ['내가 맡은 일', '5인 팀의 기획과 기업 담당자와의 소통을 맡았습니다. 작업 현황 화면과 날짜 필터를 구현해 담당자가 작업일별 기록을 조회할 수 있게 했습니다.'],
      ['작업일 조회 시연', '위 예시에서 작업일을 바꾸면 부서별 기록 건수가 바뀝니다. 시연에는 가상의 작업 기록을 사용했습니다.']
    ],
    links: [['노성민의 기여 기록', 'https://github.com/UnderCruzer/GGKProject/commits?author=nohseongmin']]
  },
  albasafe: {
    status: '웹 프로토타입',
    event: '2026 학생 창업유망팀 300+ 출품',
    facts: [
      ['기획', '키르기스스탄의 고용주가 일자리를 올리고, 구직자가 그 공고를 보고 지원하는 과정에 초점을 맞췄습니다.'],
      ['시연', '러시아어 화면에서 고용주가 공고를 작성하면 브라우저에 저장됩니다. 같은 브라우저에서 구직자 화면을 열어 공고 목록을 살피고 모의 지원서를 작성할 수 있습니다.'],
      ['범위', '시연에서 작성한 지원서는 외부 고용주에게 전송되지 않습니다.']
    ]
  },
  'the-sewer': {
    demo: ['게임 시연 영상', 'https://youtu.be/fRXSxDg6Gsc'],
    status: '교내 창업경진대회 동상',
    event: '2026 교내 창업경진대회 출품 · 동상 수상',
    facts: [
      ['문제와 해결', '구상한 분위기와 첫 게임 화면의 차이를 줄이기 위해 카메라와 화면 효과만 시험하는 작은 데모를 만들었습니다. 조명·안개·필름 그레인·주사선을 직접 조절해 고른 설정을 본편에 적용했습니다.'],
      ['캡스톤 AI', '플레이어의 이동 기록으로 3초 뒤 위치를 예측하는 GRU, LSTM, MLP를 비교했습니다. 이 실험에서 개발한 추적 AI를 게임에 연동했습니다.'],
      ['실험 결과', '오프라인 테스트에서 선정한 LSTM은 6,107,209개 표본 중 73.65%에서 예측 위치가 실제 위치의 250 좌표 단위 안에 들었습니다. 이 수치는 위치 예측 시험에서 측정했습니다.']
    ],
    links: [
      ['150개 실험 결과표', 'https://github.com/nohseongmin/tracking-ai/blob/main/results/sweep_150/comparison.csv'],
      ['ESTA 원자료', 'https://github.com/pnxenopoulos/esta'],
      ['실험 그래프 이용 조건', 'https://creativecommons.org/licenses/by-sa/4.0/']
    ],
    image: {
      src: 'art/cases/tracking-ai.png',
      alt: '모델별 테스트 성공률 분포와 검증 데이터로 선정한 GRU, LSTM, MLP 결과를 표시한 실험 그래프',
      caption: '150개 모델의 실험 결과 원본 그래프. 제작 노성민 · 데이터 ESTA(Xenopoulos 외) · CC BY-SA 4.0.'
    }
  },
  'welfare-pocket': {
    status: '기획안',
    event: '2025 피우다 출품',
    facts: [
      ['대상과 문제', '자신에게 맞는 복지 제도를 알고 싶어도 필요한 정보가 어디에 있는지 찾기 어렵습니다.'],
      ['제안', '개인에게 맞는 복지 제도 정보를 찾도록 돕는 앱을 제안했습니다. 팀장으로 서비스 이용 과정을 정리해 공모전에 출품했습니다.']
    ]
  },
  'rubber-duck-debugger': {
    demo: ['실제 동작 GIF', 'https://raw.githubusercontent.com/nohseongmin/rubber-duck-debugger/main/assets/demo.gif'],
    facts: [['동작', '바탕화면 위 오리를 클릭해 소리를 내거나 말풍선을 읽을 수 있습니다. 이미지와 소리를 직접 바꿀 수 있도록 했습니다.']],
    links: [['Windows용 v1.0.1', 'https://github.com/nohseongmin/rubber-duck-debugger/releases/tag/v1.0.1']]
  },
  SlideIt: {
    demo: ['명함 공유 화면', 'art/cases/slideit.webp'],
    facts: [
      ['문제', '종이 명함은 연락처를 옮겨 적어야 하고, 디지털 명함은 상대가 열 수 있는 형식으로 건네야 합니다.'],
      ['설계와 구현', 'CameraX로 촬영한 명함에서 ML Kit로 글자를 읽고, 확인한 정보를 Room에 저장하도록 구현했습니다. 내 명함을 위로 밀면 vCard 파일을 Android 공유 창으로 보냅니다.'],
      ['결과', '받은 명함을 기기에서 검색하거나 즐겨찾기에 보관할 수 있습니다. 상대에게는 주소록에서 열 수 있는 연락처 파일이 전달됩니다.']
    ],
    links: [
      ['공유 화면 구현', 'https://github.com/nohseongmin/SlideIt/blob/master/app/src/main/java/com/example/slideit/ui/screens/CardShareScreen.kt'],
      ['버전별 변경 기록', 'https://github.com/nohseongmin/SlideIt/blob/master/CHANGELOG.md']
    ],
    image: {
      src: 'art/cases/slideit.webp',
      alt: 'Android 명함 공유 화면에 세로로 배치된 Example Studio의 예시 명함',
      caption: '로컬 Android 개발 빌드에서 가상 연락처로 촬영한 명함 공유 화면.'
    }
  },
  'NOCAP-Extension': {
    demo: ['Chrome 웹 스토어', 'https://chromewebstore.google.com/detail/nocap-fake-news-detector/mifcofanacplelemaflnfkjngckgojge?hl=ko'],
    facts: [['구현', 'YouTube 자막을 읽어 시청 화면에 분석 위젯을 표시합니다. 사용자는 영상을 보며 분석 결과를 함께 살펴볼 수 있습니다.']],
    links: [['확장 프로그램 소개', 'https://nohseongmin.github.io/NOCAP-Extension/']]
  },
  'vs-arena': {
    demo: ['브라우저에서 플레이', 'https://nohseongmin.github.io/vs-arena/'],
    facts: [['재현', '시드가 같은 대결의 결과를 반복해서 볼 수 있도록 했습니다. 플레이 화면에서 시드를 공유할 수 있습니다.']]
  },
  'stonks-atlas': {
    demo: ['결과 대시보드', 'https://nohseongmin.github.io/stonks-atlas/'],
    facts: [['방법', '한국·미국 주식과 가상자산을 대상으로 전략을 검정하고 기각 근거도 남겼습니다.'], ['결과', '공개 결과의 전략 검정 620회 중 실제 운용에 채택한 전략은 0개입니다. 대시보드에서 검정 결과와 기록을 살펴볼 수 있습니다.']],
    links: [['검정 근거 자료', 'https://github.com/nohseongmin/stonks-atlas/tree/main/evidence']]
  },
  'pairing-buddy': {
    status: '앱 프로토타입',
    event: '2026 교내 창업경진대회 출품',
    demo: ['취향 추천 시연', 'https://nohseongmin.github.io/pairing-buddy/'],
    facts: [
      ['내가 맡은 일', '팀의 기획을 총괄하고 술과 안주를 고르는 앱 사용 흐름을 설계했습니다.'],
      ['현장조사', '도쿄에서 현지 인터뷰와 상권 조사를 진행하고 추천이 필요한 상황을 검토했습니다.'],
      ['시연', '다섯 가지 취향 질문에 답하면 음식과 술의 조합을 추천받을 수 있습니다.']
    ]
  },
  'typing-royale': {
    status: '공개 플레이 일시 중단',
    demo: ['연습 경기 시연 영상', 'art/cases/typing-round.mp4'],
    facts: [
      ['문제', '타자 대결 중 상대의 문장을 바꾸더라도, 이미 친 내용과 막 입력하려는 단어는 그대로여야 합니다.'],
      ['설계와 구현', '입력이 끝난 구간과 다음 단어를 보호하고 그 뒤의 단어만 섞도록 구현했습니다. 방마다 Durable Object 하나가 대결 진행과 탈락을 관리합니다.'],
      ['결과', '문장 하나를 완성하면 상대에게 공격이 전해지고, 20초마다 가장 느린 참가자가 탈락합니다. 봇과 겨루는 연습 모드에서도 같은 규칙을 체험할 수 있습니다.'],
      ['운영 상태', '등급분류 대기 중으로 공개 플레이를 일시 중단했습니다. 원본 저장소에 로컬 실행 방법이 있습니다.']
    ],
    links: [
      ['서비스 운영 안내', 'https://nohseongmin.github.io/typing-royale/'],
      ['문장 공격 규칙 구현', 'https://github.com/nohseongmin/typing-royale/blob/main/public/combat.js']
    ],
    image: {
      src: 'art/cases/typing-royale.webp',
      alt: '한국어 문장을 입력하며 두 봇과 겨루는 Typing Royale 연습 모드',
      caption: '공개 소스의 연습 모드를 로컬에서 실행해 촬영한 화면.'
    }
  },
  veilmark: {
    status: '이미지 검증 웹 서비스',
    event: '2026 모두의 창업 출품',
    facts: [
      ['설계', '메시지를 읽을 수 있는지, 배포본을 식별할 수 있는지, 픽셀이 달라졌는지를 별도 항목으로 판정합니다.'],
      ['검증', '합성 이미지 한 장(1024 × 768)으로 수행한 자체 시험에서 배포본 식별자는 JPEG 품질 40으로 재압축한 경우와 0.5배 축소한 경우에 각각 검출됐습니다. 네 변에서 각각 10%를 자른 경우에는 검출되지 않았습니다.']
    ]
  }
};
