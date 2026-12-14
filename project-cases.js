window.portfolioCases = {
  ggk: {
    event: '게이트고메코리아 시스템 개발 공모 프로젝트',
    sampleLabel: '예시 데이터로 작업일 바꿔보기',
    facts: [
      ['현장의 문제', '관리자가 한 비행편의 기내식 준비 상태를 알려면 부서별 수기 기록을 대조해야 했습니다. 작업자는 자기 공정을 기록하고, 관리자는 같은 비행편의 여러 공정을 한눈에 확인할 수 있는 도구가 필요했습니다.'],
      ['작업자와 관리자의 화면', 'Make & Pack, Pick & Pack, Wash & Pack 세 부서의 화면을 나눴습니다. 현장에서는 태블릿으로 해당 비행편의 작업 완료 여부를 기록하고, 관리 화면에서는 편명·목적지·출발 시각과 공정별 상태를 함께 조회합니다.'],
      ['내가 맡은 일', '5인 팀장으로 기업 담당자와 화면 배치, 데이터 구조, 공정 흐름을 조율하고 서버·백엔드 개발을 분담했습니다. 관리자 표에서는 편명과 날짜로 기록을 좁혀 볼 수 있도록 날짜 필터와 UI를 수정했습니다.'],
      ['결과', '기업 담당자에게 시제품을 시연하고 피드백을 반영해 현장 기록과 관리 화면을 연결했습니다. 2025년 8월 기획·개발·발표 과정을 마쳤습니다.']
    ],
    screenshots: [
      { src: 'art/cases/ggk-date-filter.webp', alt: '관리자 대시보드에서 날짜 범위를 선택하고 비행편별 공정 상태를 조회하는 화면', caption: '관리자 대시보드. 조회 기간을 선택하면 비행편별 공정 상태와 최종 완료 여부를 비교할 수 있습니다. 공개 소스를 로컬에서 실행했으며 항공편과 작업 기록은 예시 데이터입니다.' },
      { src: 'art/cases/ggk-worklist.webp', alt: 'Make and Pack 1 작업표의 완료 체크, 주석과 작업 완료 시각', caption: 'Make and Pack 1 작업표. 작업자는 편명·목적지·날짜로 목록을 좁히고, 항공편마다 완료 여부와 작업 메모를 남깁니다.' }
    ],
    links: [
      ['Make and Pack 작업표 변경', 'https://github.com/UnderCruzer/GGKProject/commit/4127b4f6a6fa627e8cc400e28fba87dde37516fb'],
      ['관리자 표 날짜 필터·UI 변경', 'https://github.com/UnderCruzer/GGKProject/commit/65ac003aa14d95a3680b9daec1ec0f5cfa68aabf'],
      ['노성민의 기여 기록', 'https://github.com/UnderCruzer/GGKProject/commits?author=nohseongmin']
    ]
  },
  albasafe: {
    status: '웹 프로토타입',
    event: '2026 학생 창업유망팀 300+ 출품',
    facts: [
      ['현지에서 찾은 문제', '비슈케크 시장조사와 현지 교환학생 인터뷰에서 출발했습니다. 말로만 정한 급여나 근무 조건은 분쟁이 생겨도 확인하기 어렵습니다. 고용주와 구직자가 지원 전에 같은 조건을 읽을 수 있게 공고를 설계했습니다.'],
      ['내가 맡은 일', '유르타 팀 대표로 소프트웨어 개발을 총괄했습니다. 고용주가 직종·도시·고용 형태·급여 범위를 입력하면 구직자 화면에 같은 공고가 뜨도록 러시아어 등록 폼과 목록을 연결했습니다.'],
      ['구현한 범위', '공고는 브라우저의 localStorage에 저장해 새로 고침해도 남습니다. 구직자는 목록에서 공고를 열고 지원서를 작성해 모의 접수까지 진행할 수 있습니다. 전자서명 근로계약은 사업계획에 담은 다음 단계입니다.']
    ],
    screenshots: [
      { src: 'art/cases/albasafe-listings.webp', alt: '러시아어 공고 목록에 바리스타와 배달 일자리의 급여·도시·근무 형태가 표시된 화면', caption: '구직자 화면. 공고마다 급여 범위와 근무지를 같은 자리에 표시해 조건을 비교할 수 있습니다. 화면의 공고와 건수는 시연용입니다.' },
      { src: 'art/cases/albasafe-employer.webp', alt: '고용주가 카페 보조 일자리의 직종·도시·고용 형태를 입력한 러시아어 등록 폼', caption: '고용주 화면. 카페 보조 일자리를 예로 들어 업종, 도시, 근무 형태를 입력한 모습입니다.' },
      { src: 'art/cases/albasafe-application.webp', alt: '바리스타 공고 아래에 열린 구직자 모의 지원서', caption: '지원 화면. 선택한 공고를 보면서 지원서를 작성합니다. 공개 시제품은 지원서를 실제 고용주에게 보내지 않습니다.' }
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
    facts: [['구현', 'YouTube 자막을 읽어 시청 화면에 분석 위젯을 표시합니다. 사용자는 영상을 보며 분석 결과를 함께 살펴볼 수 있습니다.']],
    screenshots: [
      { src: 'art/cases/nocap-youtube.webp', alt: 'YouTube에서 The Sewer Demo를 재생하며 오른쪽에 NOCAP의 판독 근거를 펼친 화면', caption: 'Chrome 웹 스토어 배포판으로 직접 촬영했습니다. 제 게임 시연 영상 위에 NOCAP의 분석 지표와 판독 근거가 함께 표시됩니다.' }
    ],
    links: [['확장 프로그램 소개', 'https://nohseongmin.github.io/NOCAP-Extension/']]
  },
  'vs-arena': {
    demo: ['자동 대전 플레이', 'https://nohseongmin.github.io/vs-arena/legacy/'],
    facts: [['재현', '시드가 같은 대결의 결과를 반복해서 볼 수 있도록 했습니다. 플레이 화면에서 시드를 공유할 수 있습니다.']],
    screenshots: [
      { src: 'art/cases/vs-arena.webp', alt: 'VS Arena 자동 대전에서 네 캐릭터의 남은 체력과 기절 효과가 표시된 순간', caption: '자동 대전 모드의 배틀로얄. 네 캐릭터가 맞붙으면 화면에 남은 체력과 상태 효과가 표시됩니다.' },
      { src: 'art/cases/vs-arena-angler.webp', alt: 'STICK VS ANGLER에서 초록 플레이어와 파란 상대 사이로 낚싯줄이 움직이는 장면', caption: '직접 조작하는 STICK VS ANGLER 모드의 대결 장면입니다.' }
    ],
    links: [['STICK VS ANGLER 직접 플레이', 'https://nohseongmin.github.io/vs-arena/']]
  },
  'stonks-atlas': {
    demo: ['결과 대시보드', 'https://nohseongmin.github.io/stonks-atlas/'],
    facts: [['방법', '한국·미국 주식과 가상자산을 대상으로 전략을 검정하고 기각 근거도 남겼습니다.'], ['결과', '공개 결과의 전략 검정 620회 중 실제 운용에 채택한 전략은 0개입니다. 대시보드에서 검정 결과와 기록을 살펴볼 수 있습니다.']],
    screenshots: [
      { src: 'art/cases/stonks-atlas.webp', alt: '2025년 SPY ETF 수정종가와 5거래일 이동평균. 4월에 연중 최대 낙폭 18.76%를 기록했고 12월 31일 수정종가는 678.32달러입니다.', caption: '전략 검정에 사용한 SPY의 2025년 수정종가 250거래일입니다. 아래 그래프는 각 거래일까지의 연중 고점 대비 낙폭입니다.' }
    ],
    links: [['차트 원자료 · SPY 일별 가격', 'https://github.com/nohseongmin/stonks-atlas/blob/main/data/us/SPY.csv'], ['검정 근거 자료', 'https://github.com/nohseongmin/stonks-atlas/tree/main/evidence']]
  },
  'pairing-buddy': {
    status: '앱 프로토타입',
    event: '2026 교내 창업경진대회 출품',
    demo: ['취향 추천 시연', 'https://nohseongmin.github.io/pairing-buddy/'],
    facts: [
      ['내가 맡은 일', '팀의 기획을 총괄하고 술과 안주를 고르는 앱 사용 흐름을 설계했습니다.'],
      ['현장조사', '도쿄에서 현지 인터뷰와 상권 조사를 진행하고 추천이 필요한 상황을 검토했습니다.'],
      ['시연', '다섯 가지 취향 질문에 답하면 음식과 술의 조합을 추천받을 수 있습니다.']
    ],
    screenshots: [
      { src: 'art/cases/pairing-buddy.webp', alt: '페어링 버디에서 매운맛, 담백한 맛, 뜨끈한 국물을 선택한 취향 질문 화면', caption: '공개 시제품에서 오늘 먹고 싶은 맛과 국물 취향을 고르는 장면입니다.' },
      { src: 'art/cases/pairing-buddy-result.webp', alt: '다섯 가지 질문에 답한 뒤 얼큰 해물탕과 생막걸리를 추천받은 결과 화면', caption: '다섯 가지 답변으로 추천받은 얼큰 해물탕과 생막걸리. 막걸리 사진은 Republic of Korea(KOCIS)의 작품입니다(CC BY-SA 2.0).' }
    ],
    links: [['막걸리 사진 원본과 라이선스', 'https://commons.wikimedia.org/wiki/File:Geumjeongsanseong_Makgeolli_10.jpg']]
  },
  'typing-royale': {
    status: '공개 플레이 일시 중단',
    demo: ['연습 경기 시연 영상', 'art/cases/typing-round.mp4'],
    sampleLabel: '문장 공격 규칙 시연 보기',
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
    screenshots: [{
      src: 'art/cases/typing-royale.webp',
      alt: '한국어 문장을 입력하는 게임 화면. 오른쪽에 공격 대상으로 선택한 봇 알파와 탈락 위기의 봇 베타가 보입니다.',
      caption: '연습 모드를 로컬에서 실행했습니다. 첫 문장을 완성해 봇 알파를 공격한 뒤 다음 문장을 입력하는 순간입니다.'
    }]
  },
  veilmark: {
    status: '이미지 검증 웹 서비스',
    event: '2026 모두의 창업 출품',
    facts: [
      ['설계', '메시지를 읽을 수 있는지, 배포본을 식별할 수 있는지, 픽셀이 달라졌는지를 별도 항목으로 판정합니다.'],
      ['검증', '합성 이미지 한 장(1024 × 768)으로 수행한 자체 시험에서 배포본 식별자는 JPEG 품질 40으로 재압축한 경우와 0.5배 축소한 경우에 각각 검출됐습니다. 네 변에서 각각 10%를 자른 경우에는 검출되지 않았습니다.']
    ]
  },
  ophey: {
    demo: ['사운드보드 연주하기', 'https://ophey.vercel.app/'],
    screenshots: [
      { src: 'art/cases/ophey.webp', alt: '옵헤이 런치패드의 효과음 패드와 볼륨 조절기', caption: '패드를 눌러 효과음을 재생하는 런치패드. 상단에서 메이커로 전환할 수 있습니다.' }
    ]
  },
  vibeguard: {
    demo: ['프로그램 시연 영상', 'https://www.youtube.com/watch?v=GERfCmueRww'],
    screenshots: [
      { src: 'art/cases/vibeguard.webp', alt: 'VibeGuard의 검사 실행과 이전 검사 결과 메뉴', caption: '검사할 프로젝트를 선택하거나 이전 검사 결과를 다시 여는 시작 화면입니다.' }
    ]
  },
  refuel: {
    demo: ['대시보드 체험', 'https://nohseongmin.github.io/Refuel/#demo'],
    screenshots: [
      { src: 'art/cases/refuel.webp', alt: '사용 한도 초기화 타이머와 날짜별 활동을 보여 주는 Refuel 대시보드', caption: '공개 데모의 예시 사용량입니다. 날짜별 활동과 토큰 사용 내역을 한 화면에서 살펴봅니다.' }
    ]
  },
  'git-gardener': {
    demo: ['Windows 배포본', 'https://github.com/nohseongmin/git-gardener/releases/latest'],
    screenshots: [
      { src: 'art/cases/git-gardener.webp', alt: 'Git Gardener의 저장소 목록과 작업 일정 설정', caption: '관리 화면에 예시 저장소를 등록한 모습입니다. 여기서 작업 일정과 개선 유형을 고릅니다.' }
    ]
  },
  scrollquota: {
    screenshots: [
      { src: 'art/cases/scrollquota.webp', alt: '하루 한도 30개 중 23개가 남은 ScrollQuota 대시보드', caption: '앱 대시보드의 데모 화면입니다. 하루 한도와 오늘 남은 영상 수를 확인합니다.' },
      { src: 'art/cases/scrollquota-lock.webp', alt: '오늘의 영상 한도를 모두 사용했을 때 표시되는 Android 차단 화면', caption: 'Android 빌드에서 일일 한도에 도달한 모습입니다.' }
    ]
  },
  'songeum-lab': {
    demo: ['손금연구소 열기', 'https://nohseongmin.github.io/songeum-lab/'],
    screenshots: [
      { src: 'art/cases/songeum-lab.webp', alt: '손금연구소의 왼손·오른손 선택과 사진 입력 화면', caption: '손을 고르고 사진을 불러온 뒤, 안내에 따라 손금 세 줄을 그립니다.' }
    ]
  },
  'mixtape-studio': {
    demo: ['Windows 배포본', 'https://github.com/nohseongmin/mixtape-studio/releases/latest'],
    screenshots: [
      { src: 'art/cases/mixtape-studio.webp', alt: '곡 링크와 표지, 앨범 정보를 넣는 Mixtape Studio 편집 화면', caption: '곡 링크를 추가하고 완성된 MP3에 들어갈 앨범 정보를 편집하는 화면입니다.' }
    ]
  },
  gwangalli: {
    links: [['배경 모델과 원경 사진 출처', 'art/cases/gwangalli-credits.txt']],
    screenshots: [
      { src: 'art/cases/gwangalli.webp', alt: '낮의 광안리 백사장에서 바라본 바다와 광안대교', caption: 'Roblox에서 촬영한 낮의 광안리 해변. 거리·교량 기반 모델 © 부산광역시·(재)부산정보산업진흥원.' },
      { src: 'art/cases/gwangalli-night.webp', alt: '밤바다 건너 조명이 켜진 광안대교', caption: '밤에는 다리의 조명이 바다 건너로 보입니다.' }
    ]
  },
  'wallbreak-home': {
    screenshots: [
      { src: 'art/cases/wallbreak-home.webp', alt: '이층 침대와 세면대가 놓인 감방 안쪽', caption: '플레이어가 출발하는 감방입니다.' },
      { src: 'art/cases/wallbreak-home-weapon.webp', alt: '밀수상의 무기 상자에서 대형 망치를 획득한 모습', caption: '무기 상자를 연 뒤 획득한 망치를 확인하는 화면입니다.' }
    ]
  },
  noctone: {
    links: [['앱 연동 가이드', 'https://noctone.pages.dev/guide/']],
    screenshots: [
      { src: 'art/cases/noctone.webp', alt: 'Noctone 편집 화면에 나란히 보이는 인물 일러스트 원본과 블루아워 보정 결과', caption: '기본 인물 일러스트에 블루아워를 강도 65%로 적용한 모습입니다.' }
    ]
  },
  'deadlane-aftershift': {
    demo: ['Windows 데모 다운로드 · 0.8.4', 'https://github.com/nohseongmin/deadlane-aftershift/releases/download/v0.8.4/DEADLANE-Aftershift-0.8.4-Win64.zip'],
    facts: [
      ['주행 구현', '완만한 언덕에서는 바퀴가 지면을 따라가고, 가파른 언덕을 빠르게 넘으면 관성으로 떠오르도록 구현했습니다. 공중에서도 조향과 니트로 가속이 이어집니다.'],
      ['그래픽·사운드', '저해상도 3D 화면에 직접 만든 비트맵 글꼴과 계기판을 얹었습니다. 엔진음과 타이어 마찰음, 충돌음이 겹쳐도 함께 들리도록 24채널 샘플러를 구현했습니다.']
    ],
    links: [
      ['차량 물리 코드', 'https://github.com/nohseongmin/deadlane-aftershift/blob/main/Assets/Scripts/DriveMotor.cs'],
      ['차량 3종과 맵 2종의 주행 검증 기록', 'https://github.com/nohseongmin/deadlane-aftershift/blob/history/0.8.4/Playtest/Verification.txt']
    ],
    screenshots: [
      { src: 'art/cases/deadlane-aftershift.webp', alt: '사막 도로에서 감염자 무리를 향해 달리는 차량', caption: 'Windows 0.8.4 빌드의 사막 주행 장면입니다.' },
      { src: 'art/cases/deadlane-aftershift-upgrade.webp', alt: '주행 중 차량과 무장 업그레이드 세 가지를 고르는 화면', caption: '주행 중 얻은 보상으로 다음 강화를 선택합니다.' }
    ]
  }
};
