import type { Locale } from '../i18n';

type Sheet = {
  title: string;
  columns: [string, string, string];
  rows: [string, string, string][];
  lesson: string;
};

export const worksheets: Record<string, Record<Locale, Sheet>> = {
  'voice-ai-agent-greeting-delay': {
    en: {
      title: 'LiveKit greeting checklist for outbound calls',
      columns: ['Test call', 'Playback vs answer', 'First word'],
      rows: [['Agent first, fast pickup', '+180 ms', '+360 ms'], ['Agent first, slow pickup', '−2,400 ms', 'Missing'], ['SIP first, slow pickup', '+220 ms', '+400 ms']],
      lesson: 'Set answer to zero. A negative playback time flags an early start. Add the fourth combination, SIP first with fast pickup, then rerun both join orders with a duplicate answer, a hangup and a timeout.'
    },
    ru: {
      title: 'Проверка приветствия LiveKit при исходящих звонках',
      columns: ['Тестовый звонок', 'Старт звука от ответа', 'Первое слово'],
      rows: [['Агент первым, быстрый ответ', '+180 мс', '+360 мс'], ['Агент первым, поздний ответ', '−2400 мс', 'Пропуск'], ['SIP первым, поздний ответ', '+220 мс', '+400 мс']],
      lesson: 'Примите момент ответа за ноль. Минус означает, что воспроизведение началось раньше. Добавьте четвёртый вариант, когда SIP подключился первым и человек сразу взял трубку. При обоих порядках подключения проверьте повтор события ответа, сброс и таймаут.'
    }
  },
  'debug-voice-ai-latency': {
    en: {
      title: 'Voice latency by stage',
      columns: ['Event', 'Elapsed', 'Since previous'],
      rows: [['Last syllable', '0 ms', '—'], ['Turn accepted', '800 ms', '800 ms'], ['Lookup result', '1,200 ms', '400 ms'], ['Text sent for speech', '1,400 ms', '200 ms'], ['First frame sent', '1,650 ms', '250 ms'], ['Handset plays audio', '1,900 ms', '250 ms']],
      lesson: 'The longest interval here is the first 800 ms. Check how much went to transcription. If the pause rule dominates, retest with a mid-sentence hesitation.'
    },
    ru: {
      title: 'Задержка ответа по этапам',
      columns: ['Событие', 'От начала', 'За этап'],
      rows: [['Последний слог', '0 мс', '—'], ['Конец реплики определён', '800 мс', '800 мс'], ['Результат поиска', '1200 мс', '400 мс'], ['Текст передан на синтез', '1400 мс', '200 мс'], ['Первый кадр отправлен', '1650 мс', '250 мс'], ['Звук в трубке', '1900 мс', '250 мс']],
      lesson: 'Дольше всего занял первый этап, 800 мс. Проверьте, сколько времени ушло на распознавание речи. Если агент долго ждал конца реплики, повторите тест с паузой в середине фразы.'
    }
  },
  'how-to-evaluate-ai-coding-agents-in-production': {
    en: {
      title: 'Release decision for a code review agent',
      columns: ['Reviewer', 'Defects found', 'Critical defects found'],
      rows: [['Current', '7 / 10', '4 / 4'], ['Proposed', '9 / 10', '3 / 4']],
      lesson: 'Require all four critical defects to be caught before release. The proposed reviewer misses one. Keep the current version and turn the missed defect into a regression test with a second, unseen patch.'
    },
    ru: {
      title: 'Как принять решение о релизе агента для ревью',
      columns: ['Версия', 'Найдено ошибок', 'Из них критических'],
      rows: [['Текущая', '7 / 10', '4 / 4'], ['Новая', '9 / 10', '3 / 4']],
      lesson: 'Условие релиза — найти все четыре критические ошибки. Новая версия пропустила одну. Оставьте текущую и проверьте пропущенную ошибку ещё на одном изменении кода, которого агент не видел.'
    }
  },
  'benchmarking-review-models-on-our-own-prs': {
    en: {
      title: 'Why a code review benchmark can mislead',
      columns: ['One expected finding', 'First place it is missing', 'What to replay'],
      rows: [['Run 1', 'Model response', 'Input and model route'], ['Run 2', 'Parsed output', 'Parser on saved text'], ['Run 3', 'PR comment', 'Filtering and delivery']],
      lesson: 'Start with one known defect. Preserve the same response when testing the parser. A fresh model call can make a parsing failure disappear and change your ranking for the wrong reason.'
    },
    ru: {
      title: 'Почему бенчмарк ревью кода может ввести в заблуждение',
      columns: ['Одна ошибка', 'Где её уже нет', 'Что проверить'],
      rows: [['Прогон 1', 'Ответ модели', 'Вход и выбор модели'], ['Прогон 2', 'Результат парсинга', 'Парсер на том же тексте'], ['Прогон 3', 'Комментарий в PR', 'Фильтры и отправку']],
      lesson: 'Возьмите одну известную ошибку. Проверяйте парсер на том же ответе. При новом запросе модель может поменять формат, и ошибка парсинга исчезнет, а рейтинг изменится по посторонней причине.'
    }
  },
  'what-one-pr-costs-us': {
    en: {
      title: 'Cost per merged pull request',
      columns: ['40 tickets each', 'Spend incl. abandoned', 'Cost per merge'],
      rows: [['A · 32 merges', '$48 + $16', '$2'], ['B · 24 merges', '$48 + $24', '$3']],
      lesson: 'The merged tickets cost $48 in both groups. Including abandoned runs and dividing by merges raises the unit cost by 50% in B. If nothing merged, record the spend and leave unit cost blank.'
    },
    ru: {
      title: 'Стоимость одного смерженного PR',
      columns: ['По 40 задач', 'Расход с учётом отказов', 'За мерж'],
      rows: [['A · 32 мержа', '$48 + $16', '$2'], ['B · 24 мержа', '$48 + $24', '$3']],
      lesson: 'В обеих группах задачи с мержем обошлись в $48. С учётом брошенных попыток стоимость одного мержа в группе B выше на 50%. Если мержей нет, запишите расходы и оставьте стоимость за мерж пустой.'
    }
  }
};
