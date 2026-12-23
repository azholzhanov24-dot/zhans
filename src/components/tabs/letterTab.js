import { escapeHtml } from '../../utils/escapeHtml.js';

// ЗДЕСЬ ВСТАВИТЬ ТЕКСТ ПИСЬМА
const LETTER_PARAGRAPHS = [
  'Жансел, с Новым годом.',
  'Я знаю, что сейчас у тебя непростое время: дома хватает своих переживаний, впереди ещё подготовка к ЕНТ, и совсем скоро ты улетаешь в Тараз на целых три недели. Я не хочу сейчас грузить тебя громкими словами или чего-то требовать. Мне просто важно, чтобы ты знала: я рядом.',
  'Если вдруг станет тяжело, захочется выговориться, помолчать на звонке или просто отвлечься от всего - я всегда выслушаю и поддержу. Ты сильная, и я верю, что ты со всем справишься, и в новом году всё постепенно встанет на свои места.',
  'Надеюсь, все эти трудности останутся в прошлом году, а 2027-й будет для тебя заметно легче и спокойнее. Хорошей дороги в Тараз, береги себя, отдыхай, когда получится, и помни, что на меня всегда можно положиться.',
];

// ЗДЕСЬ МОЖНО ЗАМЕНИТЬ НАЗВАНИЯ ИЛИ РАСШИРЕНИЯ ФОТОГРАФИЙ ИЗ ПАПКИ public/
const PHOTOS = [
  '/photo-1.jpg',
  '/photo-2.jpg',
  '/photo-3.jpg',
  '/photo-4.jpg',
  '/photo-5.jpg',
];

/**
 * Вкладка «Письмо»: поздравление и рамка-полароид с листаемой галереей и лайтбоксом.
 */
