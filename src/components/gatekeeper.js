const SESSION_AUTH_KEY = 'ny2027_unlocked';
const VALID_ANSWERS = ['набережка', 'набережная', 'на набережке', 'на набережной'];

/**
 * Проверяет, был ли уже пройден экран входа в текущей сессии.
 */
export function isGateUnlocked() {
  try {
    return sessionStorage.getItem(SESSION_AUTH_KEY) === 'true';
  } catch {
    return false;
  }
}

/**
 * Рендерит экран входа (Gatekeeper) и вызывает onUnlock при правильном ответе.
 */
export function renderGatekeeper(container, onUnlock) {
  container.innerHTML = `
    <section id="gatekeeper" class="relative z-10 min-h-screen flex items-center justify-center p-4 pt-10">
      <div class="festive-card w-full max-w-[420px] rounded-[28px] p-6 sm:p-9 text-center animate-pop relative overflow-hidden">
        <div class="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#1B463A] via-[#D99B38] to-[#B82335]"></div>

        <div class="inline-flex items-center bg-[#B82335] text-white text-xs font-extrabold px-4 py-1.5 rounded-full mb-5 tracking-wide shadow-sm">
          Специальный доступ · 2027
        </div>

        <h1 class="font-serif-title text-[30px] sm:text-[33px] leading-tight font-bold text-[#1B463A] mb-2">
          Маленький секрет перед тем, как открыть
        </h1>
        <p class="text-sm text-[#55625D] mb-5">
          Ответь на один вопрос, чтобы зайти внутрь:
        </p>

        <div class="bg-[#F6ECDC] border-2 border-[#D99B38]/45 rounded-2xl px-4 py-4 mb-5 text-[#1B463A] font-extrabold text-[16px]">
          Где прошла наша первая гулянка?
        </div>

        <form id="gate-form" class="flex flex-col gap-3">
          <input
            id="secret-input"
            type="text"
            placeholder="Напиши ответ..."
            autocomplete="off"
            class="w-full px-4 py-3.5 rounded-2xl border-2 border-[#1B463A]/20 bg-white text-[#1E2623] text-[15px] font-semibold outline-none focus:border-[#1B463A] focus:ring-4 focus:ring-[#1B463A]/10 transition-all"
          />
          <button
            type="submit"
            class="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-b from-[#C82337] to-[#9B1828] text-white font-extrabold text-[15px] shadow-lg shadow-[#9B1828]/35 hover:brightness-105 active:scale-[0.99] transition-all cursor-pointer"
          >
            Открыть
          </button>
        </form>

        <p id="error-hint" class="mt-3 text-xs font-bold text-[#B82335] min-h-[18px]"></p>
      </div>
    </section>
  `;

  const gateForm = container.querySelector('#gate-form');
  const secretInput = container.querySelector('#secret-input');
  const errorHint = container.querySelector('#error-hint');

  gateForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const normalized = secretInput.value.trim().toLowerCase().replace(/\s+/g, ' ');

    if (VALID_ANSWERS.includes(normalized)) {
      errorHint.textContent = '';
      try {
        sessionStorage.setItem(SESSION_AUTH_KEY, 'true');
      } catch {
        // Игнорируем ограничения storage в приватном режиме
      }
      onUnlock();
    } else {
      errorHint.textContent = 'Почти! Вспомни место у воды, где мы гуляли в первый раз';
      secretInput.focus();
    }
  });
}
