(() => {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const STORAGE = {
    theme: "intro:theme",
    compact: "intro:compact",
  };

  const FULL_TEXT = [
    "자기소개서",
    "",
    "지원 동기 및 포부",
    "안녕하세요. 소프트웨어 개발자로서 사용자에게 가치 있는 서비스를 제공하고 싶은 김민수입니다.",
    "저는 대학에서 컴퓨터공학을 전공하며 프로그래밍의 기초를 다졌고, 졸업 후 2년간 스타트업에서 웹 개발 업무를 담당했습니다. 빠르게 변화하는 IT 업계에서 새로운 기술을 학습하고 적용하는 것에 큰 흥미를 느끼며, 특히 사용자 경험을 개선하는 기술적 솔루션을 찾는 것을 좋아합니다.",
    "귀사는 혁신적인 기술력과 우수한 개발 문화로 업계에서 인정받고 있으며, 이러한 환경에서 저의 기술적 역량을 더욱 발전시키고 의미 있는 프로젝트에 기여하고 싶습니다.",
    "",
    "성격의 장단점",
    "장점:",
    "- 꾸준한 학습 의지: 새로운 기술 트렌드에 관심이 많아 개인 시간을 활용해 온라인 강의를 수강하고 사이드 프로젝트를 진행합니다.",
    "- 협업과 소통: 팀 프로젝트에서 다른 개발자, 디자이너, 기획자와 원활히 소통하며 공동의 목표를 달성하는 것을 중요하게 생각합니다.",
    "- 문제 해결 지향적: 복잡한 버그나 기술적 이슈에 직면했을 때 포기하지 않고 다양한 접근 방법을 시도하여 해결책을 찾습니다.",
    "단점:",
    "- 완벽주의 성향: 때로는 코드의 완성도에 지나치게 집착하여 일정에 영향을 줄 수 있습니다. 이를 개선하기 위해 우선순위를 명확히 하고 적정 수준의 완성도를 목표로 하는 연습을 하고 있습니다.",
    "",
    "생활신조",
    "\"기술은 사람을 위해 존재한다\"",
    "개발자로서 항상 사용자의 관점에서 생각하려 노력합니다. 아무리 기술적으로 뛰어난 코드라도 실제 사용자에게 도움이 되지 않는다면 의미가 없다고 생각합니다. 사용자가 더 편리하고 효율적으로 업무를 처리할 수 있도록 돕는 것이 개발자의 사명이라고 믿습니다.",
    "",
    "학창시절 경험 및 특이사항",
    "대학교 3학년 때 교내 해커톤에서 \"지역 상권 활성화 앱\"을 개발하여 우수상을 수상했습니다. 이 프로젝트에서 팀장을 맡아 5명의 팀원과 함께 48시간 동안 React Native로 모바일 앱을 완성했습니다.",
    "특히 백엔드 API 설계부터 프론트엔드 구현까지 전 과정에 참여하면서 풀스택 개발 경험을 쌓을 수 있었고, 짧은 시간 내에 팀원들의 역량을 파악하고 업무를 효율적으로 분배하는 리더십을 발휘했습니다.",
    "또한 대학교 4년간 컴퓨터공학과 학회에서 활동하며 후배들에게 프로그래밍을 가르치는 멘토링을 진행했습니다. 복잡한 개념을 쉽게 설명하는 능력을 기를 수 있었고, 이는 현재 팀 내에서 코드 리뷰와 기술 공유를 할 때 큰 도움이 되고 있습니다.",
    "",
    "입사 후 포부",
    "입사 후에는 먼저 귀사의 개발 문화와 코딩 컨벤션에 빠르게 적응하여 팀의 일원으로서 역할을 다하겠습니다.",
    "단기적으로는 맡은 업무를 성실히 수행하면서 귀사의 비즈니스 도메인에 대한 이해도를 높이고, 기존 팀원들과의 협업을 통해 개발 실력을 향상시키겠습니다.",
    "중장기적으로는 기술 리더로 성장하여 주니어 개발자들을 멘토링하고, 새로운 기술 도입과 개발 프로세스 개선에 기여하고 싶습니다. 특히 클라우드 기술과 마이크로서비스 아키텍처에 대한 전문성을 쌓아 서비스의 확장성과 안정성 향상에 기여하겠습니다.",
    "궁극적으로는 귀사와 함께 성장하여 IT 업계에서 인정받는 개발자가 되고, 사용자에게 진정한 가치를 제공하는 혁신적인 서비스 개발에 핵심적인 역할을 담당하고 싶습니다.",
  ].join("\n");

  const SUMMARY_TEXT = [
    "김민수 | 자기소개 요약",
    "- 사용자에게 가치 있는 서비스를 만들고 싶은 웹 개발자",
    "- 스타트업 웹 개발 2년, 학습/적용에 강점",
    "- 강점: 학습 의지 · 협업/소통 · 문제 해결",
    "- 경험: 해커톤 팀장(48시간, React Native) · 풀스택 관점 · 멘토링",
    "- 목표: 기술 리더 성장, 클라우드/MSA 전문성으로 확장성과 안정성 향상",
  ].join("\n");

  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(showToast._t);
    showToast._t = window.setTimeout(() => toast.classList.remove("show"), 1800);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      showToast("클립보드에 복사했어요.");
    } catch {
      // Fallback for older browsers / blocked permissions
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      showToast(ok ? "클립보드에 복사했어요." : "복사에 실패했어요.");
    }
  }

  function getPreferredTheme() {
    const stored = localStorage.getItem(STORAGE.theme);
    if (stored === "light" || stored === "dark") return stored;
    const prefersLight = window.matchMedia?.("(prefers-color-scheme: light)")?.matches;
    return prefersLight ? "light" : "dark";
  }

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem(STORAGE.theme, theme);
  }

  function setupTheme() {
    const themeToggle = $("#themeToggle");
    const initial = getPreferredTheme();
    applyTheme(initial);

    if (themeToggle) {
      themeToggle.addEventListener("click", () => {
        const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
        applyTheme(next);
        showToast(next === "dark" ? "다크 모드" : "라이트 모드");
      });
    }
  }

  function setupCompact() {
    const btn = $("#toggleCompact");
    const stored = localStorage.getItem(STORAGE.compact);
    if (stored === "1") document.body.classList.add("compact");

    btn?.addEventListener("click", () => {
      document.body.classList.toggle("compact");
      const on = document.body.classList.contains("compact");
      localStorage.setItem(STORAGE.compact, on ? "1" : "0");
      showToast(on ? "컴팩트 보기: ON" : "컴팩트 보기: OFF");
    });
  }

  function setupNavMobile() {
    const toggle = $(".nav-toggle");
    const list = $("#navList");
    if (!toggle || !list) return;

    const setOpen = (open) => {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      list.classList.toggle("open", open);
    };

    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      setOpen(open);
    });

    // Close menu after clicking a link (mobile)
    list.addEventListener("click", (e) => {
      const a = e.target.closest("a");
      if (!a) return;
      setOpen(false);
    });
  }

  function setupScrollSpy() {
    const links = $$(".nav-link");
    const sections = links
      .map((a) => {
        const id = a.getAttribute("href")?.slice(1);
        return id ? document.getElementById(id) : null;
      })
      .filter(Boolean);

    const map = new Map();
    links.forEach((a) => {
      const id = a.getAttribute("href")?.slice(1);
      if (id) map.set(id, a);
    });

    const setCurrent = (id) => {
      links.forEach((a) => a.removeAttribute("aria-current"));
      const link = map.get(id);
      if (link) link.setAttribute("aria-current", "true");
    };

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0))[0];
        if (visible?.target?.id) setCurrent(visible.target.id);
      },
      {
        root: null,
        threshold: [0.2, 0.35, 0.5, 0.7],
        rootMargin: "-20% 0px -65% 0px",
      },
    );

    sections.forEach((s) => io.observe(s));
  }

  function setupProgress() {
    const bar = $("#progressBar");
    if (!bar) return;

    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const pct = max > 0 ? (doc.scrollTop / max) * 100 : 0;
      bar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  function setupTopButtons() {
    const toTop = $("#toTop");
    const fab = $("#fabTop");
    const go = () => window.scrollTo({ top: 0, behavior: "smooth" });

    toTop?.addEventListener("click", go);
    fab?.addEventListener("click", go);

    const onScroll = () => {
      const show = (document.documentElement.scrollTop || document.body.scrollTop) > 400;
      fab?.classList.toggle("show", show);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  function sectionText(sectionEl) {
    // Extract readable text from a section, keeping headings.
    const title = sectionEl.querySelector("h2")?.textContent?.trim();
    const parts = [];
    if (title) parts.push(title);
    parts.push(
      ...$$("h3, p, li", sectionEl).map((el) => el.textContent?.replace(/\s+/g, " ").trim()).filter(Boolean),
    );
    return parts.join("\n");
  }

  function setupCopy() {
    $("#copyAll")?.addEventListener("click", () => copyText(FULL_TEXT));
    $("#copySummary")?.addEventListener("click", () => copyText(SUMMARY_TEXT));

    $$(".js-copy-section").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sel = btn.getAttribute("data-copy-target");
        const section = sel ? $(sel) : null;
        if (!section) return;
        copyText(sectionText(section));
      });
    });
  }

  function setupPrint() {
    $("#printBtn")?.addEventListener("click", () => window.print());
  }

  function setupSmoothAnchors() {
    // Smooth scroll for in-page anchors
    document.addEventListener("click", (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const href = a.getAttribute("href");
      if (!href || href === "#") return;

      const id = href.slice(1);
      const el = document.getElementById(id);
      if (!el) return;

      e.preventDefault();
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", href);
    });
  }

  function setupYear() {
    const y = $("#year");
    if (y) y.textContent = String(new Date().getFullYear());
  }

  // Init
  setupTheme();
  setupCompact();
  setupNavMobile();
  setupSmoothAnchors();
  setupScrollSpy();
  setupProgress();
  setupTopButtons();
  setupCopy();
  setupPrint();
  setupYear();
})();


