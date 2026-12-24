import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Globe, Search, FileText, ShieldCheck, ExternalLink, CheckCircle2, Mail, Factory } from "lucide-react";
import { getTranslations } from "next-intl/server";

// DEC-066 (Vnjpindex): Aka-pla merged into VNJPINDEX.
// vnjpindex.com serves only /ja/ and /vi/ (no /en/ route), so the English page links to /ja.
const VNJP = "https://vnjpindex.com";

type Hub = {
  href: string;
  title: { ja: string; en: string; vi: string };
  sub: { ja: string; en: string; vi: string };
};

const BUYER_HUBS: Hub[] = [
  {
    href: `${VNJP}/ja/suppliers`,
    title: { ja: "業種別ベトナムサプライヤー検索", en: "Vietnam Suppliers by Industry", vi: "Nhà cung ứng Việt Nam theo ngành" },
    sub: { ja: "CNC・成形・EMS・食品・縫製・家具など業種ハブ", en: "CNC, molding, EMS, food, apparel, furniture hubs", vi: "CNC, ép nhựa, EMS, thực phẩm, may mặc, đồ gỗ" },
  },
  {
    href: `${VNJP}/ja/suppliers/cnc-machining`,
    title: { ja: "CNC切削・板金・表面処理", en: "CNC Machining Suppliers", vi: "Xưởng gia công CNC" },
    sub: { ja: "工業団地・認証・小ロット条件で絞り込み", en: "Filter by industrial park, certification, small lots", vi: "Lọc theo KCN, chứng chỉ, đơn nhỏ" },
  },
  {
    href: `${VNJP}/ja/suppliers/injection-molding`,
    title: { ja: "射出成形・金型・ゴム成形", en: "Injection Molding & Molds", vi: "Ép phun nhựa & Khuôn mẫu" },
    sub: { ja: "樹脂部品・金型製作のベトナム工場", en: "Plastic parts and mold makers in Vietnam", vi: "Linh kiện nhựa & chế tạo khuôn" },
  },
  {
    href: `${VNJP}/ja/suppliers/pcb-ems`,
    title: { ja: "基板実装（EMS）・ハーネス", en: "PCB Assembly (EMS)", vi: "Lắp ráp bo mạch (EMS)" },
    sub: { ja: "電子部品実装・組立の委託先探し", en: "Electronics assembly partners", vi: "Đối tác lắp ráp điện tử" },
  },
  {
    href: `${VNJP}/ja/suppliers/food-seafood-oem`,
    title: { ja: "食品・水産加工・冷凍OEM", en: "Food & Seafood OEM", vi: "Thực phẩm & Thủy sản OEM" },
    sub: { ja: "HACCP・ISO22000対応の加工企業", en: "HACCP / ISO 22000 processors", vi: "Doanh nghiệp đạt HACCP / ISO 22000" },
  },
  {
    href: `${VNJP}/ja/guides/vietnam-local-supplier-checklist`,
    title: { ja: "ベトナム現地サプライヤー選定チェックリスト", en: "Vietnam Supplier Selection Checklist", vi: "Checklist chọn nhà cung ứng Việt Nam" },
    sub: { ja: "初回取引前に確認すべき項目を整理", en: "What to verify before the first order", vi: "Các mục cần kiểm tra trước đơn đầu tiên" },
  },
  {
    href: `${VNJP}/ja/guides/online-factory-audit-checklist-vietnam`,
    title: { ja: "オンライン工場監査チェックリスト", en: "Online Factory Audit Checklist", vi: "Checklist đánh giá nhà máy trực tuyến" },
    sub: { ja: "渡航せずに工場を確認する実務手順", en: "Verify factories without travelling", vi: "Kiểm tra nhà máy không cần sang Việt Nam" },
  },
  {
    href: `${VNJP}/ja/support`,
    title: { ja: "安心取引サポート（円建て決済・通訳）", en: "Managed Trade Support (JPY billing)", vi: "Bảo trợ giao dịch (thanh toán JPY)" },
    sub: { ja: "TQC株式会社による任意の取引伴走サービス", en: "Optional trade assistance by TQC Co., Ltd.", vi: "Dịch vụ đồng hành tùy chọn của TQC" },
  },
  {
    href: `${VNJP}/ja/legal/company`,
    title: { ja: "運営会社情報（TQC株式会社）", en: "Operator Information (TQC Co., Ltd.)", vi: "Thông tin đơn vị vận hành (TQC)" },
    sub: { ja: "法人番号・所在地・透明性ポリシー", en: "Corporate number, address, transparency policy", vi: "Mã pháp nhân, địa chỉ, chính sách minh bạch" },
  },
];

