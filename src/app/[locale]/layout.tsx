import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { Inter, Outfit } from "next/font/google";
import { routing } from '@/i18n/routing';
import "../globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const SITE_URL = 'https://www.onefoldapp.com';

// Store listings as linked from StoreDownloadButtons.tsx (packages verified
// against the live Google Play and App Store pages).
const STORE_URLS = [
  'https://play.google.com/store/apps/details?id=com.bizbinder.v2',
  'https://apps.apple.com/kr/app/onefold/id6799573646',
];

// ONEfold promotion channels (verified handles: LinkedIn, X, Threads).
const SOCIAL_URLS = [
  'https://www.linkedin.com/in/jaegunkim6976',
  'https://x.com/jgkimapex',
  'https://www.threads.com/@jgkimapex',
];

// Search-facing copy per locale. Titles carry the brand name plus the terms
// people actually type into portals (file organizer, PDF/HWP viewer, offline,
// travel documents); descriptions stay within the app's verified features.
const LOCALE_COPY: Record<string, { title: string; description: string }> = {
  ko: {
    title: "ONEfold (원폴드) — 파일·PDF·링크 한 폴더 정리 | 오프라인 자료 보관 앱",
    description:
      "PDF·HWP·사진·음성·웹링크를 한 폴더에 카드로 정리. 100% 기기 로컬 저장, 비행기·오프라인에서도 바로 여는 무료 자료 정리 앱 (여행·입국심사·업무)",
  },
  en: {
    title: "ONEfold — Files, PDFs & Links in One Folder | Offline Document App",
    description:
      "Organize PDFs, HWP documents, photos, audio and web links as cards in one folder. 100% on-device storage — a free, offline document organizer for travel, immigration checks and work.",
  },
  ja: {
    title: "ONEfold（ワンフォールド）— ファイル・PDF・リンクを1つのフォルダに整理 | オフライン資料管理アプリ",
    description:
      "PDF・HWP・写真・音声・ウェブリンクを1つのフォルダにカードで整理。100%端末内に保存し、機内モードやオフラインでもすぐ開ける無料の資料管理アプリ（旅行・入国審査・仕事）。",
  },
  zh: {
    title: "ONEfold — 文件、PDF 与链接整理到一个文件夹 | 离线资料管理应用",
    description:
      "将 PDF、HWP、照片、音频和网页链接以卡片形式整理在一个文件夹中。100% 本地存储，飞行模式和离线状态也能立即打开——免费资料整理应用（旅行、入境审查、工作）。",
  },
  es: {
    title: "ONEfold — Archiva archivos, PDF y enlaces en una sola carpeta | App sin conexión",
    description:
      "Organiza PDF, documentos HWP, fotos, audio y enlaces web como tarjetas en una sola carpeta. 100 % en tu dispositivo y sin conexión: app gratuita para viajes, control de inmigración y trabajo.",
  },
  fr: {
    title: "ONEfold — Classez fichiers, PDF et liens dans un seul dossier | App hors ligne",
    description:
      "Classez PDF, documents HWP, photos, audio et liens web sous forme de fiches dans un seul dossier. 100 % local, accessible hors ligne et en mode avion : app gratuite pour voyages, douane et travail.",
  },
  de: {
    title: "ONEfold — Dateien, PDFs und Links in einem Ordner | Offline-Dokumenten-App",
    description:
      "PDFs, HWP-Dokumente, Fotos, Audio und Weblinks als Karten in einem Ordner. 100 % lokal gespeichert und offline nutzbar – kostenlose Dokumenten-App für Reisen, Einreisekontrolle und Büro.",
  },
  it: {
    title: "ONEfold — File, PDF e link in un'unica cartella | App offline",
    description:
      "Organizza PDF, documenti HWP, foto, audio e link web come schede in un'unica cartella. 100% sul dispositivo e offline: app gratuita per viaggi, controlli in dogana e lavoro.",
  },
  pt: {
    title: "ONEfold — Arquive arquivos, PDFs e links em uma pasta | App offline",
    description:
      "Organize PDFs, documentos HWP, fotos, áudios e links da web como cartões em uma pasta. 100% no seu aparelho e offline: app gratuito para viagens, imigração e trabalho.",
  },
  ru: {
    title: "ONEfold — файлы, PDF и ссылки в одной папке | Офлайн-приложение",
    description:
      "PDF, документы HWP, фото, аудио и веб-ссылки в виде карточек в одной папке. 100 % локально и без интернета — бесплатное приложение для поездок, паспортного контроля и работы.",
  },
  vi: {
    title: "ONEfold — Lưu tệp, PDF và liên kết trong một thư mục | Ứng dụng ngoại tuyến",
    description:
      "Sắp xếp PDF, tài liệu HWP, ảnh, âm thanh và liên kết web thành thẻ trong một thư mục. Lưu 100% trên máy, dùng được khi bay và ngoại tuyến — ứng dụng miễn phí cho du lịch, nhập cảnh và công việc.",
  },
  th: {
    title: "ONEfold — รวมไฟล์ PDF และลิงก์ไว้ในโฟลเดอร์เดียว | แอปออฟไลน์",
    description:
      "จัดเก็บ PDF เอกสาร HWP รูปภาพ เสียง และลิงก์เว็บเป็นการ์ดในโฟลเดอร์เดียว เก็บในเครื่อง 100% ใช้ได้แบบออฟไลน์และบนเครื่องบิน — แอปฟรีสำหรับเดินทาง ตรวจคนเข้าเมือง และงาน",
  },
  id: {
    title: "ONEfold — Simpan file, PDF, dan tautan dalam satu folder | Aplikasi offline",
    description:
      "Kelola PDF, dokumen HWP, foto, audio, dan tautan web sebagai kartu dalam satu folder. 100% tersimpan di perangkat, tetap bisa dibuka saat offline atau mode pesawat — aplikasi gratis untuk perjalanan, imigrasi, dan kerja.",
  },
  ar: {
    title: "ONEfold — نظّم الملفات وPDF والروابط في مجلد واحد | تطبيق يعمل دون إنترنت",
    description:
      "نظّم ملفات PDF ومستندات HWP والصور والصوت وروابط الويب كبطاقات في مجلد واحد. تخزين محلي 100% ويعمل دون إنترنت — تطبيق مجاني للسفر وتفتيش الجوازات والعمل.",
  },
  hi: {
    title: "ONEfold — फ़ाइलें, PDF और लिंक एक फ़ोल्डर में | ऑफ़लाइन ऐप",
    description:
      "PDF, HWP दस्तावेज़, फ़ोटो, ऑडियो और वेब लिंक को कार्ड के रूप में एक फ़ोल्डर में रखें। 100% फ़ोन में ही सेव, बिना इंटरनेट भी खुलने वाला मुफ़्त ऐप (यात्रा, इमिग्रेशन, काम)।",
  },
  tr: {
    title: "ONEfold — Dosya, PDF ve bağlantıları tek klasörde toplayın | Çevrimdışı uygulama",
    description:
      "PDF, HWP belgeleri, fotoğraflar, sesler ve web bağlantılarını tek klasörde kart olarak düzenleyin. %100 cihazda saklanır, uçak modunda ve çevrimdışı açılır — seyahat, pasaport kontrolü ve iş için ücretsiz uygulama.",
  },
  pl: {
    title: "ONEfold — Pliki, PDF-y i linki w jednym folderze | Aplikacja offline",
    description:
      "Porządkuj pliki PDF, dokumenty HWP, zdjęcia, dźwięki i linki jako karty w jednym folderze. 100% na urządzeniu, działa offline — darmowa aplikacja do podróży, kontroli granicznej i pracy.",
  },
};

