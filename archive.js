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
      slug: 'NOCAP-Extension', artwork: 'NOCAP-Extension', areas: ['app', 'ai'],
      category: 'Chrome 확장', technology: '온디바이스 AI',
      detail: '영상을 떠나지 않고 자막 내용을 살펴볼 수 있도록 분석 결과를 브라우저 위젯으로 표시합니다.',
      stack: ['Chrome 확장', '온디바이스 AI']
    },
    {
      slug: 'vs-arena', artwork: 'vs-arena', areas: ['game'],
      category: '브라우저 게임', technology: '시드 기반 시뮬레이션',
      detail: '대결을 시뮬레이션하고 시드를 공유합니다. 같은 시드를 입력하면 다른 사람도 같은 대결을 재현할 수 있습니다.',
      stack: ['JavaScript', '시드 기반 시뮬레이션']
    },
    {
      slug: 'stonks-atlas', artwork: 'stonks-atlas', areas: ['data'],
      category: '데이터 분석', technology: 'Python',
      detail: '한국·미국 주식과 가상자산을 대상으로 투자 전략을 검정하고, 채택 및 기각 결과와 근거를 대시보드로 공개했습니다.',
      stack: ['Python', '주식시장 데이터']
    },
    {
      slug: 'pairing-buddy', artwork: 'pairing-buddy', areas: ['app', 'planning'],
      category: '앱 프로토타입', technology: '모바일 UI',
      detail: '스와이프로 술과 안주에 대한 선호를 기록하는 앱을 기획했습니다. 팀의 현장조사를 바탕으로 추천이 쓰이는 상황을 구체화했습니다.',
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
      if (project.slug === 'ggk') {
        const sample = element('details', 'case-sources');
        sample.append(element('summary', '', '예시 데이터로 작업일 바꿔보기'), media(project, true));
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

