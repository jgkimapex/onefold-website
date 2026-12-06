import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { Inter, Outfit } from "next/font/google";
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

function getLocaleCopy(locale: string) {
  const title = locale === 'ko'
    ? "ONEfold - 모든 파일과 링크를 하나의 폴더에 보관하세요."
    : "ONEfold - Keep all files and links in one folder.";
  const description = locale === 'ko'
    ? "모든 파일과 링크를 하나의 폴더에 보관하세요. (문서, 사진, 오디오, 비디오, 인터넷 링크 등)"
    : "Keep all files and links in one folder. (Documents, photos, audio, video, internet links, etc.)";

  return { title, description };
}

function buildStructuredData(locale: string, description: string) {
  const pageUrl = `${SITE_URL}/${locale}`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: 'ONEfold',
        url: pageUrl,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/logo.png`,
        },
        sameAs: SOCIAL_URLS,
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: pageUrl,
        name: 'ONEfold',
        inLanguage: locale,
        publisher: { '@id': `${SITE_URL}/#organization` },
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${SITE_URL}/#softwareapplication`,
        name: 'ONEfold',
        alternateName: '원폴드',
        applicationCategory: 'ProductivityApplication',
        operatingSystem: 'Android, iOS',
        url: pageUrl,
        description,
        image: `${SITE_URL}/onefold-social.png`,
        installUrl: STORE_URLS,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'KRW',
        },
        publisher: { '@id': `${SITE_URL}/#organization` },
        sameAs: SOCIAL_URLS,
      },
    ],
  };
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const { title, description } = getLocaleCopy(locale);

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: {
      canonical: `/${locale}`,
    },
    openGraph: {
      title,
      description,
      type: 'website',
      url: `/${locale}`,
      siteName: 'ONEfold',
      images: [
        {
          url: '/onefold-social.png',
          width: 1024,
          height: 1024,
          type: 'image/png',
          alt: 'ONEfold',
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
  const { description } = getLocaleCopy(locale);

  const structuredData = JSON.stringify(buildStructuredData(locale, description)).replace(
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
