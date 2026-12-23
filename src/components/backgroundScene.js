/**
 * Рендерит фоновые новогодние векторные SVG-иллюстрации:
 * веточку остролиста, ёлку с шарами, оленёнка в шарфе, Деда Мороза с подарками и снежинки.
 */
export function mountBackgroundScene(container) {
  if (!container) return;

  container.innerHTML = `
    <!-- Левый верхний угол: веточка остролиста с яркими ягодами и золотой звездой -->
    <svg class="scene-item anim-float -top-2 -left-2 w-36 h-36 sm:w-60 sm:h-60 opacity-90 sm:opacity-100" viewBox="0 0 220 220" fill="none">
      <path d="M18 24C58 34 86 62 102 104" stroke="#2D6A58" stroke-width="4" stroke-linecap="round"/>
      <path d="M48 36C34 16 48 2 66 14C78 22 70 40 48 36Z" fill="#235B4B" stroke="#12352B" stroke-width="2"/>
      <path d="M76 62C96 46 114 60 102 78C94 90 76 80 76 62Z" fill="#2B6E5B" stroke="#12352B" stroke-width="2"/>
      <path d="M36 66C14 64 10 84 28 94C42 102 52 82 36 66Z" fill="#1F5243" stroke="#12352B" stroke-width="2"/>
      <path d="M88 94C108 86 122 102 108 116C98 126 84 112 88 94Z" fill="#235B4B" stroke="#12352B" stroke-width="2"/>
      <circle cx="68" cy="54" r="8" fill="#D62839" stroke="#8F1827" stroke-width="1.5"/>
      <circle cx="65" cy="51" r="2.2" fill="#FF9AA2"/>
      <circle cx="56" cy="67" r="7" fill="#C1121F" stroke="#8F1827" stroke-width="1.5"/>
      <circle cx="54" cy="65" r="2" fill="#FF9AA2"/>
      <circle cx="75" cy="70" r="6.5" fill="#E63946" stroke="#8F1827" stroke-width="1.5"/>
      <path d="M148 30L152 40L162 44L152 48L148 58L144 48L134 44L144 40L148 30Z" fill="#F3D18A"/>
    </svg>

    <!-- Правый верхний угол: нарядная новогодняя ёлка со звездой и шарами -->
    <svg class="scene-item anim-float-delay top-4 -right-4 w-40 h-48 sm:w-68 sm:h-80 opacity-90 sm:opacity-100" viewBox="0 0 240 280" fill="none">
      <rect x="104" y="218" width="32" height="36" rx="6" fill="#6F452C" stroke="#472B1A" stroke-width="2"/>
      <path d="M120 38L56 118H86L42 172H78L30 224H210L162 172H198L154 118H184L120 38Z" fill="#1F5E4D" stroke="#10362C" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M120 38L84 118H156L120 38Z" fill="#28735F"/>
      <path d="M120 12L126 26L141 28L130 38L133 53L120 45L107 53L110 38L99 28L114 26L120 12Z" fill="#FFD166" stroke="#D99B38" stroke-width="1.5"/>
      <path d="M76 136Q120 154 164 136" stroke="#F3D18A" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M58 188Q120 208 182 188" stroke="#F3D18A" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="102" cy="102" r="7.5" fill="#E63946" stroke="#8F1827" stroke-width="1.5"/>
      <circle cx="138" cy="122" r="8" fill="#FFD166" stroke="#B67E24" stroke-width="1.5"/>
      <circle cx="88" cy="156" r="8" fill="#FFD166" stroke="#B67E24" stroke-width="1.5"/>
      <circle cx="148" cy="168" r="7.5" fill="#E63946" stroke="#8F1827" stroke-width="1.5"/>
      <circle cx="114" cy="196" r="8.5" fill="#E63946" stroke="#8F1827" stroke-width="1.5"/>
      <circle cx="158" cy="204" r="7" fill="#4CC99B" stroke="#1B463A" stroke-width="1.5"/>
    </svg>

    <!-- Векторные снежинки -->
    <svg class="scene-item anim-float top-[34%] left-4 w-10 h-10 sm:w-14 sm:h-14 opacity-45" viewBox="0 0 64 64" fill="none">
      <path d="M32 6V58M6 32H58M13.6 13.6L50.4 50.4M50.4 13.6L13.6 50.4" stroke="#F3D18A" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M26 12L32 18L38 12M26 52L32 46L38 52M12 26L18 32L12 38M52 26L46 32L52 38" stroke="#F3D18A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
    <svg class="scene-item anim-float-delay top-[48%] right-5 w-9 h-9 sm:w-12 sm:h-12 opacity-40" viewBox="0 0 64 64" fill="none">
      <path d="M32 6V58M6 32H58M13.6 13.6L50.4 50.4M50.4 13.6L13.6 50.4" stroke="#FFF9F0" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="32" cy="32" r="4" fill="#F3D18A"/>
    </svg>

    <!-- Левый нижний угол: милый оленёнок в красном шарфе -->
    <svg class="scene-item anim-float-delay -bottom-2 -left-2 w-40 h-40 sm:w-64 sm:h-64 opacity-90 sm:opacity-100" viewBox="0 0 230 230" fill="none">
      <path d="M88 76C80 52 66 40 52 38M74 56C66 56 60 60 58 68M80 64C88 54 92 46 90 36" stroke="#C89666" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M132 76C140 52 154 40 168 38M146 56C154 56 160 60 162 68M140 64C132 54 128 46 130 36" stroke="#C89666" stroke-width="3.5" stroke-linecap="round"/>
      <ellipse cx="68" cy="88" rx="16" ry="9" transform="rotate(-24 68 88)" fill="#B57B4C" stroke="#6E4423" stroke-width="2"/>
      <ellipse cx="152" cy="88" rx="16" ry="9" transform="rotate(24 152 88)" fill="#B57B4C" stroke="#6E4423" stroke-width="2"/>
      <path d="M74 150C92 162 128 162 146 150L154 174C130 184 90 184 66 174L74 150Z" fill="#C82337" stroke="#7D111E" stroke-width="2"/>
      <path d="M132 170L144 206L124 208L116 174" fill="#B81D30" stroke="#7D111E" stroke-width="2" stroke-linejoin="round"/>
      <path d="M123 196L141 194" stroke="#FFD166" stroke-width="3" stroke-linecap="round"/>
      <path d="M74 110C74 84 91 70 110 70C129 70 146 84 146 110C146 136 130 154 110 154C90 154 74 136 74 110Z" fill="#D9A373" stroke="#6E4423" stroke-width="2.2"/>
      <ellipse cx="110" cy="130" rx="22" ry="16" fill="#F5DEC7"/>
      <circle cx="94" cy="110" r="4" fill="#1E2623"/>
      <circle cx="92.8" cy="108.8" r="1.3" fill="#FFFFFF"/>
      <circle cx="126" cy="110" r="4" fill="#1E2623"/>
      <circle cx="124.8" cy="108.8" r="1.3" fill="#FFFFFF"/>
      <ellipse cx="86" cy="122" rx="5.5" ry="3.2" fill="#E66C7A" fill-opacity="0.55"/>
      <ellipse cx="134" cy="122" rx="5.5" ry="3.2" fill="#E66C7A" fill-opacity="0.55"/>
      <ellipse cx="110" cy="124" rx="8" ry="5.8" fill="#D62839" stroke="#8F1827" stroke-width="1.5"/>
      <ellipse cx="107.5" cy="122" rx="2.5" ry="1.4" fill="#FF9AA2"/>
      <path d="M102 135Q110 141 118 135" stroke="#6E4423" stroke-width="2" stroke-linecap="round"/>
    </svg>

    <!-- Правый нижний угол: Дед Мороз в красной шапке и подарки -->
    <svg class="scene-item anim-float -bottom-2 -right-2 w-40 h-40 sm:w-64 sm:h-64 opacity-90 sm:opacity-100" viewBox="0 0 230 230" fill="none">
      <rect x="132" y="136" width="68" height="62" rx="10" fill="#D99B38" stroke="#8C5E14" stroke-width="2"/>
      <rect x="160" y="136" width="12" height="62" fill="#C82337"/>
      <rect x="132" y="160" width="68" height="12" fill="#C82337"/>
      <path d="M52 102C56 58 96 42 132 62C146 70 156 86 158 102H52Z" fill="#C82337" stroke="#7D111E" stroke-width="2"/>
      <circle cx="156" cy="86" r="12" fill="#FFFDF9" stroke="#D8CFC0" stroke-width="2"/>
      <rect x="46" y="94" width="102" height="20" rx="10" fill="#FFFDF9" stroke="#D8CFC0" stroke-width="2"/>
      <path d="M58 114H136V142C136 164 118 178 97 178C76 178 58 164 58 142V114Z" fill="#FAD7BE" stroke="#C49272" stroke-width="2"/>
      <circle cx="82" cy="128" r="3.8" fill="#1E2623"/>
      <circle cx="112" cy="128" r="3.8" fill="#1E2623"/>
      <circle cx="97" cy="138" r="6.5" fill="#E66C7A"/>
      <path d="M50 138C48 174 68 204 97 204C126 204 146 174 144 138C132 148 114 150 97 146C80 150 62 148 50 138Z" fill="#FFFDF9" stroke="#D8CFC0" stroke-width="2"/>
      <path d="M72 146C82 140 92 142 97 148C102 142 112 140 122 146" stroke="#D8CFC0" stroke-width="2" stroke-linecap="round"/>
    </svg>
  `;
}
