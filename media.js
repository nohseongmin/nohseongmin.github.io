(() => {
  'use strict';

  // These scenes are portfolio excerpts. Measured values and code are from the
  // corresponding projects. The miniature interactions use fictional sample data.
  const scenes = {
    'the-sewer': {
      label: '오래된 비디오테이프 표지처럼 디자인한 The Sewer 데모 타이틀',
      html: `<span class="pm-sewer-caption">HORROR GAME / DEMO</span><strong class="pm-sewer-title">THE<br>SEWER</strong>`
    },
    slideit: {
      label: 'SlideIT의 위로 밀어 명함 공유 기능 예시',
      html: `<span class="pm-slide-backdrop"></span><span class="pm-phone">
        <span class="pm-status"><b>9:41</b><i></i></span>
        <span class="pm-appbar"><img class="pm-slide-logo" src="art/slideit-product.png" alt="">SlideIT</span>
        <span class="pm-device-card"><b>노성민</b><small>프리랜서 개발자</small></span>
        <span class="pm-phone-hint">위로 밀어 공유</span><span class="pm-homebar"></span></span>
        <span class="pm-swipe"><span class="pm-arrow" aria-hidden="true">↑</span><strong>명함 공유</strong><small>Android · 기능 재현</small></span>`
    },
    typing: {
      label: '타자 문장을 완성하면 상대의 남은 단어 순서가 바뀌는 규칙 시연',
      html: `<span class="pm-game-overlay"><span class="pm-game-label">문장 대결 <span>규칙 시연</span></span>
        <span class="pm-round"><small>나</small><strong>준비 <span data-typing-word>완료</span><i class="pm-caret"></i></strong></span>
        <span class="pm-opponent"><small>상대</small><span>지금 다시 <b data-typing-attack>모험을 함께</b> 떠나자</span></span>
        <span class="pm-game-feedback" data-typing-status>단어 순서 교란</span></span>`
    },
    duck: {
      label: '이모지 스킨을 사용한 데스크톱 오리와 사용자 지정 말풍선 예시',
      html: `<span class="pm-desktop"><span class="pm-editor"><span class="pm-tab">debug.js</span>
        <code><em>function</em> solve(input) {</code><code>&nbsp; <em>return</em> input.map(step);</code><code>}</code></span>
        <span class="pm-duck-speech">어디서 막혔어?</span><span class="pm-duck-character" aria-hidden="true">🦆</span></span>`
    },
    'NOCAP-Extension': {
      label: '영상 자막과 자료를 읽어 브라우저에서 분석을 보여주는 기능 도식',
      html: `<span class="pm-video-sample"><i></i><span class="pm-closed-caption">CC</span><span class="pm-subtitle">영상 자막</span></span>
        <span class="pm-nocap-note"><strong>NOCAP</strong><small>자막 분석 위젯</small></span>`
    },
    'pairing-buddy': {
      label: '술과 안주 취향을 카드로 넘기는 앱 프로토타입의 기능 예시',
      html: `<span class="pm-pair-card pm-pair-one"><b>술</b></span><span class="pm-pair-card pm-pair-two"><b>안주</b></span>
        <span class="pm-pair-note">취향 스와이프</span>`
    },
    'stonks-atlas': {
      label: 'Stonks Atlas 프로젝트 표지',
      html: `<span class="pm-atlas-sheet"><small>STONKS</small><strong>Atlas</strong><span class="pm-atlas-caption">Python</span></span>`
    },
    'vs-arena': {
      label: '같은 시드를 공유하면 같은 대결을 재연하는 브라우저 배틀 시뮬레이터의 규칙 도식',
      html: `<span class="pm-arena-floor"><i></i><b>VS</b><i></i></span><span class="pm-arena-note">같은 시드 · 같은 대결</span>`
    },
    ggk: {
      label: '예시 데이터로 살펴보는 GGK 공정별 기록',
      html: `<span class="pm-order"><small>생산관리 · 예시 데이터</small><strong>공정별 작업 기록</strong>
        <span class="pm-order-head"><span>작업 단계</span><span>기록 건수</span></span>
        <span class="pm-order-row">Make &amp; Pack <b data-count>8</b></span><span class="pm-order-row">Pick &amp; Pack <b data-count>5</b></span>
        <span class="pm-order-row">Wash &amp; Pack <b data-count>3</b></span></span>`
    },
    albasafe: {
      label: '러시아어 구인 공고 등록, 구직자 열람, 지원서 작성 흐름',
      html: `<span class="pm-workflow"><small>AlbaSafe</small><strong lang="ru">Вакансии</strong>
        <span>고용주 공고 등록</span><span>구직자 공고 열람</span><span>모의 지원서 작성</span></span>`
    },
    welfare: {
      label: '복지주머니 서비스 제안서의 프로젝트 표지',
      html: `<span class="pm-workflow"><small>2025 피우다</small><strong>복지주머니</strong><span>서비스 기획안</span></span>`
    },
    veilmark: {
      label: '이미지의 메시지, 배포본 식별자, 픽셀 변경 여부를 확인하는 세 가지 검증',
      html: `<span class="pm-workflow"><small>VeilMark</small><strong>이미지 검증</strong>
        <span>메시지 복호화</span><span>배포본 식별</span><span>픽셀 서명 확인</span></span>`
    }
  };

  function enableDateFilter(el) {
    const sample = { '2025.07.07': [8, 5, 3], '2025.07.08': [4, 7, 6] };
    const label = document.createElement('label');
    label.className = 'pm-date-filter';
    label.textContent = '작업일 선택';
    const select = document.createElement('select');
    for (const date of Object.keys(sample)) select.add(new Option(date, date));
    label.append(select);
    el.append(label);
    const counts = el.querySelectorAll('[data-count]');
    const output = document.createElement('output');
    output.className = 'front-accessible';
    output.setAttribute('aria-live', 'polite');
    el.append(output);
    select.addEventListener('change', () => {
      const values = sample[select.value];
      counts.forEach((count, index) => { count.textContent = values[index]; });
      output.textContent = select.value + ' 작업 기록, Make & Pack ' + values[0] + '건, Pick & Pack ' + values[1] +
        '건, Wash & Pack ' + values[2] + '건';
    });
  }

  function enableReplay(el) {
    const word = el.querySelector('[data-typing-word]');
    const target = el.querySelector('[data-typing-attack]');
    const status = el.querySelector('[data-typing-status]');
    const control = document.createElement('button');
    control.type = 'button';
    control.className = 'pm-replay';
    control.textContent = '대결 시연 재생';
    el.append(control);
    control.addEventListener('click', () => {
      if (control.getAttribute('aria-disabled') === 'true') return;
      const dialog = el.closest('dialog');
      const timers = [];
      function end() {
        timers.forEach(clearTimeout);
        word.textContent = '완료';
        target.textContent = '모험을 함께';
        status.textContent = '단어 순서 교란';
        control.removeAttribute('aria-disabled');
        control.textContent = '시연 다시 보기';
        dialog?.removeEventListener('close', end);
      }
      target.textContent = '함께 모험을';
      word.textContent = '';
      status.textContent = '문장 입력 중';
      control.setAttribute('aria-disabled', 'true');
      control.textContent = '재생 중';
      dialog?.addEventListener('close', end, { once: true });
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        end();
        return;
      }
      timers.push(setTimeout(() => { word.textContent = '완'; }, 440));
      timers.push(setTimeout(() => { word.textContent = '완료'; status.textContent = '문장 완성'; }, 900));
      timers.push(setTimeout(end, 1500));
    });
  }

  window.createProjectMedia = function createProjectMedia(project, detail = false) {
    const key = project.artwork;
    const scene = scenes[key];
    if (!scene) throw new Error('Unknown portfolio artwork: ' + key);
    const el = document.createElement('span');
    el.className = 'portfolio-media pm-' + key + (detail ? ' pm-detail' : '');
    const frame = document.createElement('span');
    frame.className = 'pm-scene';
    frame.setAttribute('role', 'img');
    frame.setAttribute('aria-label', scene.label);
    frame.innerHTML = scene.html;
    el.append(frame);
    if (key === 'ggk' && detail) enableDateFilter(el);
    if (key === 'typing' && detail) enableReplay(el);
    return el;
  };
})();