const BASE_KEYWORDS = [
  'ONEfold',
  'ONEfold app',
  '원폴드',
  'one folder app',
  'file organizer app',
  'offline document organizer',
  'local storage app',
  'PDF viewer',
  'HWP viewer',
  'web link saver',
  'travel document organizer',
  'immigration documents',
  'privacy-first app',
  'free organizer app',
];

const LOCALE_KEYWORDS: Record<string, string[]> = {
  ko: [
    '자료 정리 앱',
    '오프라인 파일 보관',
    '링크 스크랩',
    '여행 서류 정리',
    '입국심사 서류',
    '해외여행 준비',
    'PDF 뷰어',
    'HWP 뷰어',
    '로컬 저장',
    '사진 보관 앱',
    '무료 정리 앱',
  ],
  en: [
    'offline file organizer',
    'travel documents app',
    'immigration interview documents',
    'document scanner organizer',
    'save web links',
    'notes and documents',
  ],
  ja: ['ファイル整理アプリ', 'オフライン 書類', '旅行 書類 まとめ', '入国審査', 'PDF ビューア', 'ローカル保存'],
  zh: ['文件整理应用', '离线资料', '旅行文件整理', '入境审查', 'PDF 阅读器', '本地存储'],
  es: ['organizador de archivos', 'documentos sin conexión', 'documentos de viaje', 'visado', 'visor PDF'],
  fr: ['organisateur de fichiers', 'documents hors ligne', 'documents de voyage', 'douane', 'lecteur PDF'],
  de: ['Dateien organisieren', 'Dokumente offline', 'Reisedokumente', 'Einreise', 'PDF Betrachter'],
  it: ['organizzare file', 'documenti offline', 'documenti di viaggio', 'dogana', 'lettore PDF'],
  pt: ['organizador de arquivos', 'documentos offline', 'documentos de viagem', 'imigração', 'leitor de PDF'],
  ru: ['организация файлов', 'документы офлайн', 'документы для поездки', 'паспортный контроль', 'просмотр PDF'],
  vi: ['quản lý tệp', 'tài liệu ngoại tuyến', 'hồ sơ du lịch', 'nhập cảnh', 'đọc PDF'],
  th: ['จัดระเบียบไฟล์', 'เอกสารออฟไลน์', 'เอกสารเดินทาง', 'ตรวจคนเข้าเมือง', 'อ่าน PDF'],
  id: ['mengatur file', 'dokumen offline', 'dokumen perjalanan', 'imigrasi', 'pembaca PDF'],
  ar: ['تنظيم الملفات', 'مستندات دون إنترنت', 'مستندات السفر', 'الجوازات', 'قارئ PDF'],
  hi: ['फ़ाइल व्यवस्थित करें', 'ऑफ़लाइन दस्तावेज़', 'यात्रा दस्तावेज़', 'इमिग्रेशन', 'PDF रीडर'],
  tr: ['dosya düzenleme', 'çevrimdışı belgeler', 'seyahat belgeleri', 'pasaport kontrolü', 'PDF görüntüleyici'],
  pl: ['porządkowanie plików', 'dokumenty offline', 'dokumenty podróżne', 'kontrola graniczna', 'czytnik PDF'],
};

