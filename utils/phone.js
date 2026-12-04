/**
 * Форматирование и валидация телефонных номеров с авто-маской для РФ и РБ.
 * Разрешённые символы: цифры, "+", "(", ")", "-", " ".
 *
 * Маски:
 * - РБ: +375 (XX) XXX-XX-XX (ввод с +375, 375 или 80X)
 * - РФ: +7 (XXX) XXX-XX-XX (ввод с +7, 7) или 8 (XXX) XXX-XX-XX (ввод с 8X, где X !== 0)
 * - Другие страны: свободный ввод допустимых символов без принудительной маски
 */

const ALLOWED_CHARS_RE = /^[\d\s()+-]+$/;
const VALID_PHONE_RE = /^\+?[\d\s()-]+$/;

function formatBelarus(local) {
  if (!local) return '+375';
  if (local.length <= 2) return `+375 (${local}`;
  if (local.length <= 5) return `+375 (${local.slice(0, 2)}) ${local.slice(2)}`;
  if (local.length <= 7) {
    return `+375 (${local.slice(0, 2)}) ${local.slice(2, 5)}-${local.slice(5)}`;
  }
  return `+375 (${local.slice(0, 2)}) ${local.slice(2, 5)}-${local.slice(5, 7)}-${local.slice(7, 9)}`;
}

function formatRussia(prefix, local) {
  if (!local) return prefix;
  if (local.length <= 3) return `${prefix} (${local}`;
  if (local.length <= 6) return `${prefix} (${local.slice(0, 3)}) ${local.slice(3)}`;
  if (local.length <= 8) {
    return `${prefix} (${local.slice(0, 3)}) ${local.slice(3, 6)}-${local.slice(6)}`;
  }
  return `${prefix} (${local.slice(0, 3)}) ${local.slice(3, 6)}-${local.slice(6, 8)}-${local.slice(8, 10)}`;
}

/**
 * Применяет маску РФ/РБ к введённому значению.
 * Возвращает { value, masked, digitDelta } для точного позиционирования курсора.
 */
export function formatPhoneValue(raw) {
  if (!raw) return { value: '', masked: false, digitDelta: 0 };
  const str = String(raw);
  if (!ALLOWED_CHARS_RE.test(str)) {
    return { value: str, masked: false, digitDelta: 0 };
  }

  const trimmed = str.trim();
  const hasPlus = trimmed.startsWith('+');
  const digits = str.replace(/\D/g, '');

  if (!digits) {
    return { value: str, masked: false, digitDelta: 0 };
  }

  // РБ: +375... или 375...
  if (digits.startsWith('375')) {
    const local = digits.slice(3, 12);
    return { value: formatBelarus(local), masked: true, digitDelta: 0 };
  }

  // РБ внутренний формат: 80X... -> +375 (X...
  if (!hasPlus && /^80\d/.test(digits)) {
    const local = digits.slice(2, 11);
    return { value: formatBelarus(local), masked: true, digitDelta: 1 };
  }

  // РФ: +7... или 7...
  if (digits.startsWith('7')) {
    const local = digits.slice(1, 11);
    return { value: formatRussia('+7', local), masked: true, digitDelta: 0 };
  }

  // РФ внутренний формат: 8 (XXX) XXX-XX-XX
  if (!hasPlus && /^8[1-9]/.test(digits)) {
    const local = digits.slice(1, 11);
    return { value: formatRussia('8', local), masked: true, digitDelta: 0 };
  }

  return { value: str, masked: false, digitDelta: 0 };
}

function getCursorPositionAfterDigits(formatted, targetDigits) {
  if (targetDigits <= 0) return 0;
  let seen = 0;
  for (let i = 0; i < formatted.length; i += 1) {
    if (/\d/.test(formatted[i])) {
      seen += 1;
      if (seen === targetDigits) {
        return i + 1;
      }
    }
  }
  return formatted.length;
}

/**
 * Обработчик события input для поля телефона: применяет маску и сохраняет позицию курсора.
 */
export function handlePhoneInput(event, setValue) {
  const input = event?.target;
  if (!input) return;

  const raw = input.value;
  const cursor = input.selectionStart ?? raw.length;
  const { value: formatted, masked, digitDelta } = formatPhoneValue(raw);

  setValue(formatted);

  if (masked && input.value !== formatted) {
    const digitsBeforeCursor = raw.slice(0, cursor).replace(/\D/g, '').length;
    const adjustedDigits =
      digitsBeforeCursor >= 2 ? digitsBeforeCursor + digitDelta : digitsBeforeCursor;
    const nextCursor = getCursorPositionAfterDigits(formatted, adjustedDigits);

    input.value = formatted;
    if (typeof document !== 'undefined' && document.activeElement === input) {
      input.setSelectionRange(nextCursor, nextCursor);
    }
  }
}

/**
 * Валидатор телефона для Vuelidate.
 * Пустое значение считается валидным (обязательность проверяется отдельным правилом required).
 */
export function isValidPhone(value) {
  if (!value) return true;
  const trimmed = String(value).trim();
  if (!trimmed) return true;
  if (!VALID_PHONE_RE.test(trimmed)) return false;

  const digits = trimmed.replace(/\D/g, '');
  const hasPlus = trimmed.startsWith('+');

  if (digits.startsWith('375')) {
    return digits.length === 12;
  }
  if (!hasPlus && digits.startsWith('80')) {
    return digits.length === 11;
  }
  if (digits.startsWith('7') || (!hasPlus && /^8[1-9]/.test(digits))) {
    return digits.length === 11;
  }

  return digits.length >= 7 && digits.length <= 15;
}
