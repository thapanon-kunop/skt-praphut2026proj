import type { PageName } from './types.ts';

export interface Navigator {
  goTo: (page: PageName) => void;
  getCurrentPage: () => PageName;
}

export function createNavigator(onBeforeLeaveQuiz: () => void): Navigator {
  const pageElements = new Map<PageName, HTMLElement>();
  const nodes = document.querySelectorAll<HTMLElement>('[data-page]');

  nodes.forEach((node) => {
    const name = node.dataset.page as PageName | undefined;
    if (name) {
      pageElements.set(name, node);
    }
  });

  let currentPage: PageName = 'home';

  const goTo = (nextPage: PageName): void => {
    if (currentPage === 'quiz' && nextPage !== 'quiz') {
      onBeforeLeaveQuiz();
    }

    currentPage = nextPage;
    pageElements.forEach((element, pageName) => {
      const isTarget = pageName === nextPage;
      element.hidden = !isTarget;
      element.classList.toggle('is-active', isTarget);
    });

    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return {
    goTo,
    getCurrentPage: () => currentPage,
  };
}