const FEATURES: Record<'ko' | 'en', string[]> = {
  ko: [
    'PDF·HWP·워드·엑셀·파워포인트·사진·음성·영상·웹 링크를 한 폴더에 카드로 정리',
    '100% 기기 로컬 저장 — 회원가입·로그인 없음, 서버로 전송하지 않음',
    '오프라인·비행기 모드에서도 바로 열람',
    '최대 30분 화면 유지 (입국심사·세관에서 유용)',
    '30MB 이하 PDF 내장 뷰어',
    '한글(HWP) 문서 지원',
    '폴더 단위 .zip 파일로 공유',
    '공유 시트에서 링크를 바로 원폴드로 저장',
    '17개 언어 지원',
  ],
  en: [
    'Keep PDF, HWP, Word, Excel, PowerPoint, photos, audio, video and web links as cards in one folder',
    '100% on-device local storage — no sign-up, no login, nothing uploaded to a server',
    'Opens offline and in airplane mode',
    'Keep the screen awake for up to 30 minutes (handy at immigration and customs)',
    'Built-in PDF viewer for files up to 30MB',
    'HWP (Hangul) document support',
    'Share a whole folder as a .zip file',
    'Save links straight from the share sheet',
    'Available in 17 languages',
  ],
};

type FaqItem = { question: string; answer: string };

