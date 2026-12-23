import { renderLetterTab } from './tabs/letterTab.js';
import { renderMoviesTab } from './tabs/moviesTab.js';
import { renderGoalsTab } from './tabs/goalsTab.js';
import { renderGiftsTab } from './tabs/giftsTab.js';
import { renderMeetingTab } from './tabs/meetingTab.js';

const TABS = [
  { id: 'letter', label: 'Письмо', render: renderLetterTab },
  { id: 'movies', label: 'Кино', render: renderMoviesTab },
  { id: 'goals', label: 'Цели', render: renderGoalsTab },
  { id: 'gifts', label: 'Подарки', render: renderGiftsTab },
  { id: 'meeting', label: 'Встреча', render: renderMeetingTab },
];

const ACTIVE_TAB_CLASSES = ['bg-[#1B463A]', 'text-[#FFFDF9]', 'shadow-md', 'shadow-[#1B463A]/25'];
const INACTIVE_TAB_CLASSES = ['text-[#55625D]', 'hover:text-[#1B463A]'];

/**
 * Рендерит основной экран приложения с верхней навигацией из 5 вкладок.
 */
export function renderMainApp(container) {
  let activeTabId = 'letter';

  const navButtonsHtml = TABS.map((tab) => {
    const isActive = tab.id === activeTabId;
    const stateClasses = isActive
      ? ACTIVE_TAB_CLASSES.join(' ')
      : INACTIVE_TAB_CLASSES.join(' ');
    return `
      <button
        type="button"
        data-tab="${tab.id}"
        class="nav-tab flex-1 whitespace-nowrap px-2.5 sm:px-3.5 py-2.5 rounded-xl text-[12.5px] sm:text-[13.5px] font-extrabold transition-all cursor-pointer ${stateClasses}"
      >
        ${tab.label}
      </button>
    `;
  }).join('');

  container.innerHTML = `
    <main id="main-app" class="relative z-10 max-w-[560px] mx-auto px-3 sm:px-4 pt-9 pb-16">
      <nav class="sticky top-5 z-30 festive-nav rounded-2xl p-1 sm:p-1.5 flex gap-1 sm:gap-1.5 overflow-x-auto no-scrollbar mb-6">
        ${navButtonsHtml}
      </nav>
      <div id="tab-content"></div>
    </main>
  `;

  const navTabs = container.querySelectorAll('.nav-tab');
  const tabContent = container.querySelector('#tab-content');

  const switchTab = async (tabId) => {
    activeTabId = tabId;

    navTabs.forEach((btn) => {
      const isCurrent = btn.dataset.tab === tabId;
      btn.classList.remove(...ACTIVE_TAB_CLASSES, ...INACTIVE_TAB_CLASSES);
      btn.classList.add(...(isCurrent ? ACTIVE_TAB_CLASSES : INACTIVE_TAB_CLASSES));
    });

    const tabConfig = TABS.find((t) => t.id === tabId);
    if (tabConfig) {
      await tabConfig.render(tabContent);
    }
  };

  navTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      if (target && target !== activeTabId) {
        switchTab(target);
      }
    });
  });

  switchTab(activeTabId);
}
