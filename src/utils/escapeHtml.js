const HTML_ESCAPE_MAP = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

/**
 * Экранирует пользовательский ввод перед вставкой в HTML.
 */
export function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (char) => HTML_ESCAPE_MAP[char]);
}