const VN_HUBS: Hub[] = [
  {
    href: `${VNJP}/vi/dang-ky`,
    title: { ja: "", en: "", vi: "Đăng ký & nhận quản lý hồ sơ (MST)" },
    sub: { ja: "", en: "", vi: "Miễn phí, xác minh bằng Mã số thuế" },
  },
  {
    href: `${VNJP}/vi/gioi-thieu`,
    title: { ja: "", en: "", vi: "Giới thiệu dịch vụ & Bảng giá" },
    sub: { ja: "", en: "", vi: "Gói Miễn phí, Verified và Featured [PR]" },
  },
  {
    href: `${VNJP}/vi/nganh`,
    title: { ja: "", en: "", vi: "Các ngành cung ứng cho Nhật Bản" },
    sub: { ja: "", en: "", vi: "Hub ngành CNC, ép nhựa, EMS, thực phẩm..." },
  },
  {
    href: `${VNJP}/vi/cam-nang`,
    title: { ja: "", en: "", vi: "Cẩm nang Xuất khẩu & Chuỗi cung ứng Nhật" },
    sub: { ja: "", en: "", vi: "Chứng chỉ, quy trình và yêu cầu của buyer Nhật" },
  },
  {
    href: `${VNJP}/ja/suppliers`,
    title: { ja: "", en: "", vi: "Phiên bản tiếng Nhật cho buyer Nhật" },
    sub: { ja: "", en: "", vi: "Cách hồ sơ của bạn hiển thị với doanh nghiệp Nhật" },
  },
  {
    href: `${VNJP}/ja/legal/company`,
    title: { ja: "", en: "", vi: "Thông tin đơn vị vận hành (TQC株式会社)" },
    sub: { ja: "", en: "", vi: "Mã pháp nhân, địa chỉ, chính sách minh bạch" },
  },
];

