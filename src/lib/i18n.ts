export type Locale = "es" | "en" | "fr" | "de" | "pt" | "it" | "ja" | "ko" | "zh" | "ru" | "uk" | "pl" | "hi";

const translations: Record<Locale, Record<string, string>> = {
  es: {
    "app.title": "Android Icon Generator",
    "app.subtitle": "Sube un SVG y obtén todos los tamaños de icono necesarios para tu app Android.",
    "dropzone.title": "Arrastra tu archivo SVG aquí",
    "dropzone.subtitle": "o haz clic para seleccionar",
    "source.label": "Archivo fuente",
    "source.change": "Cambiar",
    "generating": "Generando iconos...",
    "download.all": "Descargar todo (.zip)",
    "download.single": "Descargar",
    "section.standard": "Iconos estándar (ic_launcher)",
    "section.adaptive": "Iconos adaptativos (foreground)",
  },
  en: {
    "app.title": "Android Icon Generator",
    "app.subtitle": "Upload an SVG and get all the icon sizes needed for your Android app.",
    "dropzone.title": "Drag your SVG file here",
    "dropzone.subtitle": "or click to select",
    "source.label": "Source file",
    "source.change": "Change",
    "generating": "Generating icons...",
    "download.all": "Download all (.zip)",
    "download.single": "Download",
    "section.standard": "Standard icons (ic_launcher)",
    "section.adaptive": "Adaptive icons (foreground)",
  },
  fr: {
    "app.title": "Android Icon Generator",
    "app.subtitle": "Téléchargez un SVG et obtenez toutes les tailles d'icônes pour votre app Android.",
    "dropzone.title": "Glissez votre fichier SVG ici",
    "dropzone.subtitle": "ou cliquez pour sélectionner",
    "source.label": "Fichier source",
    "source.change": "Changer",
    "generating": "Génération des icônes...",
    "download.all": "Tout télécharger (.zip)",
    "download.single": "Télécharger",
    "section.standard": "Icônes standard (ic_launcher)",
    "section.adaptive": "Icônes adaptatives (foreground)",
  },
  de: {
    "app.title": "Android Icon Generator",
    "app.subtitle": "Lade eine SVG hoch und erhalte alle Icon-Größen für deine Android-App.",
    "dropzone.title": "SVG-Datei hierher ziehen",
    "dropzone.subtitle": "oder klicken zum Auswählen",
    "source.label": "Quelldatei",
    "source.change": "Ändern",
    "generating": "Icons werden generiert...",
    "download.all": "Alle herunterladen (.zip)",
    "download.single": "Herunterladen",
    "section.standard": "Standard-Icons (ic_launcher)",
    "section.adaptive": "Adaptive Icons (foreground)",
  },
  pt: {
    "app.title": "Android Icon Generator",
    "app.subtitle": "Envie um SVG e obtenha todos os tamanhos de ícone para seu app Android.",
    "dropzone.title": "Arraste seu arquivo SVG aqui",
    "dropzone.subtitle": "ou clique para selecionar",
    "source.label": "Arquivo fonte",
    "source.change": "Alterar",
    "generating": "Gerando ícones...",
    "download.all": "Baixar tudo (.zip)",
    "download.single": "Baixar",
    "section.standard": "Ícones padrão (ic_launcher)",
    "section.adaptive": "Ícones adaptativos (foreground)",
  },
  it: {
    "app.title": "Android Icon Generator",
    "app.subtitle": "Carica un SVG e ottieni tutte le dimensioni di icone per la tua app Android.",
    "dropzone.title": "Trascina il tuo file SVG qui",
    "dropzone.subtitle": "o clicca per selezionare",
    "source.label": "File sorgente",
    "source.change": "Cambia",
    "generating": "Generazione icone...",
    "download.all": "Scarica tutto (.zip)",
    "download.single": "Scarica",
    "section.standard": "Icone standard (ic_launcher)",
    "section.adaptive": "Icone adattive (foreground)",
  },
  ja: {
    "app.title": "Android Icon Generator",
    "app.subtitle": "SVGをアップロードして、Androidアプリに必要なすべてのアイコンサイズを取得します。",
    "dropzone.title": "SVGファイルをここにドラッグ",
    "dropzone.subtitle": "またはクリックして選択",
    "source.label": "ソースファイル",
    "source.change": "変更",
    "generating": "アイコンを生成中...",
    "download.all": "すべてダウンロード (.zip)",
    "download.single": "ダウンロード",
    "section.standard": "標準アイコン (ic_launcher)",
    "section.adaptive": "アダプティブアイコン (foreground)",
  },
  ko: {
    "app.title": "Android Icon Generator",
    "app.subtitle": "SVG를 업로드하고 Android 앱에 필요한 모든 아이콘 크기를 받으세요.",
    "dropzone.title": "SVG 파일을 여기로 드래그하세요",
    "dropzone.subtitle": "또는 클릭하여 선택",
    "source.label": "소스 파일",
    "source.change": "변경",
    "generating": "아이콘 생성 중...",
    "download.all": "모두 다운로드 (.zip)",
    "download.single": "다운로드",
    "section.standard": "표준 아이콘 (ic_launcher)",
    "section.adaptive": "적응형 아이콘 (foreground)",
  },
  zh: {
    "app.title": "Android Icon Generator",
    "app.subtitle": "上传SVG，获取Android应用所需的所有图标尺寸。",
    "dropzone.title": "将SVG文件拖到此处",
    "dropzone.subtitle": "或点击选择",
    "source.label": "源文件",
    "source.change": "更改",
    "generating": "正在生成图标...",
    "download.all": "全部下载 (.zip)",
    "download.single": "下载",
    "section.standard": "标准图标 (ic_launcher)",
    "section.adaptive": "自适应图标 (foreground)",
  },
  ru: {
    "app.title": "Android Icon Generator",
    "app.subtitle": "Загрузите SVG и получите все размеры иконок для вашего Android-приложения.",
    "dropzone.title": "Перетащите SVG-файл сюда",
    "dropzone.subtitle": "или нажмите, чтобы выбрать",
    "source.label": "Исходный файл",
    "source.change": "Изменить",
    "generating": "Генерация иконок...",
    "download.all": "Скачать все (.zip)",
    "download.single": "Скачать",
    "section.standard": "Стандартные иконки (ic_launcher)",
    "section.adaptive": "Адаптивные иконки (foreground)",
  },
  uk: {
    "app.title": "Android Icon Generator",
    "app.subtitle": "Завантажте SVG та отримайте всі розміри іконок для вашого Android-додатка.",
    "dropzone.title": "Перетягніть SVG-файл сюди",
    "dropzone.subtitle": "або натисніть, щоб вибрати",
    "source.label": "Вихідний файл",
    "source.change": "Змінити",
    "generating": "Генерація іконок...",
    "download.all": "Завантажити все (.zip)",
    "download.single": "Завантажити",
    "section.standard": "Стандартні іконки (ic_launcher)",
    "section.adaptive": "Адаптивні іконки (foreground)",
  },
  pl: {
    "app.title": "Android Icon Generator",
    "app.subtitle": "Prześlij SVG i uzyskaj wszystkie rozmiary ikon dla swojej aplikacji na Androida.",
    "dropzone.title": "Przeciągnij plik SVG tutaj",
    "dropzone.subtitle": "lub kliknij, aby wybrać",
    "source.label": "Plik źródłowy",
    "source.change": "Zmień",
    "generating": "Generowanie ikon...",
    "download.all": "Pobierz wszystko (.zip)",
    "download.single": "Pobierz",
    "section.standard": "Standardowe ikony (ic_launcher)",
    "section.adaptive": "Ikony adaptacyjne (foreground)",
  },
  hi: {
    "app.title": "Android Icon Generator",
    "app.subtitle": "एक SVG अपलोड करें और अपने Android ऐप के लिए सभी आवश्यक आइकन आकार प्राप्त करें।",
    "dropzone.title": "अपनी SVG फ़ाइल यहाँ खींचें",
    "dropzone.subtitle": "या चुनने के लिए क्लिक करें",
    "source.label": "स्रोत फ़ाइल",
    "source.change": "बदलें",
    "generating": "आइकन बनाए जा रहे हैं...",
    "download.all": "सभी डाउनलोड करें (.zip)",
    "download.single": "डाउनलोड करें",
    "section.standard": "मानक आइकन (ic_launcher)",
    "section.adaptive": "अनुकूली आइकन (foreground)",
  },
};

export type TranslationKey = string;

const SUPPORTED_LOCALES: Locale[] = ["es", "en", "fr", "de", "pt", "it", "ja", "ko", "zh", "ru", "uk", "pl", "hi"];

function detectLocale(): Locale {
  const lang = navigator.language?.slice(0, 2).toLowerCase();
  return SUPPORTED_LOCALES.includes(lang as Locale) ? (lang as Locale) : "en";
}

let currentLocale: Locale = detectLocale();

export function getLocale(): Locale {
  return currentLocale;
}

export function setLocale(locale: Locale) {
  currentLocale = locale;
}

export function t(key: TranslationKey): string {
  return translations[currentLocale]?.[key] ?? translations.en[key] ?? key;
}

export function getAvailableLocales(): Locale[] {
  return SUPPORTED_LOCALES;
}
