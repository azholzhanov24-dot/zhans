import { listsService } from '../../services/listsService.js';
import {
  renderInteractiveList,
  renderListError,
  renderListLoading,
} from '../listRenderer.js';

/**
 * Вкладка «Подарки»: список подарков на 2027 год.
 */
export async function renderGiftsTab(container) {
  let items = [];
  let isSubmitting = false;

  container.innerHTML = `
    <section class="tab-panel animate-pop">
      <div class="festive-card rounded-[28px] p-5 sm:p-8 relative overflow-hidden">
        <h2 class="font-serif-title text-[29px] sm:text-[32px] leading-tight font-bold text-[#1B463A] mb-1.5">
          Список подарков на 2027
        </h2>
        <p class="text-sm text-[#55625D] mb-5 leading-relaxed">
          Напиши сюда подарки, которые я должен буду подарить тебе в течение 2027 года:
        </p>

        <form id="gift-form" class="bg-[#F6ECDC] border border-[#D99B38]/45 rounded-2xl p-3.5 sm:p-4 flex flex-col gap-3 mb-5">
          <input
            id="gift-input"
            type="text"
            placeholder="Что хочешь получить..."
            required
            class="w-full px-3.5 py-3 rounded-xl border-2 border-[#1B463A]/15 bg-white text-sm font-semibold outline-none focus:border-[#1B463A]"
          />
          <button
            id="gift-submit-btn"
            type="submit"
            class="w-full py-3 rounded-xl bg-gradient-to-b from-[#C82337] to-[#9B1828] disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-extrabold shadow-md shadow-[#9B1828]/25 hover:brightness-105 transition-all cursor-pointer"
          >
            Добавить в список
          </button>
        </form>

        <div id="gifts-error" class="hidden mb-4 rounded-2xl border-2 border-[#B82335]/30 bg-[#FFFDF9] px-4 py-3 text-xs font-bold text-[#B82335] break-words"></div>
        <div id="gifts-list" class="flex flex-col gap-2.5"></div>
      </div>
    </section>
  `;

  const listEl = container.querySelector('#gifts-list');
  const errorEl = container.querySelector('#gifts-error');
  const formEl = container.querySelector('#gift-form');
  const inputEl = container.querySelector('#gift-input');
  const submitBtn = container.querySelector('#gift-submit-btn');

  const showError = (prefix, err) => {
    errorEl.textContent = `${prefix}: ${err?.message || 'Неизвестная ошибка'}`;
    errorEl.classList.remove('hidden');
  };

  const clearError = () => {
    errorEl.textContent = '';
    errorEl.classList.add('hidden');
  };

  const drawList = () => {
    renderInteractiveList(listEl, items, {
      emptyText: 'Список пока пуст — добавь первый подарок, который тебя порадует',
      defaultBadge: 'Подарок',
      onToggle: async (id, nextDone) => {
        clearError();
        try {
          const updated = await listsService.toggleItem(id, nextDone);
          items = items.map((item) => (item.id === id ? updated : item));
          drawList();
        } catch (err) {
          console.error('Ошибка при обновлении подарка:', err);
          showError('Не удалось обновить статус', err);
        }
      },
      onDelete: async (id) => {
        clearError();
        try {
          await listsService.deleteItem(id);
          items = items.filter((item) => item.id !== id);
          drawList();
        } catch (err) {
          console.error('Ошибка при удалении подарка:', err);
          showError('Не удалось удалить подарок', err);
        }
      },
    });
  };

  formEl.addEventListener('submit', async (e) => {
    e.preventDefault();
    const val = inputEl.value.trim();
    if (!val || isSubmitting) return;

    clearError();
    isSubmitting = true;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Добавление...';

    try {
      const created = await listsService.addItem('gifts', val, null);
      items = [created, ...items];
      drawList();
      inputEl.value = '';
    } catch (err) {
      console.error('Ошибка при добавлении подарка:', err);
      showError('Не удалось добавить подарок', err);
    } finally {
      isSubmitting = false;
      submitBtn.disabled = false;
      submitBtn.textContent = 'Добавить в список';
    }
  });

  renderListLoading(listEl);
  try {
    items = await listsService.getItems('gifts');
    drawList();
  } catch (err) {
    console.error('Ошибка при загрузке подарков:', err);
    renderListError(listEl, `Не удалось загрузить список: ${err?.message || 'Неизвестная ошибка'}`);
  }
}