const FAQ: Record<'ko' | 'en', FaqItem[]> = {
  ko: [
    {
      question: '원폴드(ONEfold)는 어떤 앱인가요?',
      answer:
        '원폴드는 PDF·한글(HWP)·워드·엑셀·파워포인트 문서, 사진, 음성, 영상, 웹 링크를 하나의 폴더에 카드 형태로 모아 바로 열어 볼 수 있는 자료 정리 앱입니다. 여행·출장·업무에 필요한 자료를 한곳에 두고 필요할 때 바로 꺼내 쓸 수 있습니다.',
    },
    {
      question: '인터넷 없이, 비행기 모드에서도 사용할 수 있나요?',
      answer:
        '네. 모든 파일이 기기 안에 저장되어 인터넷 없이 모든 기능이 동작합니다. 단, 저장한 인터넷 링크를 열 때는 인터넷 연결이 필요합니다.',
    },
    {
      question: '무료인가요? 사용 제한이 있나요?',
      answer:
        '네, 원폴드는 핵심 기능을 모두 무료로 제공합니다. 무료로 10개의 폴더를 만들고 폴더당 20개의 카드를 저장할 수 있으며, 향후 더 강력한 전문가용 기능이 추가될 수 있습니다.',
    },
    {
      question: '어떤 형식의 파일을 저장할 수 있나요?',
      answer:
        '워드, 한글(HWP), 엑셀, 파워포인트, PDF, 텍스트, 이미지, 오디오, 비디오, 각종 인터넷 링크와 지도 링크를 저장할 수 있습니다. 30MB 이하 PDF는 앱 안에서 바로 볼 수 있습니다.',
    },
    {
      question: '모아 둔 자료가 서버로 전송되나요?',
      answer:
        '아니요. 원폴드는 회원가입과 로그인이 없고, 모든 데이터를 사용자 기기 안에만 저장하며 서버로 업로드하지 않습니다. 기기 로컬 저장이므로 앱을 삭제하면 저장한 데이터도 함께 삭제됩니다.',
    },
  ],
  en: [
    {
      question: 'What kind of app is ONEfold?',
      answer:
        'ONEfold is a document organizer that keeps PDFs, HWP, Word, Excel and PowerPoint documents, photos, audio, video and web links together as cards in one folder, so you can open them instantly. It is built for travel, business trips and everyday work material that you need at hand.',
    },
    {
      question: 'Can I use ONEfold without internet or in airplane mode?',
      answer:
        'Yes. Every file is stored on your device and all features work without internet. An internet connection is needed only when you open a saved web link.',
    },
    {
      question: 'Is ONEfold free? Are there limits?',
      answer:
        'Yes, all core features are free. You can create up to 10 folders and 20 cards per folder for free, and more powerful professional features may be added in the future.',
    },
    {
      question: 'Which file types can I store?',
      answer:
        'Word, HWP, Excel, PowerPoint, PDF, Text, Images, Audio, Video, various Web links, and Map links. PDFs up to 30MB can be viewed inside the app.',
    },
    {
      question: 'Is my data sent to a server?',
      answer:
        'No. ONEfold has no sign-up or login, stores everything locally on your device and never uploads it to a server. Because storage is local, deleting the app also deletes the stored data.',
    },
  ],
};

function languageOf(locale: string): 'ko' | 'en' {
  return locale === 'ko' ? 'ko' : 'en';
}

function getLocaleCopy(locale: string) {
  return LOCALE_COPY[locale] ?? LOCALE_COPY.en;
}