export default async function VnjpindexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const resolvedParams = await params;
  const locale = (resolvedParams?.locale || "ja") as "ja" | "en" | "vi";
  const t = await getTranslations({ locale, namespace: "VnjpindexPage" });
  const tNav = await getTranslations({ locale, namespace: "Navbar" });

  const isVi = locale === "vi";
  const siteHome = isVi ? `${VNJP}/vi` : `${VNJP}/ja`;
  const boxHref = isVi ? `${VNJP}/vi/dang-ky` : `${VNJP}/ja/suppliers`;
  const hubs = isVi ? VN_HUBS : BUYER_HUBS;
  const pick = (v: { ja: string; en: string; vi: string }) => v[locale] || v.ja;

  const getHref = (path: string) => {
    if (locale === "ja") return path;
    return `/${locale}${path === "/" ? "" : path}`;
  };

  const pageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `https://tqc-jp.com/${locale}/vnjpindex#webpage`,
    url: `https://tqc-jp.com/${locale}/vnjpindex`,
    name: "VNJPINDEX",
    inLanguage: locale,
    isPartOf: { "@id": "https://tqc-jp.com/#website" },
    publisher: { "@id": "https://tqc-jp.com/#organization" },
    about: { "@id": "https://vnjpindex.com/#website" },
    mentions: [{ "@type": "Brand", name: "Aka-pla" }],
  };

  return (
    <div className="min-h-screen bg-white text-slate-800">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd) }} />

      {/* --- HERO BANNER --- */}
      <section className="bg-gradient-to-b from-blue-50/70 via-slate-50 to-white text-slate-900 pt-14 pb-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-12 gap-10 items-center">
            <div className="md:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-blue-100 text-blue-800 text-xs font-mono font-bold tracking-wider uppercase border border-blue-200">
                <Globe size={13} className="text-blue-700" />
                <span>{t("badge")}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                {t("title1")}
                <br />
                <span className="text-blue-700">{t("title2")}</span>
              </h1>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">{t("desc")}</p>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={siteHome}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-xs transition-colors"
                >
                  <span>{t("btn")}</span>
                  <ExternalLink size={15} />
                </a>
                <Link
                  href={getHref("/contact")}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 font-semibold text-sm transition-colors shadow-xs"
                >
                  <Mail size={15} className="text-blue-600" />
                  <span>{t("contactBtn")}</span>
                </Link>
              </div>
            </div>

            <div className="md:col-span-6">
              <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
                <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden bg-slate-50">
                  <Image
                    src="/vnjpindex.png"
                    alt="VNJPINDEX 日越B2B企業データベース"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-contain"
                    priority
                  />
                </div>
                <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5 font-medium text-blue-700">
                    <CheckCircle2 size={14} /> {t("mockCaption")}
                  </span>
                  <span className="font-mono text-slate-400">vnjpindex.com</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- OVERVIEW ARTICLE --- */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 -mt-8 relative z-20">
        <div className="bg-white p-7 sm:p-10 rounded-xl shadow-xs border border-slate-200">
          <div className="flex items-center gap-2.5 mb-5 pb-2 border-b border-slate-100">
            <span className="w-1.5 h-5 bg-blue-700 rounded-sm"></span>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">{t("h2_1")}</h2>
          </div>

          <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-4">
            {t("p1")}{" "}
            <a href={siteHome} target="_blank" rel="noopener" className="text-blue-700 font-bold hover:underline mx-1">
              {t("p1_link")}
            </a>
            {t("p1_after")}
          </p>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-8">{t("p2")}</p>

          {/* 3 Core Features */}
          <div className="mb-10">
            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Factory size={18} className="text-blue-700" />
              <span>{t("h3")}</span>
            </h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-slate-50 p-5 rounded-lg border border-slate-200">
                <Search size={22} className="text-blue-700 mb-3" />
                <h4 className="font-bold text-slate-900 text-sm mb-1.5">{t("v1Title")}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{t("v1Desc")}</p>
              </div>
              <div className="bg-slate-50 p-5 rounded-lg border border-slate-200">
                <FileText size={22} className="text-blue-700 mb-3" />
                <h4 className="font-bold text-slate-900 text-sm mb-1.5">{t("v2Title")}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{t("v2Desc")}</p>
              </div>
              <div className="bg-slate-50 p-5 rounded-lg border border-slate-200">
                <ShieldCheck size={22} className="text-blue-700 mb-3" />
                <h4 className="font-bold text-slate-900 text-sm mb-1.5">{t("v3Title")}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{t("v3Desc")}</p>
              </div>
            </div>
          </div>

          {/* Dofollow directory to VNJPINDEX core pages */}
          <div className="mb-10 bg-slate-50 border border-slate-200 rounded-lg p-5">
            <h3 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
              <Globe size={16} className="text-blue-700" />
              <span>{t("hubsTitle")}</span>
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
              {hubs.map((hub) => (
                <a
                  key={hub.href}
                  href={hub.href}
                  target="_blank"
                  rel="noopener"
                  className="group p-3 rounded-md bg-white border border-slate-200 hover:border-blue-400 transition-colors flex flex-col justify-between gap-1"
                >
                  <div className="flex items-center justify-between gap-1.5 font-bold text-slate-900 group-hover:text-blue-700">
                    <span>{pick(hub.title)}</span>
                    <ExternalLink size={12} className="text-slate-400 group-hover:text-blue-600 shrink-0" />
                  </div>
                  <p className="text-[11px] text-slate-500 leading-snug">{pick(hub.sub)}</p>
                </a>
              ))}
            </div>
          </div>

          {/* For Vietnamese companies */}
          <div className="pt-6 border-t border-slate-200 mb-8">
            <h2 className="text-xl font-bold text-slate-900 mb-4">{t("h2_vn")}</h2>
            <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
              {t("pVn")}{" "}
              <a
                href={`${VNJP}/vi/dang-ky`}
                target="_blank"
                rel="noopener"
                className="text-blue-700 font-bold hover:underline mx-1"
              >
                {t("pVn_link")}
              </a>
              {t("pVn_after")}
            </p>
          </div>

          {/* Why TQC operates VNJPINDEX */}
          <div className="pt-6 border-t border-slate-200">
            <h2 className="text-xl font-bold text-slate-900 mb-4">{t("h2_2")}</h2>
            <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-6">
              {t("p3")}{" "}
              <a href={siteHome} target="_blank" rel="noopener" className="text-blue-700 font-bold hover:underline mx-1">
                {t("p3_link")}
              </a>
              {t("p3_after")}
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                <h4 className="font-bold text-xs mb-2 text-blue-700">{t("policyTitle")}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{t("policyDesc")}</p>
              </div>
              <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                <h4 className="font-bold text-xs mb-2 text-blue-700">{t("mergeTitle")}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{t("mergeDesc")}</p>
              </div>
            </div>

            <div className="bg-blue-50/70 border-l-4 border-blue-700 p-5 rounded-r-lg">
              <h4 className="font-bold text-slate-900 text-sm mb-1.5">{t("boxTitle")}</h4>
              <p className="text-xs text-slate-700 mb-4 leading-relaxed">{t("boxDesc")}</p>
              <a
                href={boxHref}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-1.5 bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs py-2.5 px-5 rounded-md transition-colors"
              >
                <span>{t("boxBtn")}</span>
                <ExternalLink size={13} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* --- BOTTOM CTA --- */}
      <section className="py-16 px-4 sm:px-6 bg-gradient-to-r from-blue-50 via-slate-50 to-blue-50 border-t border-slate-200 text-slate-900 text-center mt-16">
        <div className="max-w-3xl mx-auto space-y-5">
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">{t("ctaTitle")}</h3>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">{t("ctaDesc")}</p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <a
              href={siteHome}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-md bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-xs transition-colors"
            >
              <span>{t("ctaBtn")}</span>
              <ExternalLink size={15} />
            </a>
            <Link
              href={getHref("/contact")}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 font-semibold text-sm transition-colors shadow-xs"
            >
              <Mail size={15} className="text-blue-600" />
              <span>{tNav("contact")}</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
