import { listsService } from '../../services/listsService.js';
import {
  renderInteractiveList,
  renderListError,
  renderListLoading,
} from '../listRenderer.js';

/**
 * Вкладка «Цели»: желания и цели на 2027 год.
 */
export async function renderGoalsTab(container) {
  let items = [];
  let isSubmitting = false;

  container.innerHTML = `
    <section class="tab-panel animate-pop">
      <div class="festive-card rounded-[28px] p-5 sm:p-8 relative overflow-hidden">
        <h2 class="font-serif-title text-[29px] sm:text-[32px] leading-tight font-bold text-[#1B463A] mb-1.5">
          Желания и цели
        </h2>
        <p class="text-sm text-[#55625D] mb-5 leading-relaxed">
          Запиши сюда всё, о чём мечтаешь и чего хочешь достичь в новом году:
        </p>

        <form id="goal-form" class="bg-[#F6ECDC] border border-[#D99B38]/45 rounded-2xl p-3.5 sm:p-4 flex flex-col gap-3 mb-5">
          <input
            id="goal-input"
            type="text"
            placeholder="Напиши цель или желание..."
            required
            class="w-full px-3.5 py-3 rounded-xl border-2 border-[#1B463A]/15 bg-white text-sm font-semibold outline-none focus:border-[#1B463A]"
          />
          <button
            id="goal-submit-btn"
            type="submit"
            class="w-full py-3 rounded-xl bg-[#1B463A] hover:bg-[#245A4B] disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-extrabold shadow-md shadow-[#1B463A]/20 transition-colors cursor-pointer"
          >
            Сохранить цель
          </button>
        </form>

        <div id="goals-error" class="hidden mb-4 rounded-2xl border-2 border-[#B82335]/30 bg-[#FFFDF9] px-4 py-3 text-xs font-bold text-[#B82335] break-words"></div>
        <div id="goals-list" class="flex flex-col gap-2.5"></div>
      </div>
    </section>
  `;

  const listEl = container.querySelector('#goals-list');
  const errorEl = container.querySelector('#goals-error');
  const formEl = container.querySelector('#goal-form');
  const inputEl = container.querySelector('#goal-input');
  const submitBtn = container.querySelector('#goal-submit-btn');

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
      emptyText: 'Список пока пуст — запиши свою первую цель на 2027 год',
      defaultBadge: 'Цель',
      onToggle: async (id, nextDone) => {
        clearError();
        try {
          const updated = await listsService.toggleItem(id, nextDone);
          items = items.map((item) => (item.id === id ? updated : item));
          drawList();
        } catch (err) {
          console.error('Ошибка при обновлении цели:', err);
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
          console.error('Ошибка при удалении цели:', err);
          showError('Не удалось удалить цель', err);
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
    submitBtn.textContent = 'Сохранение...';

    try {
      const created = await listsService.addItem('goals', val, null);
      items = [created, ...items];
      drawList();
      inputEl.value = '';
    } catch (err) {
      console.error('Ошибка при сохранении цели:', err);
      showError('Не удалось сохранить цель', err);
    } finally {
      isSubmitting = false;
      submitBtn.disabled = false;
      submitBtn.textContent = 'Сохранить цель';
    }
  });

  renderListLoading(listEl);
  try {
    items = await listsService.getItems('goals');
    drawList();
  } catch (err) {
    console.error('Ошибка при загрузке целей:', err);
    renderListError(listEl, `Не удалось загрузить список: ${err?.message || 'Неизвестная ошибка'}`);
  }
}
