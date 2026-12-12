// H3 dashboard i18n — 中 / 英 / 俄
// 词条用 {name} 占位，t('key', {name: 'x'}) 填充。
(function (global) {
    'use strict';

    const DICT = {
        zh: {
            'app.title': 'H3 控制台',
            'app.settings': '设置',
            'common.close': '关闭',
            'common.apply': '应用',
            'common.load': '载入',
            'common.cancel': '取消',
            'common.delete': '删除',
            'common.browse': '浏览',
            'common.clear': '清除',
            'common.rescan': '重新扫描',
            'common.rescan_title': '重新扫描服务',
            'common.auto': '自动',
            'common.service_status': '服务状态',
            'common.mock': '模拟',
            'common.language': '语言',

            'mode.t2va': '文本生视频',
            'mode.fl2va': '首尾帧生视频',
            'mode.ref2va': '参考生视频',
            'mode.refine': '视频增强',
            'mode.t2va.title': '文本 → 视频+音频',
            'mode.fl2va.title': '首帧+尾帧 → 视频',
            'mode.ref2va.title': '参考素材 → 视频',
            'mode.refine.title': '视频增强',

            'service.ok': '已连接',
            'service.error': '错误',
            'service.disconnected': '连接断开',

            'prompt.description': '场景描述',
            'prompt.soundscape': '音效',
            'prompt.music': '配乐',
            'prompt.english_hint': '须用英文',
            'prompt.description.ph': 'A rain-soaked cat typing on a vintage typewriter, close-up, warm window light',
            'prompt.soundscape.ph': 'keyboard clacks, distant thunder, rain on the glass',
            'prompt.music.ph': 'slow jazz, brushed drums, upright bass',

            'template.none': '— 模板 —',
            'template.select': '— 选择模板 —',

            'run.generate': '开始生成',
            'queue.title': '队列',
            'queue.clear_done': '清除已完成',
            'queue.empty': '队列为空',
            'gallery.title': '画廊',
            'gallery.empty': '画廊为空',

            'params.gpu': '显卡',
            'params.presets': '预设',
            'params.presets.ph': '— 选择预设 —',
            'params.canvas': '画布',
            'params.width': '宽度',
            'params.height': '高度',
            'params.frames_seed': '帧数与种子',
            'params.frames': '帧数',
            'params.steps': '步数',
            'params.seed': '种子',
            'params.rough': '粗略模式',
            'params.rough.title': '跳过注意力中 K/V 的重算：更快，但动作和声音可能偏离',
            'params.rough.help': '关于该模式的说明',
            'params.budget': '预算',
            'params.vram': '显存 VRAM (MB)',
            'params.ram': '内存 RAM (MB)',
            'params.vram_label': '（显存 {total} MB，当前空闲 {free} MB）',
            'params.ram_label': '（上限 65536 MB）',
            'params.lora': 'LoRA',
            'params.lora_file.ph': '文件或预设',
            'params.lora_preset.ph': '— 预设 —',
            'params.refine': '增强 Refine',
            'params.strength': '强度',
            'params.filename': '文件名',
            'params.out_name.ph': '不含扩展名',

            'frames.preset': '{frames} 帧 · {seconds} 秒',

            'gpu.temp_title': 'GPU 温度',
            'gpu.mem': '可用 {free} / {total} MB',
            'gpu.busy': '占用进程：',

            'slot.first': '首帧',
            'slot.last': '尾帧',
            'slot.ref_image': '参考图',
            'slot.ref_video': '参考视频',
            'slot.ref_audio': '参考音频',
            'slot.refine_video': '待增强视频',
            'upload.none': '未选择文件',
            'upload.failed': '上传失败',
            'upload.unknown_error': '未知错误',

            'job.mode': '模式：',
            'job.stage': '阶段：',
            'job.elapsed': '已用：',
            'job.eta': '剩余：',
            'job.advice': '建议：',
            'job.stage.queued': '排队中',
            'job.stage.loading': '加载中',
            'job.stage.conditioning': '文本编码',
            'job.stage.dit': '去噪采样',
            'job.stage.vae': 'VAE 解码',
            'job.stage.finishing': '收尾',
            'job.stage.done': '完成',
            'job.stage.cancelled': '已取消',
            'job.stage.failed': '失败',

            'val.canvas_w': '画布宽度须在 144–1920 之间、且是 32 的倍数',
            'val.canvas_h': '画布高度须在 144–1088 之间、且是 32 的倍数',
            'val.range': '{label}须为 {min}–{max} 之间的整数',

            'modal.rough.title': '粗略模式工作原理',
            'modal.rough.what': '跳过注意力中 K/V 的重算，直接沿用上一轮的结果。',
            'modal.rough.levels': '生成器支持四档——0 精确、1 仅文本近似、2 全部近似、3 全部冻结。本面板只开放 0 和 1。',
            'modal.rough.gain': '更快。官方基准里 0 档 25.5 分钟，1 档 23.5 分钟，2 档 22.5 分钟。',
            'modal.rough.cost': '动作和声音可能与提示词偏离，档位越高越明显。',
            'modal.rough.advice': '草稿时开启，最终渲染时关闭。',
            'modal.rough.label_do': '做什么：',
            'modal.rough.label_levels': '档位：',
            'modal.rough.label_gain': '好处：',
            'modal.rough.label_cost': '代价：',
            'modal.rough.label_advice': '建议：'
        },

        en: {
            'app.title': 'H3 Console',
            'app.settings': 'Settings',
            'common.close': 'Close',
            'common.apply': 'Apply',
            'common.load': 'Load',
            'common.cancel': 'Cancel',
            'common.delete': 'Delete',
            'common.browse': 'Browse',
            'common.clear': 'Clear',
            'common.rescan': 'Rescan',
            'common.rescan_title': 'Rescan service',
            'common.auto': 'Auto',
            'common.service_status': 'Service status',
            'common.mock': 'Mock',
            'common.language': 'Language',

            'mode.t2va': 'Text to video',
            'mode.fl2va': 'First/last frame',
            'mode.ref2va': 'Reference to video',
            'mode.refine': 'Video refine',
            'mode.t2va.title': 'Text → video + audio',
            'mode.fl2va.title': 'First + last frame → video',
            'mode.ref2va.title': 'Reference media → video',
            'mode.refine.title': 'Video enhancement',

            'service.ok': 'Connected',
            'service.error': 'Error',
            'service.disconnected': 'Disconnected',

            'prompt.description': 'Scene description',
            'prompt.soundscape': 'Soundscape',
            'prompt.music': 'Music',
            'prompt.english_hint': 'English only',
            'prompt.description.ph': 'A rain-soaked cat typing on a vintage typewriter, close-up, warm window light',
            'prompt.soundscape.ph': 'keyboard clacks, distant thunder, rain on the glass',
            'prompt.music.ph': 'slow jazz, brushed drums, upright bass',

            'template.none': '— Template —',
            'template.select': '— Select template —',

            'run.generate': 'Generate',
            'queue.title': 'Queue',
            'queue.clear_done': 'Clear finished',
            'queue.empty': 'Queue is empty',
            'gallery.title': 'Gallery',
            'gallery.empty': 'Gallery is empty',

            'params.gpu': 'GPU',
            'params.presets': 'Presets',
            'params.presets.ph': '— Select preset —',
            'params.canvas': 'Canvas',
            'params.width': 'Width',
            'params.height': 'Height',
            'params.frames_seed': 'Frames and seed',
            'params.frames': 'Frames',
            'params.steps': 'Steps',
            'params.seed': 'Seed',
            'params.rough': 'Rough mode',
            'params.rough.title': 'Skip attention K/V recomputation: faster, but motion and audio may drift',
            'params.rough.help': 'About this mode',
            'params.budget': 'Budget',
            'params.vram': 'VRAM (MB)',
            'params.ram': 'RAM (MB)',
            'params.vram_label': '({total} MB total, {free} MB free)',
            'params.ram_label': '(max 65536 MB)',
            'params.lora': 'LoRA',
            'params.lora_file.ph': 'File or preset',
            'params.lora_preset.ph': '— Preset —',
            'params.refine': 'Refine',
            'params.strength': 'Strength',
            'params.filename': 'File name',
            'params.out_name.ph': 'without extension',

            'frames.preset': '{frames} fr · {seconds} s',

            'gpu.temp_title': 'GPU temperature',
            'gpu.mem': '{free} / {total} MB free',
            'gpu.busy': 'Busy processes:',

            'slot.first': 'First frame',
            'slot.last': 'Last frame',
            'slot.ref_image': 'Reference image',
            'slot.ref_video': 'Reference video',
            'slot.ref_audio': 'Reference audio',
            'slot.refine_video': 'Video to refine',
            'upload.none': 'No file selected',
            'upload.failed': 'Upload failed',
            'upload.unknown_error': 'unknown error',

            'job.mode': 'Mode:',
            'job.stage': 'Stage:',
            'job.elapsed': 'Elapsed:',
            'job.eta': 'ETA:',
            'job.advice': 'Advice:',
            'job.stage.queued': 'Queued',
            'job.stage.loading': 'Loading',
            'job.stage.conditioning': 'Text encoding',
            'job.stage.dit': 'Sampling',
            'job.stage.vae': 'VAE decode',
            'job.stage.finishing': 'Finishing',
            'job.stage.done': 'Done',
            'job.stage.cancelled': 'Cancelled',
            'job.stage.failed': 'Failed',

            'val.canvas_w': 'Canvas width must be 144–1920 and a multiple of 32',
            'val.canvas_h': 'Canvas height must be 144–1088 and a multiple of 32',
            'val.range': '{label} must be an integer between {min} and {max}',

            'modal.rough.title': 'How rough mode works',
            'modal.rough.what': 'Skips re-computing attention K/V and reuses the previous step.',
            'modal.rough.levels': 'The generator has four levels — 0 exact, 1 text-only approximation, 2 full approximation, 3 full freeze. This panel exposes 0 and 1.',
            'modal.rough.gain': 'Faster. Upstream benchmarks: 25.5 min at level 0, 23.5 min at level 1, 22.5 min at level 2.',
            'modal.rough.cost': 'Motion and audio may drift from the prompt; the higher the level, the more visible.',
            'modal.rough.advice': 'Enable for drafts, disable for final renders.',
            'modal.rough.label_do': 'What it does: ',
            'modal.rough.label_levels': 'Levels: ',
            'modal.rough.label_gain': 'Gain: ',
            'modal.rough.label_cost': 'Cost: ',
            'modal.rough.label_advice': 'Advice: '
        },

        ru: {
            'app.title': 'H3 Консоль',
            'app.settings': 'Настройки',
            'common.close': 'Закрыть',
            'common.apply': 'Применить',
            'common.load': 'Загрузить',
            'common.cancel': 'Отмена',
            'common.delete': 'Удалить',
            'common.browse': 'Обзор',
            'common.clear': 'Очистить',
            'common.rescan': 'Пересканировать',
            'common.rescan_title': 'Пересканировать сервис',
            'common.auto': 'Авто',
            'common.service_status': 'Состояние сервиса',
            'common.mock': 'Демо',
            'common.language': 'Язык',

            'mode.t2va': 'Текст в видео',
            'mode.fl2va': 'Первый и последний кадр',
            'mode.ref2va': 'Референс в видео',
            'mode.refine': 'Улучшение видео',
            'mode.t2va.title': 'Текст → видео + аудио',
            'mode.fl2va.title': 'Первый + последний кадр → видео',
            'mode.ref2va.title': 'Референсные материалы → видео',
            'mode.refine.title': 'Улучшение видео',

            'service.ok': 'Подключено',
            'service.error': 'Ошибка',
            'service.disconnected': 'Соединение потеряно',

            'prompt.description': 'Описание сцены',
            'prompt.soundscape': 'Звуковая сцена',
            'prompt.music': 'Музыка',
            'prompt.english_hint': 'только English',
            'prompt.description.ph': 'A rain-soaked cat typing on a vintage typewriter, close-up, warm window light',
            'prompt.soundscape.ph': 'keyboard clacks, distant thunder, rain on the glass',
            'prompt.music.ph': 'slow jazz, brushed drums, upright bass',

            'template.none': '— Шаблон —',
            'template.select': '— Выбрать шаблон —',

            'run.generate': 'Запустить генерацию',
            'queue.title': 'Очередь',
            'queue.clear_done': 'Очистить завершённые',
            'queue.empty': 'Очередь пуста',
            'gallery.title': 'Галерея',
            'gallery.empty': 'Галерея пуста',

            'params.gpu': 'Видеокарта',
            'params.presets': 'Пресеты',
            'params.presets.ph': '— Выбрать пресет —',
            'params.canvas': 'Холст',
            'params.width': 'Ширина',
            'params.height': 'Высота',
            'params.frames_seed': 'Кадры и seed',
            'params.frames': 'Кадры',
            'params.steps': 'Шаги',
            'params.seed': 'Seed',
            'params.rough': 'Грубый режим',
            'params.rough.title': 'Пропуск пересчёта K/V в attention: быстрее, но движение и звук могут отклониться',
            'params.rough.help': 'Об этом режиме',
            'params.budget': 'Бюджет',
            'params.vram': 'Видеопамять VRAM (МБ)',
            'params.ram': 'Память RAM (МБ)',
            'params.vram_label': '(всего {total} МБ, свободно {free} МБ)',
            'params.ram_label': '(максимум 65536 МБ)',
            'params.lora': 'LoRA',
            'params.lora_file.ph': 'Файл или пресет',
            'params.lora_preset.ph': '— Пресет —',
            'params.refine': 'Улучшение',
            'params.strength': 'Сила',
            'params.filename': 'Имя файла',
            'params.out_name.ph': 'без расширения',

            'frames.preset': '{frames} кадр. · {seconds} с',

            'gpu.temp_title': 'Температура GPU',
            'gpu.mem': 'свободно {free} / {total} МБ',
            'gpu.busy': 'Занятые процессы:',

            'slot.first': 'Первый кадр',
            'slot.last': 'Последний кадр',
            'slot.ref_image': 'Референс-изображение',
            'slot.ref_video': 'Референс-видео',
            'slot.ref_audio': 'Референс-аудио',
            'slot.refine_video': 'Видео для улучшения',
            'upload.none': 'Файл не выбран',
            'upload.failed': 'Ошибка загрузки',
            'upload.unknown_error': 'неизвестная ошибка',

            'job.mode': 'Режим:',
            'job.stage': 'Этап:',
            'job.elapsed': 'Прошло:',
            'job.eta': 'Осталось:',
            'job.advice': 'Совет:',
            'job.stage.queued': 'В очереди',
            'job.stage.loading': 'Загрузка',
            'job.stage.conditioning': 'Кодирование текста',
            'job.stage.dit': 'Сэмплирование',
            'job.stage.vae': 'Декодирование VAE',
            'job.stage.finishing': 'Завершение',
            'job.stage.done': 'Готово',
            'job.stage.cancelled': 'Отменено',
            'job.stage.failed': 'Ошибка',

            'val.canvas_w': 'Ширина холста: 144–1920 и кратна 32',
            'val.canvas_h': 'Высота холста: 144–1088 и кратна 32',
            'val.range': '{label}: целое число от {min} до {max}',

            'modal.rough.title': 'Как работает грубый режим',
            'modal.rough.what': 'Пропускает пересчёт K/V в attention и переиспользует результат предыдущего шага.',
            'modal.rough.levels': 'В генераторе четыре уровня — 0 точный, 1 приближение только текста, 2 полное приближение, 3 полная заморозка. В панели доступны 0 и 1.',
            'modal.rough.gain': 'Быстрее. В бенчмарках автора: 25.5 мин на уровне 0, 23.5 мин на уровне 1, 22.5 мин на уровне 2.',
            'modal.rough.cost': 'Движение и звук могут отклониться от промпта; чем выше уровень, тем заметнее.',
            'modal.rough.advice': 'Включайте для черновиков, выключайте для финального рендера.',
            'modal.rough.label_do': 'Что делает: ',
            'modal.rough.label_levels': 'Уровни: ',
            'modal.rough.label_gain': 'Выгода: ',
            'modal.rough.label_cost': 'Цена: ',
            'modal.rough.label_advice': 'Совет: '
        }
    };

    const LANGS = ['zh', 'en', 'ru'];
    const STORAGE_KEY = 'h3.lang';
    let current = 'zh';

    // 数据集里每个条目带有 label_zh / label_en / label_ru
    function pickLabel(obj) {
        if (!obj) return '';
        return obj['label_' + current] || obj.label_en || obj.label_zh || obj.label_ru || obj.id || '';
    }

    function t(key, vars) {
        const table = DICT[current] || DICT.zh;
        let text = table[key];
        if (text === undefined) text = (DICT.zh[key] !== undefined ? DICT.zh[key] : key);
        if (vars) {
            text = text.replace(/\{(\w+)\}/g, (m, name) =>
                Object.prototype.hasOwnProperty.call(vars, name) ? String(vars[name]) : m);
        }
        return text;
    }

    function applyStatic(root) {
        const scope = root || document;
        scope.querySelectorAll('[data-i18n]').forEach(el => {
            el.textContent = t(el.getAttribute('data-i18n'));
        });
        scope.querySelectorAll('[data-i18n-title]').forEach(el => {
            el.title = t(el.getAttribute('data-i18n-title'));
        });
        scope.querySelectorAll('[data-i18n-aria]').forEach(el => {
            el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
        });
        scope.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            el.placeholder = t(el.getAttribute('data-i18n-placeholder'));
        });
        document.documentElement.lang = current === 'zh' ? 'zh-CN' : current;
        document.title = t('app.title');
        // 语言开关的高亮
        document.querySelectorAll('[data-lang]').forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-lang') === current);
        });
    }

    function getLang() { return current; }

    function setLang(lang, options) {
        if (LANGS.indexOf(lang) < 0) lang = 'zh';
        const opts = options || {};
        const changed = lang !== current;
        current = lang;
        try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* 隐私模式忽略 */ }
        applyStatic();
        if (opts.notifyServer !== false) {
            try {
                fetch('/api/cmd', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ cmd: 'settings.set', arg: { key: 'lang', value: lang } })
                }).catch(() => {});
            } catch (e) { /* 忽略 */ }
        }
        if (changed && typeof global.__onLangChange === 'function') global.__onLangChange(lang);
        return changed;
    }

    function init() {
        let saved = null;
        try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) { /* ignore */ }
        if (LANGS.indexOf(saved) < 0) {
            const nav = (navigator.language || 'zh').toLowerCase();
            saved = nav.startsWith('ru') ? 'ru' : (nav.startsWith('zh') ? 'zh' : 'en');
        }
        current = saved;
        applyStatic();
        document.querySelectorAll('[data-lang]').forEach(btn => {
            btn.addEventListener('click', () => setLang(btn.getAttribute('data-lang')));
        });
    }

    global.I18N = { t, setLang, getLang, applyStatic, pickLabel, init, LANGS, DICT };
})(window);
