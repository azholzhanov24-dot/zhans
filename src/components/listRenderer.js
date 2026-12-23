import { escapeHtml } from '../utils/escapeHtml.js';

/**
 * Показывает аккуратное состояние загрузки списка.
 */
export function renderListLoading(container) {
  if (!container) return;
  container.innerHTML = `
    <div class="flex items-center justify-center gap-2.5 py-6 px-4 rounded-2xl border-2 border-[#D99B38]/30 bg-[#FFFDF9]/80 text-xs font-bold text-[#1B463A]">
      <svg class="w-4 h-4 animate-spin text-[#1B463A]" viewBox="0 0 24 24" fill="none">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3"></circle>
        <path class="opacity-85" fill="currentColor" d="M4 12a8 8 0 0 1 8-8v3a5 5 0 0 0-5 5H4z"></path>
      </svg>
      <span>Загрузка...</span>
    </div>
  `;
}

/**
 * Показывает сообщение об ошибке при сбое запроса.
 */
export function renderListError(container, message = 'Не удалось загрузить список. Попробуй обновить страницу.') {
  if (!container) return;
  container.innerHTML = `
    <div class="text-center py-5 px-4 rounded-2xl border-2 border-[#B82335]/30 bg-[#FFFDF9] text-xs font-bold text-[#B82335]">
      ${escapeHtml(message)}
    </div>
  `;
}

/**
 * Рендерит интерактивный список элементов с отметкой выполнения и кнопкой удаления.
 */
export function renderInteractiveList(
  container,
  items,
  { emptyText, showNoteAsBadge = false, defaultBadge = '', onToggle, onDelete }
) {
  if (!container) return;

  if (!items.length) {
    container.innerHTML = `
      <div class="text-center py-6 px-4 rounded-2xl border-2 border-dashed border-[#D99B38]/40 bg-[#FFFDF9]/70 text-xs font-semibold text-[#55625D]">
        ${escapeHtml(emptyText)}
      </div>
    `;
    return;
  }

  container.innerHTML = '';

  for (const item of items) {
    const isDone = Boolean(item.is_done);
    const badgeText = showNoteAsBadge ? item.note : defaultBadge;
    const subNote = showNoteAsBadge ? '' : item.note;

    const card = document.createElement('div');
    card.className =
      'flex items-center justify-between gap-2.5 sm:gap-3 bg-white px-3.5 sm:px-4 py-3.5 rounded-2xl border-2 border-[#1B463A]/10 shadow-sm cursor-pointer transition-all hover:border-[#D99B38]';

    card.innerHTML = `
      <div class="flex items-start sm:items-center gap-3 text-left min-w-0 flex-1">
        <div class="w-5 h-5 mt-0.5 sm:mt-0 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
          isDone
            ? 'bg-[#1B463A] border-[#1B463A] text-white'
            : 'border-[#1B463A] text-transparent'
        }">
          <svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <div class="min-w-0 flex-1">
          <div class="text-[14.5px] font-bold break-words ${
            isDone ? 'line-through text-[#55625D]' : 'text-[#1E2623]'
          }">
            ${escapeHtml(item.title)}
          </div>
          ${
            subNote
              ? `<div class="text-xs text-[#55625D] mt-0.5 break-words">${escapeHtml(subNote)}</div>`
              : ''
          }
        </div>
      </div>

      <div class="flex items-center gap-1.5 shrink-0">
        ${
          badgeText
            ? `<span class="text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-[#F6ECDC] text-[#1B463A] border border-[#D99B38]/40 whitespace-nowrap">${escapeHtml(badgeText)}</span>`
            : ''
        }
        <button
          type="button"
          aria-label="Удалить запись"
          class="delete-item-btn w-8 h-8 rounded-xl flex items-center justify-center text-[#55625D] hover:text-[#B82335] hover:bg-[#F6ECDC] transition-colors cursor-pointer"
        >
          <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M3 6h18" />
            <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" />
            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
          </svg>
        </button>
      </div>
    `;

    card.addEventListener('click', () => onToggle(item.id, !isDone));

    const deleteBtn = card.querySelector('.delete-item-btn');
    deleteBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      onDelete(item.id);
    });

    container.appendChild(card);
  }
}