export function renderLetterTab(container) {
  let currentIndex = 0;
  let isLightboxOpen = false;
  let ignoreNextClick = false;
  const failedImages = new Set();

  // Убираем старый лайтбокс, если вкладка перерисовывается
  const existingLightbox = document.getElementById('photo-lightbox');
  if (existingLightbox) {
    existingLightbox.remove();
  }

  const paragraphsHtml = LETTER_PARAGRAPHS.map(
    (text) => `<p>${escapeHtml(text)}</p>`
  ).join('');

  const slidesHtml = PHOTOS.map(
    (src, idx) => `
      <div class="w-full h-full shrink-0 relative flex items-center justify-center">
        <img
          src="${escapeHtml(src)}"
          alt="Наше совместное фото ${idx + 1}"
          draggable="false"
          data-index="${idx}"
          class="carousel-img w-full h-full object-cover object-top block select-none cursor-pointer"
        />
        <div
          class="carousel-fallback hidden absolute inset-0 flex flex-col items-center justify-center text-[#1B463A] gap-2 px-4"
        >
          <svg class="w-10 h-10 opacity-70" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
            <rect x="3" y="5" width="18" height="14" rx="3" />
            <circle cx="8.5" cy="10" r="1.5" />
            <path d="M21 15l-4.5-4.5a1.5 1.5 0 0 0-2.1 0L7 18" />
          </svg>
          <span class="text-xs font-extrabold">Фото ${idx + 1} пока не добавлено</span>
        </div>
      </div>
    `
  ).join('');

  const dotsHtml = PHOTOS.map(
    (_, idx) => `
      <button
        type="button"
        data-slide="${idx}"
        aria-label="Перейти к фото ${idx + 1}"
        class="carousel-dot h-2 rounded-full transition-all duration-300 cursor-pointer ${
          idx === 0 ? 'w-5 bg-[#1B463A]' : 'w-2 bg-[#1B463A]/25 hover:bg-[#1B463A]/50'
        }"
      ></button>
    `
  ).join('');

  container.innerHTML = `
    <section class="tab-panel animate-pop">
      <div class="festive-card rounded-[28px] p-5 sm:p-8 relative overflow-hidden">
        <div class="inline-block bg-[#F6ECDC] text-[#B82335] text-xs font-extrabold px-3.5 py-1 rounded-full mb-3 border border-[#D99B38]/40">
          С Новым годом
        </div>
        <h2 class="font-serif-title text-[29px] sm:text-[32px] leading-tight font-bold text-[#1B463A] mb-1.5">
          С Новым 2027 годом!
        </h2>
        <p class="text-sm text-[#55625D] mb-5">
          Небольшое письмо для тебя на начало нашего нового года
        </p>

        <div class="bg-[#FFFFFF] border-2 border-dashed border-[#D99B38]/65 rounded-2xl p-4 sm:p-5 text-[15px] leading-relaxed text-[#1E2623] space-y-3 mb-7 shadow-inner">
          ${paragraphsHtml}
        </div>

        <div class="polaroid-frame max-w-[330px] mx-auto text-center">
          <div class="relative mb-3">
            <div
              id="polaroid-viewport"
              class="w-full aspect-[4/3] rounded-xl bg-gradient-to-br from-[#DCE8E2] via-[#F6ECDC] to-[#F7DDE0] overflow-hidden relative border border-[#D99B38]/30 touch-pan-y"
            >
              <div
                id="polaroid-track"
                class="flex w-full h-full transition-transform duration-300 ease-out"
                style="transform: translateX(0%);"
              >
                ${slidesHtml}
              </div>
            </div>

            <button
              id="carousel-prev"
              type="button"
              aria-label="Предыдущее фото"
              class="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#FFF9F0]/90 hover:bg-white text-[#1B463A] border border-[#D99B38]/50 shadow-md flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
            >
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>

            <button
              id="carousel-next"
              type="button"
              aria-label="Следующее фото"
              class="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#FFF9F0]/90 hover:bg-white text-[#1B463A] border border-[#D99B38]/50 shadow-md flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
            >
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>

          <div class="flex items-center justify-center gap-1.5 mb-2.5" id="carousel-dots">
            ${dotsHtml}
          </div>

          <div class="font-serif-title text-xl font-bold text-[#1B463A]">
            Наш 2027 год начинается
          </div>
        </div>
      </div>
    </section>
  `;

  // Лайтбокс рендерим поверх всей страницы в document.body
  const lightbox = document.createElement('div');
  lightbox.id = 'photo-lightbox';
  lightbox.className =
    'hidden fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 animate-fade';
  lightbox.setAttribute('role', 'dialog');
  lightbox.setAttribute('aria-modal', 'true');
  lightbox.setAttribute('aria-label', 'Просмотр фото');

  lightbox.innerHTML = `
    <button
      id="lightbox-close"
      type="button"
      aria-label="Закрыть"
      class="fixed top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#FFF9F0]/95 hover:bg-white text-[#1B463A] border border-[#D99B38]/60 shadow-lg flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
    >
      <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </svg>
    </button>

    <button
      id="lightbox-prev"
      type="button"
      aria-label="Предыдущее фото"
      class="fixed left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#FFF9F0]/90 hover:bg-white text-[#1B463A] border border-[#D99B38]/60 shadow-lg flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
    >
      <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="15 18 9 12 15 6" />
      </svg>
    </button>

    <div
      id="lightbox-stage"
      class="relative flex flex-col items-center justify-center max-w-[90vw] max-h-[88vh] touch-pan-y"
    >
      <img
        id="lightbox-img"
        src=""
        alt=""
        draggable="false"
        class="max-w-[90vw] max-h-[82vh] w-auto h-auto object-contain rounded-2xl shadow-2xl border border-[#D99B38]/40 select-none bg-[#0F2922]"
      />
      <div
        id="lightbox-fallback"
        class="hidden w-[280px] sm:w-[360px] aspect-[4/3] rounded-2xl bg-[#FFF9F0] border-2 border-[#D99B38]/60 flex flex-col items-center justify-center text-[#1B463A] gap-2 px-4 shadow-2xl"
      >
        <svg class="w-12 h-12 opacity-70" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
          <rect x="3" y="5" width="18" height="14" rx="3" />
          <circle cx="8.5" cy="10" r="1.5" />
          <path d="M21 15l-4.5-4.5a1.5 1.5 0 0 0-2.1 0L7 18" />
        </svg>
        <span id="lightbox-fallback-text" class="text-sm font-extrabold text-center"></span>
      </div>
      <div
        id="lightbox-counter"
        class="mt-3 text-xs font-extrabold tracking-widest text-[#FFF9F0]/90 bg-black/45 px-3.5 py-1 rounded-full border border-white/15"
      >
        1 / ${PHOTOS.length}
      </div>
    </div>

    <button
      id="lightbox-next"
      type="button"
      aria-label="Следующее фото"
      class="fixed right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#FFF9F0]/90 hover:bg-white text-[#1B463A] border border-[#D99B38]/60 shadow-lg flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
    >
      <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="9 18 15 12 9 6" />
      </svg>
    </button>
  `;

  document.body.appendChild(lightbox);

  const track = container.querySelector('#polaroid-track');
  const viewport = container.querySelector('#polaroid-viewport');
  const prevBtn = container.querySelector('#carousel-prev');
  const nextBtn = container.querySelector('#carousel-next');
  const dots = container.querySelectorAll('.carousel-dot');
  const images = container.querySelectorAll('.carousel-img');

  const lightboxImg = lightbox.querySelector('#lightbox-img');
  const lightboxFallback = lightbox.querySelector('#lightbox-fallback');
  const lightboxFallbackText = lightbox.querySelector('#lightbox-fallback-text');
  const lightboxCounter = lightbox.querySelector('#lightbox-counter');
  const lightboxCloseBtn = lightbox.querySelector('#lightbox-close');
  const lightboxPrevBtn = lightbox.querySelector('#lightbox-prev');
  const lightboxNextBtn = lightbox.querySelector('#lightbox-next');
  const lightboxStage = lightbox.querySelector('#lightbox-stage');

  const syncLightboxView = () => {
    const src = PHOTOS[currentIndex];
    lightboxCounter.textContent = `${currentIndex + 1} / ${PHOTOS.length}`;

    if (failedImages.has(currentIndex)) {
      lightboxImg.classList.add('hidden');
      lightboxFallback.classList.remove('hidden');
      lightboxFallbackText.textContent = `Фото ${currentIndex + 1} пока не добавлено`;
    } else {
      lightboxFallback.classList.add('hidden');
      lightboxImg.classList.remove('hidden');
      lightboxImg.src = src;
      lightboxImg.alt = `Наше совместное фото ${currentIndex + 1}`;
    }
  };

  lightboxImg.addEventListener('error', () => {
    failedImages.add(currentIndex);
    syncLightboxView();
  });

  const goToSlide = (index) => {
    const total = PHOTOS.length;
    currentIndex = ((index % total) + total) % total;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    dots.forEach((dot, idx) => {
      if (idx === currentIndex) {
        dot.classList.remove('w-2', 'bg-[#1B463A]/25', 'hover:bg-[#1B463A]/50');
        dot.classList.add('w-5', 'bg-[#1B463A]');
      } else {
        dot.classList.remove('w-5', 'bg-[#1B463A]');
        dot.classList.add('w-2', 'bg-[#1B463A]/25', 'hover:bg-[#1B463A]/50');
      }
    });

    if (isLightboxOpen) {
      syncLightboxView();
    }
  };

  const openLightbox = (index) => {
    goToSlide(index);
    isLightboxOpen = true;
    syncLightboxView();
    lightbox.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    if (!isLightboxOpen) return;
    isLightboxOpen = false;
    lightbox.classList.add('hidden');
    document.body.style.overflow = '';
  };

  images.forEach((img) => {
    const idx = Number(img.dataset.index);
    const fallback = img.nextElementSibling;

    img.addEventListener('error', () => {
      failedImages.add(idx);
      img.classList.add('hidden');
      if (fallback) fallback.classList.remove('hidden');
    });

    img.addEventListener('click', () => {
      if (ignoreNextClick) {
        ignoreNextClick = false;
        return;
      }
      openLightbox(idx);
    });
  });

  prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1));
  nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1));

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const targetIndex = Number(dot.dataset.slide);
      if (!Number.isNaN(targetIndex)) {
        goToSlide(targetIndex);
      }
    });
  });

  lightboxCloseBtn.addEventListener('click', closeLightbox);
  lightboxPrevBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    goToSlide(currentIndex - 1);
  });
  lightboxNextBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    goToSlide(currentIndex + 1);
  });

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target === lightboxStage) {
      closeLightbox();
    }
  });

  const handleKeyDown = (e) => {
    if (!document.body.contains(container)) {
      document.removeEventListener('keydown', handleKeyDown);
      closeLightbox();
      lightbox.remove();
      return;
    }
    if (!isLightboxOpen) return;

    if (e.key === 'Escape') {
      closeLightbox();
    } else if (e.key === 'ArrowLeft') {
      goToSlide(currentIndex - 1);
    } else if (e.key === 'ArrowRight') {
      goToSlide(currentIndex + 1);
    }
  };
  document.addEventListener('keydown', handleKeyDown);

  const attachSwipe = (el, onSwipeLeft, onSwipeRight) => {
    let startX = 0;
    let startY = 0;

    el.addEventListener(
      'touchstart',
      (e) => {
        if (e.touches.length !== 1) return;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
      },
      { passive: true }
    );

    el.addEventListener(
      'touchend',
      (e) => {
        if (e.changedTouches.length !== 1) return;
        const dx = e.changedTouches[0].clientX - startX;
        const dy = e.changedTouches[0].clientY - startY;

        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
          ignoreNextClick = true;
          setTimeout(() => {
            ignoreNextClick = false;
          }, 250);

          if (dx < 0) {
            onSwipeLeft();
          } else {
            onSwipeRight();
          }
        }
      },
      { passive: true }
    );
  };

  attachSwipe(
    viewport,
    () => goToSlide(currentIndex + 1),
    () => goToSlide(currentIndex - 1)
  );

  attachSwipe(
    lightboxStage,
    () => goToSlide(currentIndex + 1),
    () => goToSlide(currentIndex - 1)
  );
}
