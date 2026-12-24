import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';

// DEC-066 (Vnjpindex): VNJPINDEX service page — replaces legacy /b2b-supply (Aka-pla), which 301-redirects here.
export async function generateMetadata({params}: {params: Promise<{locale: string}>}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({locale, namespace: 'SEO'});
  return {
    title: t('vnjpindexTitle'),
    description: t('vnjpindexDesc'),
    openGraph: {
      title: t('vnjpindexTitle'),
      description: t('vnjpindexDesc'),
      url: `https://tqc-jp.com/${locale}/vnjpindex`,
      siteName: locale === 'vi' ? 'Công ty TQC株式会社' : locale === 'en' ? 'TQC Co., Ltd.' : 'TQC株式会社',
      locale: locale,
      type: 'website',
    },
    alternates: {
      canonical: `https://tqc-jp.com/${locale}/vnjpindex`,
      languages: {
        'ja': 'https://tqc-jp.com/ja/vnjpindex',
        'en': 'https://tqc-jp.com/en/vnjpindex',
        'vi': 'https://tqc-jp.com/vi/vnjpindex',
      },
    },
  };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
