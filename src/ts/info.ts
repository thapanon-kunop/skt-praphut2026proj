function setupScrollSpy(): void {
  const sections = Array.from(
    document.querySelectorAll<HTMLElement>('section[data-chapter]')
  );
  const links = Array.from(
    document.querySelectorAll<HTMLAnchorElement>('[data-chapter-link]')
  );

  if (sections.length === 0 || links.length === 0) return;

  let activeId = sections[0].id;

  const applyActiveState = (targetId: string): void => {
    activeId = targetId;

    for (const link of links) {
      const matches = link.dataset.chapterLink === targetId;
      link.classList.toggle('is-active', matches);

      if (matches) {
        link.setAttribute('aria-current', 'location');
        if (link.classList.contains('mobile-chapter-link')) {
          link.scrollIntoView({
            behavior: 'auto',
            block: 'nearest',
            inline: 'center',
          });
        }
      } else {
        link.removeAttribute('aria-current');
      }
    }
  };

  applyActiveState(activeId);

  if (!('IntersectionObserver' in window)) return;

  const visibleIds = new Set<string>();

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const id = entry.target.id;
        if (entry.isIntersecting) {
          visibleIds.add(id);
        } else {
          visibleIds.delete(id);
        }
      }

      if (visibleIds.size > 0) {
        const topMost = sections.find((sec) => visibleIds.has(sec.id));
        if (topMost && topMost.id !== activeId) {
          applyActiveState(topMost.id);
        }
      }
    },
    {
      rootMargin: '-18% 0px -62% 0px',
      threshold: 0,
    }
  );

  for (const section of sections) {
    observer.observe(section);
  }
}

function setupReadingProgress(): void {
  const progressBar = document.getElementById('reading-progress');
  if (!progressBar) return;

  let ticking = false;

  const updateProgress = (): void => {
    ticking = false;
    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;
    const ratio =
      maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
    progressBar.style.setProperty('--scroll-progress', ratio.toFixed(4));
  };

  const requestUpdate = (): void => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(updateProgress);
  };

  updateProgress();
  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate, { passive: true });
}

setupScrollSpy();
setupReadingProgress();
