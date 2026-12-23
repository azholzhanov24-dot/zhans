import { listsService } from '../../services/listsService.js';
import {
  renderInteractiveList,
  renderListError,
  renderListLoading,
} from '../listRenderer.js';

/**
 * Вкладка «Кино»: список фильмов и сериалов на 2027 год.
 */
export async function renderMoviesTab(container) {
  let selectedType = 'Фильм';
  let items = [];
  let isSubmitting = false;

  container.innerHTML = `
    <section class="tab-panel animate-pop">
      <div class="festive-card rounded-[28px] p-5 sm:p-8 relative overflow-hidden">
        <h2 class="font-serif-title text-[29px] sm:text-[32px] leading-tight font-bold text-[#1B463A] mb-1.5">
          Кино и сериалы
        </h2>
        <p class="text-sm text-[#55625D] mb-5 leading-relaxed">
          Напиши список фильмов и сериалов, которые я должен буду посмотреть за 2027 год:
        </p>

        <form id="movie-form" class="bg-[#F6ECDC] border border-[#D99B38]/45 rounded-2xl p-3.5 sm:p-4 flex flex-col gap-3 mb-5">
          <div class="flex gap-2">
            <button type="button" data-type="Фильм" class="movie-type-btn flex-1 py-2.5 rounded-xl text-xs font-extrabold bg-[#1B463A] text-white shadow-sm transition-all cursor-pointer">
              Фильм
            </button>
            <button type="button" data-type="Сериал" class="movie-type-btn flex-1 py-2.5 rounded-xl text-xs font-extrabold bg-white text-[#55625D] border border-[#1B463A]/15 transition-all cursor-pointer">
              Сериал
            </button>
          </div>
          <input
            id="movie-input"
            type="text"
            placeholder="Название фильма или сериала..."
            required
            class="w-full px-3.5 py-3 rounded-xl border-2 border-[#1B463A]/15 bg-white text-sm font-semibold outline-none focus:border-[#1B463A]"
          />
          <button
            id="movie-submit-btn"
            type="submit"
            class="w-full py-3 rounded-xl bg-[#1B463A] hover:bg-[#245A4B] disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-extrabold shadow-md shadow-[#1B463A]/20 transition-colors cursor-pointer"
          >
            Добавить в список
          </button>
        </form>

        <div id="movies-error" class="hidden mb-4 rounded-2xl border-2 border-[#B82335]/30 bg-[#FFFDF9] px-4 py-3 text-xs font-bold text-[#B82335] break-words"></div>
        <div id="movies-list" class="flex flex-col gap-2.5"></div>
      </div>
    </section>
  `;

  const listEl = container.querySelector('#movies-list');
  const errorEl = container.querySelector('#movies-error');
  const formEl = container.querySelector('#movie-form');
  const inputEl = container.querySelector('#movie-input');
  const submitBtn = container.querySelector('#movie-submit-btn');
  const typeBtns = container.querySelectorAll('.movie-type-btn');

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
      emptyText: 'Список пока пуст — добавь первый фильм или сериал',
      showNoteAsBadge: true,
      onToggle: async (id, nextDone) => {
        clearError();
        try {
          const updated = await listsService.toggleItem(id, nextDone);
          items = items.map((item) => (item.id === id ? updated : item));
          drawList();
        } catch (err) {
          console.error('Ошибка при обновлении фильма:', err);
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
          console.error('Ошибка при удалении фильма:', err);
          showError('Не удалось удалить запись', err);
        }
      },
    });
  };

  typeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedType = btn.dataset.type;
      typeBtns.forEach((b) => {
        b.classList.remove('bg-[#1B463A]', 'text-white', 'shadow-sm');
        b.classList.add('bg-white', 'text-[#55625D]', 'border', 'border-[#1B463A]/15');
      });
      btn.classList.add('bg-[#1B463A]', 'text-white', 'shadow-sm');
      btn.classList.remove('bg-white', 'text-[#55625D]', 'border', 'border-[#1B463A]/15');
    });
  });

  formEl.addEventListener('submit', async (e) => {
    e.preventDefault();
    const val = inputEl.value.trim();
    if (!val || isSubmitting) return;

    clearError();
    isSubmitting = true;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Добавление...';

    try {
      const created = await listsService.addItem('movies', val, selectedType);
      items = [created, ...items];
      drawList();
      inputEl.value = '';
    } catch (err) {
      console.error('Ошибка при добавлении фильма:', err);
      showError('Не удалось добавить запись', err);
    } finally {
      isSubmitting = false;
      submitBtn.disabled = false;
      submitBtn.textContent = 'Добавить в список';
    }
  });

  renderListLoading(listEl);
  try {
    items = await listsService.getItems('movies');
    drawList();
  } catch (err) {
    console.error('Ошибка при загрузке фильмов:', err);
    renderListError(listEl, `Не удалось загрузить список: ${err?.message || 'Неизвестная ошибка'}`);
  }
}