function getKeywords(locale: string) {
  return [...(LOCALE_KEYWORDS[locale] ?? []), ...BASE_KEYWORDS];
}

function buildStructuredData(locale: string, title: string, description: string) {
  const pageUrl = `${SITE_URL}/${locale}`;
  const lang = languageOf(locale);
  const faq = FAQ[lang];

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: 'ONEfold',
        alternateName: '원폴드',
        url: SITE_URL,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/logo.png`,
        },
        sameAs: SOCIAL_URLS,
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: 'ONEfold',
        alternateName: '원폴드',
        inLanguage: locale,
        publisher: { '@id': `${SITE_URL}/#organization` },
      },
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: title,
        description,
        inLanguage: locale,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#softwareapplication` },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/onefold-social.png`,
        },
        hasPart: [
          { '@id': `${pageUrl}#faq` },
        ],
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${SITE_URL}/#softwareapplication`,
        name: 'ONEfold',
        alternateName: '원폴드',
        applicationCategory: 'ProductivityApplication',
        applicationSubCategory: 'Document organizer',
        operatingSystem: 'Android, iOS',
        url: pageUrl,
        description,
        image: `${SITE_URL}/onefold-social.png`,
        screenshot: `${SITE_URL}/onefold-social.png`,
        installUrl: STORE_URLS,
        featureList: FEATURES[lang],
        keywords: getKeywords(locale).join(', '),
        inLanguage: locale,
        isAccessibleForFree: true,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'KRW',
        },
        publisher: { '@id': `${SITE_URL}/#organization` },
        sameAs: SOCIAL_URLS,
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        url: pageUrl,
        name: lang === 'ko' ? '원폴드 자주 묻는 질문 (FAQ)' : 'ONEfold Frequently Asked Questions (FAQ)',
        inLanguage: locale,
        isPartOf: { '@id': `${pageUrl}#webpage` },
        mainEntity: faq.map((item, index) => ({
          '@type': 'Question',
          '@id': `${pageUrl}#faq-${index + 1}`,
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  };
}

const OG_LOCALES: Record<string, string> = {
  ko: 'ko_KR',
  en: 'en_US',
  ja: 'ja_JP',
  zh: 'zh_CN',
  es: 'es_ES',
  fr: 'fr_FR',
  de: 'de_DE',
  it: 'it_IT',
  ru: 'ru_RU',
  pt: 'pt_BR',
  vi: 'vi_VN',
  th: 'th_TH',
  id: 'id_ID',
  ar: 'ar_AR',
  hi: 'hi_IN',
  tr: 'tr_TR',
  pl: 'pl_PL',
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const { title, description } = getLocaleCopy(locale);
  const keywords = getKeywords(locale);
  const languages = Object.fromEntries(
    routing.locales.map((l) => [l, `/${l}`])
  );

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    keywords,
    applicationName: 'ONEfold',
    alternates: {
      canonical: `/${locale}`,
      languages: {
        ...languages,
        'x-default': `/${routing.defaultLocale}`,
      },
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large' as const,
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
    openGraph: {
      title,
      description,
      type: 'website',
      url: `/${locale}`,
      siteName: 'ONEfold',
      locale: OG_LOCALES[locale] ?? 'en_US',
      images: [
        {
          url: '/onefold-social.png',
          width: 1024,
          height: 1024,
          type: 'image/png',
          alt: 'ONEfold — 모든 파일과 링크를 하나의 폴더에 / Keep all files and links in one folder',
        },
      ],
    },
    twitter: {
      card: 'summary',
      title,
      description,
      images: ['/onefold-social.png'],
    },
  };
}

export default async function RootLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const messages = await getMessages();
  const { title, description } = getLocaleCopy(locale);

  const structuredData = JSON.stringify(buildStructuredData(locale, title, description)).replace(
    /</g,
    '\\u003c'
  );

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className={`${inter.variable} ${outfit.variable} antialiased font-inter`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: structuredData }}
        />
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
