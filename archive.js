(() => {
  'use strict';

  const areas = {
    all: '전체', app: '앱·SW', game: '게임', service: '웹 서비스',
    ai: 'AI 실험', planning: '서비스 기획', data: '데이터'
  };

  const aliases = { desktop: 'app', mobile: 'app', skills: 'planning', automation: 'data' };
  const projects = [
    {
      slug: 'ggk', artwork: 'ggk', areas: ['service', 'data'],
      category: '산학협력', technology: '생산관리',
      detail: '기내식이 어느 항공편의 어느 작업 단계를 통과했는지 현장 태블릿에 기록하고, 관리자가 한 화면에서 진척을 확인하는 시스템입니다.',
      stack: ['React', '공정 추적', '관리자 대시보드']
    },
    {
      slug: 'albasafe', areas: ['service', 'planning'],
      category: '구인·구직', technology: '웹 프로토타입',
      detail: '키르기스스탄 청년이 단기 일자리를 찾을 때 급여와 근무 조건을 먼저 비교할 수 있도록 만든 러시아어 구인·구직 프로토타입입니다.',
      stack: ['HTML', 'CSS', 'JavaScript', 'localStorage']
    },
    {
      slug: 'the-sewer', artwork: 'the-sewer', areas: ['game', 'ai'],
      category: '캡스톤 · 게임', technology: 'Unity',
      detail: '하수도 통로를 이동하며 손전등으로 주변을 살피는 1인칭 게임입니다. 플레이어 이동 경로를 학습한 추적 AI를 게임에 연동했습니다.',
      stack: ['Unity 6', 'C#', 'URP', 'HLSL', 'Python']
    },
    {
      slug: 'welfare-pocket', artwork: 'welfare', areas: ['planning'],
      category: '서비스 기획', technology: '공모전',
      detail: '복지 정보를 찾는 이용자의 과정을 중심으로 팀의 제안서를 정리했습니다.',
      stack: ['서비스 기획', '공모전 제안']
    },
    {
      slug: 'rubber-duck-debugger', artwork: 'duck', areas: ['app'],
      category: '데스크톱 앱', technology: 'Electron',
      detail: '오리 캐릭터를 바탕화면에 띄웁니다. 클릭 소리와 이미지, 말풍선 문구를 바꿔 자신만의 디버깅 상대를 만들 수 있습니다.',
      stack: ['Electron', 'JavaScript', 'Windows']
    },
    {
      slug: 'SlideIt', artwork: 'slideit', areas: ['app'],
      category: '모바일 앱', technology: 'Android',
      detail: '명함에 담을 정보를 편집하고 손짓으로 상대에게 건넵니다. 카메라로 읽은 종이 명함도 함께 보관하고 검색할 수 있습니다.',
      stack: ['Kotlin', 'Jetpack Compose', 'Room', 'ML Kit']
    },
    {
      slug: 'NOCAP-Extension', areas: ['app', 'ai'],
      category: 'Chrome 확장', technology: '온디바이스 AI',
      detail: '영상을 떠나지 않고 자막 내용을 살펴볼 수 있도록 분석 결과를 브라우저 위젯으로 표시합니다.',
      stack: ['Chrome 확장', '온디바이스 AI']
    },
    {
      slug: 'vs-arena', areas: ['game'],
      category: '브라우저 게임', technology: '시드 기반 시뮬레이션',
      detail: '대결을 시뮬레이션하고 시드를 공유합니다. 같은 시드를 입력하면 다른 사람도 같은 대결을 재현할 수 있습니다.',
      stack: ['JavaScript', '시드 기반 시뮬레이션']
    },
    {
      slug: 'stonks-atlas', areas: ['data'],
      category: '데이터 분석', technology: 'Python',
      detail: '한국·미국 주식과 가상자산을 대상으로 투자 전략을 검정하고, 채택 및 기각 결과와 근거를 대시보드로 공개했습니다.',
      stack: ['Python', '주식시장 데이터']
    },
    {
      slug: 'pairing-buddy', areas: ['app', 'planning'],
      category: '앱 프로토타입', technology: '모바일 UI',
      detail: '매운맛이 당기는지, 국물 있는 음식을 원하는지 묻고 답변에 어울리는 술과 안주를 추천합니다. 팀의 현장조사를 바탕으로 질문과 추천 과정을 기획했습니다.',
      stack: ['앱 기획', '스와이프 UI', '현장 인터뷰']
    },
    {
      slug: 'typing-royale', artwork: 'typing', areas: ['game'],
      category: '웹 게임', technology: 'JavaScript',
      detail: '문장 하나를 완성할 때마다 상대가 입력 중인 문장의 단어 순서를 바꿉니다. 20초마다 한 명씩 탈락하는 타자 대결입니다.',
      stack: ['JavaScript', 'Cloudflare Workers', 'Durable Objects']
    },
    {
      slug: 'veilmark', artwork: 'veilmark', areas: ['service', 'data'],
      category: '이미지 검증', technology: 'FastAPI',
      detail: '이미지에 암호화한 메시지와 배포본 식별자를 넣고 픽셀 해시에 전자서명합니다. 세 결과를 분리해 보여주는 웹 서비스입니다.',
      stack: ['Python', 'FastAPI', 'NumPy', 'Pillow', 'SQLite', 'Ed25519']
    },
    {
      slug: 'ophey', areas: ['service'],
      category: '사운드보드', technology: 'Web Audio',
      detail: '소리 패드를 직접 연주하거나 메이커에서 재생 순서를 정해 나만의 패턴을 만들 수 있습니다.',
      stack: ['JavaScript', 'HTML', 'Web Audio API']
    },
    {
      slug: 'vibeguard', areas: ['app'],
      category: '개발 도구', technology: 'Python',
      detail: '프로젝트 폴더를 검사해 코드 패턴과 의존성에서 발견한 항목을 정리합니다. 터미널에서 바로 읽거나 HTML 보고서로 열 수 있습니다.',
      stack: ['Python', 'CLI', 'SARIF']
    },
    {
      slug: 'refuel', areas: ['app', 'data'],
      category: '데스크톱 앱', technology: 'Python',
      detail: 'Claude Code의 로컬 로그를 읽어 날짜별 토큰 사용량과 예상 초기화 시각을 표시합니다. Windows 트레이와 휴대폰 대시보드에서도 남은 시간을 확인할 수 있습니다.',
      stack: ['Python', 'Windows', 'Android']
    },
    {
      slug: 'git-gardener', areas: ['app'],
      category: '개발 도구', technology: 'Windows',
      detail: '트레이 앱에 저장소를 등록하면 별도 작업 폴더에서 변경 사항을 만들고 GitHub에 풀 리퀘스트를 엽니다. 개발자가 변경 내용을 읽고 병합을 결정합니다.',
      stack: ['C#', '.NET', 'GitHub CLI']
    },
    {
      slug: 'scrollquota', areas: ['app'],
      category: '모바일 앱', technology: 'Android',
      detail: 'Android에서 쇼츠·릴스·틱톡을 넘기는 횟수를 기기 안에서 셉니다. 시청 중에는 남은 개수를 작게 띄우고, 정한 개수에 도달하면 차단 화면을 표시합니다.',
      stack: ['React Native', 'Expo', 'Android']
    },
    {
      slug: 'songeum-lab', areas: ['service'],
      category: '웹 서비스', technology: 'JavaScript',
      detail: '사진 위에 직접 그린 선의 길이와 굽은 정도를 바탕으로 전통 손금 풀이를 보여 주는 오락용 웹 앱입니다. 사진과 선은 기기 안에서 처리합니다.',
      stack: ['JavaScript', 'Canvas', 'HTML']
    },
    {
      slug: 'mixtape-studio', areas: ['app'],
      category: '오디오 편집', technology: 'Windows',
      detail: '재생 목록에서 곡 앞뒤의 무음을 다듬고 한 파일로 이어 붙입니다. 제목과 아티스트, 앨범 표지를 함께 저장해 음악 플레이어에서 다시 들을 수 있습니다.',
      stack: ['Python', 'FFmpeg', 'Windows']
    },
    {
      slug: 'gwangalli', areas: ['game'],
      category: '소셜 월드', technology: 'Roblox',
      detail: '파도가 모래 위에 그린 선을 지우는 광안리 해변을 만들었습니다. 돗자리를 펴고 앉거나, 게임 속 휴대폰 카메라로 바다와 친구들의 모습을 찍을 수 있습니다.',
      stack: ['Roblox Studio', 'Luau']
    },
    {
      slug: 'wallbreak-home', areas: ['game'],
      category: '협동 게임', technology: 'Roblox',
      detail: '플레이어들이 한 벽에 가한 피해를 합산하는 협동 게임입니다. 라운드에서 번 골드로 무기를 얻고 강화하며, 챕터를 완주하면 다음 구역의 포탈이 열립니다.',
      stack: ['Roblox Studio', 'Luau']
    },
    {
      slug: 'deadlane-aftershift', areas: ['game'],
      category: '차량 액션', technology: 'Unity',
      detail: '세단, 바이크, 밴 중 하나를 골라 사막이나 항만을 달립니다. 드리프트로 니트로를 채우고, 좀비가 떨어뜨린 수정을 모아 차량을 강화합니다. 9분에 나타나는 보스를 쓰러뜨리면 10분에 탈출구가 열립니다.',
      stack: ['Unity 6', 'C#', 'Windows x64']
    },
    {
      slug: 'noctone', areas: ['service'],
      category: '이미지 편집', technology: '웹 스튜디오',
      detail: '그림이나 사진을 열고 조명을 고른 뒤, 비교선을 움직여 원본과 결과를 나란히 볼 수 있습니다. 원하는 지점을 찍으면 같은 위치의 색이 어떻게 바뀌었는지 확인할 수 있고, 마음에 드는 결과는 원본 크기의 PNG로 저장할 수 있습니다.',
      stack: ['JavaScript', 'Web Worker', 'Cloudflare Pages']
    }
  ];

  function portfolioAreaCounts() {
    return Object.fromEntries(Object.keys(areas).map(key => [
      key, key === 'all' ? projects.length : projects.filter(project => project.areas.includes(key)).length
    ]));
  }

  window.portfolioAreaCounts = portfolioAreaCounts;

  function initialize() {
    const section = document.getElementById('projects');
    const grid = document.getElementById('projects-grid');
    const archiveTitle = document.getElementById('projects-title');
    const resetFilter = document.getElementById('reset-filter');
    const counter = document.getElementById('project-count');
    const dialog = document.getElementById('project-dialog');
    const content = document.getElementById('dialog-content');
    const closeButton = document.getElementById('dialog-close');
    const groups = [...grid.querySelectorAll('.project-group')];
    let returnFocus;
    let closingViaHistory = false;
    let activeArea = 'all';
    let pressedBackdrop = false;

    function element(tag, className, text) {
      const node = document.createElement(tag);
      if (className) node.className = className;
      if (text !== undefined) node.textContent = text;
      return node;
    }

    function media(project, detail = false) {
      const wrapper = element(detail ? 'div' : 'span', detail ? 'dialog-art' : 'project-image');
      const cover = window.portfolioCases?.[project.slug]?.screenshots?.[0];
      if (cover && !detail) {
        const image = element('img', 'project-cover');
        image.src = cover.src;
        image.alt = cover.alt;
        image.loading = 'lazy';
        wrapper.append(image);
      } else if (project.artwork && window.createProjectMedia) wrapper.append(window.createProjectMedia(project, detail));
      else wrapper.append(element('span', 'media-fallback', project.name));
      return wrapper;
    }

    function link(label, href, className) {
      const anchor = element('a', className, label);
      anchor.href = href;
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
      return anchor;
    }

    function showProject(project) {
      const study = window.portfolioCases?.[project.slug];
      const body = element('div', 'dialog-body');
      const category = element('p', 'dialog-meta', [project.category, study?.status].filter(Boolean).join(' · '));
      const title = element('h2', 'dialog-title', project.name);
      title.id = 'project-title';
      const description = element('p', 'dialog-description', project.detail);
      const tags = element('ul', 'dialog-tags');
      tags.setAttribute('aria-label', '사용한 기술');
      for (const tag of project.stack) tags.append(element('li', 'tech-tag', tag));
      const actions = element('div', 'dialog-actions');
      const install = project.article.querySelector('.project-install');
      if (install) actions.append(link(install.textContent, install.href, 'dialog-install'));
      if (study?.demo) actions.append(link(study.demo[0], study.demo[1], 'dialog-demo'));
      if (project.sourceUrl) actions.append(link(project.sourceLabel, project.sourceUrl, 'dialog-repo'));
      body.append(category, title, description, tags, actions);
      const facts = element('dl', 'case-facts');
      const rows = [['기간', project.period], ['역할', project.role]];
      if (study?.event) rows.push(['참여·출품', study.event]);
      for (const [label, value] of rows.concat(study?.facts || [])) {
        facts.append(element('dt', '', label), element('dd', '', value));
      }
      body.append(facts);
      for (const [index, shot] of (study?.screenshots || []).entries()) {
        const figure = element('figure', 'case-screen');
        const original = link('', shot.src);
        const image = element('img');
        image.src = shot.src;
        image.alt = shot.alt;
        original.append(image);
        figure.append(original, element('figcaption', '', shot.caption));
        if (index === 0) facts.before(figure);
        else body.append(figure);
      }
      if (study?.sampleLabel) {
        const sample = element('details', 'case-sources');
        sample.append(element('summary', '', study.sampleLabel), media(project, true));
        body.append(sample);
      }
      const references = (study?.links || []).filter(([, href]) => ![...actions.children].some(action => action.href === href));
      if (references.length || study?.image) {
        const sources = element('details', 'case-sources');
        sources.append(element('summary', '', '구현·실험 자료'));
        if (study.image) {
          const figure = element('figure', 'case-image');
          const image = element('img');
          image.src = study.image.src;
          image.alt = study.image.alt;
          figure.append(image, element('figcaption', '', study.image.caption));
          sources.append(figure);
        }
        const list = element('ul');
        for (const [label, href] of references) {
          const item = element('li');
          item.append(link(label, href));
          list.append(item);
        }
        sources.append(list);
        body.append(sources);
      }
      if (study?.screenshots) content.replaceChildren(body);
      else content.replaceChildren(media(project, true), body);
      dialog.setAttribute('aria-labelledby', title.id);
      if (!dialog.open) dialog.showModal();
      dialog.scrollTop = 0;
      closeButton.focus({ preventScroll: true });
    }

    const projectPrefix = '#project/';
    for (const project of projects) {
      const anchor = grid.querySelector('[data-project="' + project.slug + '"]');
      const source = anchor.querySelector('.project-source');
      project.article = anchor.closest('article');
      project.name = anchor.querySelector('.project-title').textContent;
      project.period = anchor.querySelector('.project-period').textContent;
      project.role = anchor.querySelector('.project-role').textContent;
      project.sourceUrl = anchor.hash.startsWith('#case-') ? null : anchor.href;
      project.article.querySelector('.project-fallback')?.remove();
      project.sourceLabel = source.textContent;
      source.remove();
      anchor.href = projectPrefix + project.slug;
      anchor.setAttribute('aria-label', project.name + ' 자세히 보기');
      anchor.setAttribute('aria-haspopup', 'dialog');
      const meta = element('span', 'project-meta');
      meta.append(element('span', 'project-category', project.category), element('span', 'project-tech', project.technology));
      anchor.prepend(media(project), meta);
    }

    function displayArea(area) {
      activeArea = area;
      const visible = area === 'all' ? projects : projects.filter(project => project.areas.includes(area));
      for (const project of projects) project.article.hidden = !visible.includes(project);
      for (const group of groups) group.hidden = !group.querySelector('.project-item:not([hidden])');
      const filtered = area !== 'all';
      archiveTitle.textContent = filtered ? areas[area] + ' 작업 ' + visible.length + '개' : '프로젝트';
      counter.hidden = filtered;
      counter.textContent = filtered ? '' : '전체 ' + visible.length + '개';
      resetFilter.hidden = !filtered;
      document.dispatchEvent(new CustomEvent('project-area-change', { detail: area }));
    }

    function selectProjectArea(key) {
      const area = aliases[key] || key;
      if (!Object.hasOwn(areas, area)) return;
      if (area !== activeArea) displayArea(area);
      archiveTitle.focus({ preventScroll: true });
      section.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
    }

    resetFilter.addEventListener('click', () => selectProjectArea('all'));

    function findProject(slug) {
      const key = String(slug).toLowerCase();
      return projects.find(item => item.slug.toLowerCase() === (key === 'tracking-ai' ? 'the-sewer' : key));
    }
    function syncRoute() {
      const slug = location.hash.startsWith(projectPrefix) ? location.hash.slice(projectPrefix.length) : '';
      const project = findProject(slug);
      if (!project) {
        if (dialog.open) dialog.close();
        return;
      }
      if (slug.toLowerCase() === 'tracking-ai') history.replaceState(history.state, '', projectPrefix + project.slug);
      const previous = document.activeElement;
      returnFocus = previous?.matches('a[href^="#project/"], #about-slideit') ? previous : archiveTitle;
      showProject(project);
    }

    function openProject(slug, trigger = document.activeElement) {
      const project = findProject(slug);
      if (!project) return;
      returnFocus = trigger;
      history.pushState({ portfolioProject: project.slug }, '', projectPrefix + project.slug);
      showProject(project);
    }

    document.addEventListener('click', event => {
      const anchor = event.target.closest('a[href^="#project/"]');
      if (!anchor || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      openProject(anchor.hash.slice(projectPrefix.length), anchor);
    });
    window.addEventListener('hashchange', syncRoute);

    function closeProject() {
      if (!dialog.open || closingViaHistory) return;
      // A shared URL may be the first page in this tab; closing it should stay on the portfolio.
      if (history.state?.portfolioProject) {
        closingViaHistory = true;
        history.back();
      } else {
        history.replaceState(null, '', '#projects');
        dialog.close();
        section.scrollIntoView({ behavior: 'instant' });
      }
    }

    closeButton.addEventListener('click', closeProject);
    dialog.addEventListener('cancel', event => { event.preventDefault(); closeProject(); });
    dialog.addEventListener('pointerdown', event => {
      pressedBackdrop = event.target === dialog && outsideDialog(event);
    });
    function outsideDialog(event) {
      const bounds = dialog.getBoundingClientRect();
      return event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom;
    }
    dialog.addEventListener('click', event => {
      if (pressedBackdrop && event.target === dialog && outsideDialog(event)) closeProject();
      pressedBackdrop = false;
    });
    dialog.addEventListener('close', () => {
      if (dialog.open) return;
      closingViaHistory = false;
      pressedBackdrop = false;
      content.replaceChildren();
      if (returnFocus?.isConnected) returnFocus.focus({ preventScroll: true });
      returnFocus = null;
    });

    window.selectProjectArea = selectProjectArea;
    window.openPortfolioProject = openProject;
    displayArea('all');
    syncRoute();
    document.dispatchEvent(new Event('archive-ready'));
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initialize, { once: true });
  else initialize();
})();

