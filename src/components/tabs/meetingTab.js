import { listsService } from '../../services/listsService.js';
import { escapeHtml } from '../../utils/escapeHtml.js';

function parseMeetingNote(note) {
  if (!note) return { date: '', time: '' };
  const match = note.match(/^Дата:\s*(.*?)\s*\|\s*Время:\s*(.*)$/);
  if (!match) return { date: '', time: '' };
  return { date: match[1] || '', time: match[2] || '' };
}

/**
 * Вкладка «Встреча»: интерактивный изумрудно-золотой билет, где можно указать дату, время и место.
 */
export async function renderMeetingTab(container) {
  let existingId = null;
  let isSubmitting = false;

  container.innerHTML = `
    <section class="tab-panel animate-pop">
      <div class="festive-card rounded-[28px] p-5 sm:p-8">
        <h2 class="font-serif-title text-[29px] sm:text-[32px] leading-tight font-bold text-[#1B463A] mb-1.5">
          Наша новогодняя гулянка
        </h2>
        <p class="text-sm text-[#55625D] mb-5 leading-relaxed">
          Напиши удобные для тебя дату, время и место — билет сохранится для нас обоих:
        </p>

        <div class="rounded-3xl bg-gradient-to-br from-[#1B463A] via-[#14352C] to-[#5E141D] text-[#FFFDF9] p-5 sm:p-6 border-2 border-[#D99B38] shadow-2xl">
          <div class="flex justify-between items-center pb-4 mb-5 border-b border-dashed border-[#F3D18A]/45 gap-2">
            <span class="text-xs font-extrabold uppercase tracking-widest text-[#F3D18A]">
              Билет на двоих
            </span>
            <span id="meeting-status-badge" class="text-xs font-bold bg-[#B82335] text-white px-3 py-1 rounded-full whitespace-nowrap">
              Загрузка...
            </span>
          </div>

          <form id="meeting-form" class="space-y-3.5 mb-5">
            <div class="bg-black/25 border border-white/10 rounded-2xl px-4 py-3">
              <label for="meeting-date" class="block text-xs text-[#F3D18A] font-bold mb-1.5">
                Дата
              </label>
              <input
                id="meeting-date"
                type="text"
                required
                placeholder="Например: 30 или 31 декабря"
                class="w-full px-3.5 py-2.5 rounded-xl bg-white/95 text-[#1E2623] text-sm font-bold placeholder:font-semibold placeholder:text-[#55625D]/70 outline-none focus:ring-2 focus:ring-[#F3D18A]"
              />
            </div>

            <div class="bg-black/25 border border-white/10 rounded-2xl px-4 py-3">
              <label for="meeting-time" class="block text-xs text-[#F3D18A] font-bold mb-1.5">
                Время
              </label>
              <input
                id="meeting-time"
                type="text"
                required
                placeholder="Во сколько тебе удобно?"
                class="w-full px-3.5 py-2.5 rounded-xl bg-white/95 text-[#1E2623] text-sm font-bold placeholder:font-semibold placeholder:text-[#55625D]/70 outline-none focus:ring-2 focus:ring-[#F3D18A]"
              />
            </div>

            <div class="bg-black/25 border border-white/10 rounded-2xl px-4 py-3">
              <label for="meeting-place" class="block text-xs text-[#F3D18A] font-bold mb-1.5">
                Место
              </label>
              <input
                id="meeting-place"
                type="text"
                required
                placeholder="Куда пойдём гулять?"
                class="w-full px-3.5 py-2.5 rounded-xl bg-white/95 text-[#1E2623] text-sm font-bold placeholder:font-semibold placeholder:text-[#55625D]/70 outline-none focus:ring-2 focus:ring-[#F3D18A]"
              />
            </div>

            <button
              id="meeting-submit-btn"
              type="submit"
              class="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-b from-[#E5AA46] to-[#C68624] text-[#142B24] font-extrabold text-sm shadow-lg shadow-black/25 hover:brightness-105 disabled:opacity-60 disabled:cursor-not-allowed transition-all cursor-pointer"
            >
              Сохранить нашу встречу
            </button>
          </form>

          <div id="meeting-feedback" class="hidden mb-4 rounded-2xl px-4 py-3 text-xs font-bold text-center"></div>

          <div class="text-center text-sm font-extrabold text-[#F3D18A] tracking-wide">
            Буду очень ждать тебя
          </div>
        </div>
      </div>
    </section>
  `;

  const formEl = container.querySelector('#meeting-form');
  const dateInput = container.querySelector('#meeting-date');
  const timeInput = container.querySelector('#meeting-time');
  const placeInput = container.querySelector('#meeting-place');
  const submitBtn = container.querySelector('#meeting-submit-btn');
  const statusBadge = container.querySelector('#meeting-status-badge');
  const feedbackEl = container.querySelector('#meeting-feedback');

  const showFeedback = (text, isError = false) => {
    feedbackEl.classList.remove(
      'hidden',
      'bg-[#B82335]/85',
      'text-white',
      'border',
      'border-[#FF9AA2]/40',
      'bg-black/30',
      'text-[#F3D18A]',
      'border-[#F3D18A]/40'
    );
    if (isError) {
      feedbackEl.classList.add('bg-[#B82335]/85', 'text-white', 'border', 'border-[#FF9AA2]/40');
    } else {
      feedbackEl.classList.add('bg-black/30', 'text-[#F3D18A]', 'border', 'border-[#F3D18A]/40');
    }
    feedbackEl.innerHTML = escapeHtml(text);
  };

  formEl.addEventListener('submit', async (e) => {
    e.preventDefault();
    const dateVal = dateInput.value.trim();
    const timeVal = timeInput.value.trim();
    const placeVal = placeInput.value.trim();
    if (!dateVal || !timeVal || !placeVal || isSubmitting) return;

    const noteString = `Дата: ${dateVal} | Время: ${timeVal}`;

    isSubmitting = true;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Сохранение...';

    try {
      let saved;
      if (existingId) {
        saved = await listsService.updateItem(existingId, placeVal, noteString);
      } else {
        saved = await listsService.addItem('meeting', placeVal, noteString);
      }
      existingId = saved.id;
      statusBadge.textContent = 'Сохранено';
      showFeedback('Ответ сохранён! Будем ориентироваться на это время и место.');
    } catch (err) {
      console.error('Ошибка при сохранении встречи:', err);
      showFeedback(
        `Не удалось сохранить встречу: ${err?.message || 'Неизвестная ошибка'}`,
        true
      );
    } finally {
      isSubmitting = false;
      submitBtn.disabled = false;
      submitBtn.textContent = 'Сохранить нашу встречу';
    }
  });

  try {
    const items = await listsService.getItems('meeting');
    if (items.length > 0) {
      const latest = items[0];
      existingId = latest.id;
      const parsed = parseMeetingNote(latest.note);
      dateInput.value = parsed.date;
      timeInput.value = parsed.time;
      placeInput.value = latest.title || '';
      statusBadge.textContent = 'Ответ сохранён';
    } else {
      statusBadge.textContent = 'Ждёт ответа';
    }
  } catch (err) {
    console.error('Ошибка при загрузке встречи:', err);
    statusBadge.textContent = 'Ошибка';
    showFeedback(
      `Не удалось загрузить данные встречи: ${err?.message || 'Неизвестная ошибка'}`,
      true
    );
  }
}
