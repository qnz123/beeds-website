import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import type { Locale } from '@/i18n/config'
import { WdMotion, WdFaq } from '@/components/WebDesignClient'
import { WdIcon, WdLoop, WdTick, type WdIconName } from '@/components/WebDesignIcons'
import { Inter } from 'next/font/google'

// A clean, professional sans for this page only (his ask, 2026-10-26: friendly, then "a little less
// friendly, more professional"); the rest of the site keeps the house serif. Japanese falls through
// to Hiragino Sans, then the system sans.
export const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--wd-sans', display: 'swap' })

// The web design service page (2026-10-26): the one page written for what people type into Google
// ("website design Tokyo", "東京 ホームページ制作"). Same editorial wireframe as /about: a lede, then
// tone-separated card sections (no hairlines, redesigned for readability 2026-10-26: line icons in the homepage
// services style, price cards with a set-apart Plus, one-shot fade-and-rise entrances), then the Free Look call to action. The pitch is fast, carefully made
// design with an experience element and nothing wasted; extra languages are an add-on, never the
// lead. The two pages are written for two markets, not translated: the U.S. page opens on the
// fast-or-beautiful trade-off and prices in USD; the Japanese page opens on the website as the
// company's front door (第一印象, 信頼) and prices in yen. Japanese section headings are Japanese on
// purpose (unlike /ja/about), because they carry the search words. Video sits on this page as "the
// same team shoots what fills the site", so one studio sells both.

type Card = { title: string; body: string }
// `price` is the whole phrase (read out in full, kept for the structured data's wording); the pieces after it
// set the hierarchy: a small lead-in, the big amount, a small unit, and the tax note.
type Plan = { name: string; price: string; lead?: string; amount: string; unit?: string; tax?: string; body: string; includes: string[] }

type Copy = {
  h1: string
  lede: string
  buildHeading: string
  build: Card[]
  videoHeading: string
  videoLede: string
  video: Card[]
  handover: { heading: string; body: string; items: string[] }
  plansHeading: string
  plans: Plan[]
  addOnsHeading: string
  addOns: { name: string; price: string }[]
  careHeading: string
  careLede: string
  care: Plan[]
  plansNote: string
  stepsHeading: string
  steps: Card[]
  whyHeading: string
  why: Card[]
  faqHeading: string
  faq: { q: string; a: string }[]
  ctaHeading: string
  ctaBody: string
  cta: string
  labels: { popular: string; oneOff: string; monthly: string; seePlans: string }
}

// Starting prices, excluding tax: yen on the Japanese page, dollars on the U.S. page. Shared by the
// page and the structured data.
const PLAN_PRICES: Record<Locale, { currency: string; amounts: readonly number[] }> = {
  en: { currency: 'USD', amounts: [7500, 25000, 100000] },
  ja: { currency: 'JPY', amounts: [900000, 3000000, 15000000] },
}

export const webDesignCopy: Record<Locale, Copy> = {
  en: {
    h1: 'Fast or beautiful? Our website design gives you both.',
    lede:
      'Most studios make you choose: a quick site that looks like a template, or a stunning one that takes half a year. BEEDS, a design studio in Tokyo and New York, designs with motion, interaction and 3D, and builds fast with nothing wasted, on desktop and mobile. You see your new homepage for free before you pay.',
    buildHeading: 'What we build',
    build: [
      {
        title: 'Brand and company websites',
        body: 'A proper home for your business: clear pages, editorial design and a voice that sounds like you.',
      },
      {
        title: 'Experience design',
        body: 'Motion, interaction and 3D where they earn their place, so your site feels like your brand and not like a template.',
      },
      {
        title: 'Launch and campaign sites',
        body: 'One to five pages built around a single moment: an opening, a new product, a season.',
      },
      {
        title: 'Redesigns',
        body: 'Your current site, rebuilt to load fast, rank for what your customers search and turn visits into enquiries.',
      },
    ],
    videoHeading: 'Promotion video, on request',
    videoLede:
      'When a launch needs more than a website, we produce a promotion video at high production value with a specialist crew, directed by the same team that designs your site.',
    video: [
      { title: 'Promotion videos', body: 'One film, cut for every platform you use: your website, social, ads and screens.' },
    ],
    plansHeading: 'Plans',
    plans: [
      {
        name: 'Standard',
        price: 'from $7,500',
        lead: 'from',
        amount: '$7,500',
        tax: 'excl. tax',
        body: 'A focused site for a launch, a campaign or a new business.',
        includes: ['1 to 5 pages', 'Editorial design with one signature motion moment', 'One design, adapted to fit desktop and mobile', 'Search basics set up'],
      },
      {
        name: 'Plus',
        price: 'from $25,000',
        lead: 'from',
        amount: '$25,000',
        tax: 'excl. tax',
        body: 'A full brand or company website.',
        includes: ['Everything in Standard', 'Content management', 'Positioning, messaging and copy polish', 'Motion and interaction across the site', 'Analytics, and one month of care included'],
      },
      {
        name: 'Custom',
        price: 'from $100,000',
        lead: 'from',
        amount: '$100,000',
        tax: 'excl. tax',
        body: 'For established brands and enterprise sites at high volume, planned around your strategy.',
        includes: ['Everything in Plus', 'Strategy planning workshop', 'Audience and market research', 'Delivery plan: channels, launch and how the site reaches people', 'Built for high traffic, large catalogs and integrations', 'Three months of care included'],
      },
    ],
    addOnsHeading: 'Popular add-ons',
    addOns: [
      { name: 'More languages: English, Japanese, Korean, Mandarin', price: 'from $2,500 each' },
      { name: 'Promotion video', price: 'on request' },
      { name: 'AI features: site search and creative assets', price: 'on request' },
      { name: 'Extra pages', price: 'from $600 a page' },
    ],
    careHeading: 'Care plan',
    careLede: 'Your site is fully yours from launch day. If you would like us to keep looking after it, Care keeps it fast, safe and up to date. Cancel any time.',
    care: [
      {
        name: 'Care',
        price: '$500 a month',
        amount: '$500',
        unit: 'a month',
        tax: 'excl. tax',
        body: 'For sites that need to stay healthy.',
        includes: ['Hosting and uptime monitoring', 'Security and software updates', 'Small edits each month', 'Speed checks on desktop and mobile'],
      },
    ],
    plansNote: 'Starting prices, excluding tax. Every project gets its own quote, and it comes with your Free Look.',
    handover: {
      heading: 'Yours to keep',
      body: 'At launch we hand everything over. You own the site outright.',
      items: ['Every login and credential', 'Domain and hosting in your name', 'All source and design files', 'A user manual for updating your site'],
    },
    stepsHeading: 'How it works',
    steps: [
      { title: 'The Free Look', body: 'Tell us about your business. Within 72 hours we design a first draft of your new homepage and show it to you, free.' },
      { title: 'Plan and quote', body: 'If you like where it is going, we agree the pages and content, and send a quote.' },
      { title: 'Design and build', body: 'We design every page and polish the copy. Desktop and mobile share the same design taste, with the layout adapted to fit each screen.' },
      { title: 'Launch and hand over', body: 'We launch with search basics in place, then hand you the keys: every login, your files and a user manual. The site is fully yours.' },
    ],
    whyHeading: 'Why BEEDS',
    why: [
      {
        title: 'Fast, with nothing wasted',
        body: 'You see your design before you commit, so no weeks lost to meetings. The finished site carries no wasted weight, so it loads quickly on desktop and mobile.',
      },
      {
        title: 'Made with care since 2012',
        body: 'Typography and print first, then video, then digital platforms. Every page gets the attention of a printed one.',
      },
      {
        title: 'Tokyo and the U.S.',
        body: 'A studio in Tokyo and New York, working with clients in both markets.',
      },
    ],
    faqHeading: 'FAQ',
    faq: [
      {
        q: 'How much does a website cost?',
        a: 'Standard sites start from $7,500, Plus from $25,000 and Custom, for enterprise sites, from $100,000, excluding tax. Every project gets its own quote, which comes with your Free Look.',
      },
      { q: 'What is the Free Look?', a: 'A free design of your new homepage, made for your business, before you commit to anything.' },
      {
        q: 'What do you mean by experience design?',
        a: 'The motion, interaction and 3D that make a site feel alive: things that move as you scroll, respond to your cursor or tell a story as you go. We use them where they help, never where they slow the site down.',
      },
      {
        q: 'Can you make a promotion video too?',
        a: 'Yes, on request. We produce it at high production value with a specialist crew, directed by the team that designs your site, and cut it for every platform you use.',
      },
      {
        q: 'How do I receive my finished site?',
        a: 'At launch we hand everything over: every login and credential, the domain and hosting in your name, all source and design files, and a user manual for updating your site. You own it outright. If you would like us to keep looking after it, add the Care plan.',
      },
      { q: 'Can you redesign the site I already have?', a: 'Yes. We keep what works, carry your content across and rebuild the rest.' },
      {
        q: 'Which languages can my site be in?',
        a: 'Your site comes in one language, and you can add English, Japanese, Korean or Mandarin, each written by a native speaker.',
      },
      {
        q: 'Will people be able to find my site on Google?',
        a: 'Every site launches with the search basics set up: page titles and descriptions, a sitemap, structured data and Google Search Console.',
      },
    ],
    ctaHeading: 'See your new site first.',
    ctaBody: 'Tell us about your business and see a first draft of your new homepage within 72 hours, free.',
    cta: 'Start with a free Look',
    labels: { popular: 'Most popular', oneOff: 'One-off project', monthly: 'Monthly', seePlans: 'See plans and prices' },
  },
  ja: {
    h1: 'ホームページは、会社の玄関。第一印象で選ばれるホームページ制作。',
    lede:
      'お客様も取引先も、会う前にまずホームページを見ています。名刺やお店の構えにはこだわっていても、ホームページは何年も前のまま、ということはありませんか。東京とニューヨークを拠点とするデザインスタジオBEEDSは、ひと目で信頼される美しさと、モーションや3Dによる記憶に残る体験を、無駄なく、速くお届けします。ご契約の前に、新しいトップページを無料でご覧いただけます。',
    buildHeading: '制作するWebサイト',
    build: [
      {
        title: 'コーポレートサイト・ブランドサイト',
        body: '会社やブランドの「顔」となるサイト。わかりやすい構成と、紙媒体のように丁寧なデザインでお作りします。',
      },
      {
        title: '体験型Webデザイン',
        body: 'モーション、インタラクション、3D演出を必要な場所に。テンプレートでは生まれない、ブランドらしい体験をつくります。',
      },
      {
        title: 'キャンペーン・ローンチサイト',
        body: '開業、新商品、季節の企画など、ひとつの目的に絞った1〜5ページのサイトです。',
      },
      {
        title: 'ホームページリニューアル',
        body: '速く表示され、検索で見つかり、お問い合わせにつながるサイトへ作り直します。',
      },
    ],
    videoHeading: 'プロモーション動画（ご要望に応じて）',
    videoLede:
      'ローンチにサイト以上の発信が必要なときは、専門の撮影チームと組み、高いクオリティのプロモーション動画を制作します。ディレクションはサイトをデザインする同じチームが担当します。',
    video: [
      { title: 'プロモーション動画', body: 'ひとつの映像を、Webサイト・SNS・広告・サイネージなど、あらゆるプラットフォームに合わせて展開します。' },
    ],
    plansHeading: '料金プラン',
    plans: [
      {
        name: 'スタンダード',
        price: '90万円〜（税別）',
        amount: '90万円',
        unit: '〜',
        tax: '税別',
        body: '開業、キャンペーン、新規事業のための、目的を絞ったサイト。',
        includes: ['1〜5ページ', 'エディトリアルデザイン（印象的なモーション演出1か所）', 'パソコンとスマートフォンで同じデザイン、画面に合わせて最適化', '検索対策の基本設定'],
      },
      {
        name: 'プラス',
        price: '300万円〜（税別）',
        amount: '300万円',
        unit: '〜',
        tax: '税別',
        body: '本格的なコーポレートサイト・ブランドサイト。',
        includes: ['スタンダードの全内容', 'CMS（更新機能）', 'ポジショニング・メッセージ設計、文章の推敲', 'サイト全体のモーション・インタラクション', 'アクセス解析、公開後1か月の保守付き'],
      },
      {
        name: 'カスタム',
        price: '1,500万円〜（税別）',
        amount: '1,500万円',
        unit: '〜',
        tax: '税別',
        body: '有力ブランド・大規模な企業サイトのための、戦略から設計するオーダーメイドプラン。',
        includes: ['プラスの全内容', '戦略立案ワークショップ', 'ターゲット・市場調査', '届け方の設計（チャネル・ローンチ・集客導線）', '大量アクセス・大規模コンテンツ・外部連携に対応', '公開後3か月の保守付き'],
      },
    ],
    addOnsHeading: '主なオプション',
    addOns: [
      { name: '多言語対応（英語・日本語・韓国語・中国語）', price: '1言語 30万円〜' },
      { name: 'プロモーション動画', price: '個別お見積り' },
      { name: 'AI導入（サイト内検索・クリエイティブ素材の生成）', price: '個別お見積り' },
      { name: 'ページ追加', price: '1ページ 6万円〜' },
    ],
    careHeading: '月額保守プラン',
    careLede: 'サイトは公開日から、すべてお客様のものです。引き続き管理をご希望の場合は、月額の保守プランで速く・安全に・最新の状態を保ちます。いつでも解約できます。',
    care: [
      {
        name: 'ケア',
        price: '月5万円（税別）',
        lead: '月',
        amount: '5万円',
        tax: '税別',
        body: 'サイトを健全に保つための基本プラン。',
        includes: ['サーバー・稼働状況の監視', 'セキュリティ・ソフトウェア更新', '毎月の軽微な修正', 'パソコン・スマートフォンの表示速度チェック'],
      },
    ],
    plansNote: '表示価格はすべて税別・最低価格です。案件ごとにお見積りし、完成イメージと併せてお出しします。',
    handover: {
      heading: '納品物はすべてお客様のもの',
      body: '公開時にすべてをお渡しします。サイトの所有権は完全にお客様にあります。',
      items: ['すべてのログイン情報・認証情報', 'お客様名義のドメイン・サーバー', 'ソースコード・デザインデータ一式', 'サイト更新のための操作マニュアル'],
    },
    stepsHeading: '制作の流れ',
    steps: [
      { title: '完成イメージ（無料）', body: '事業についてお聞かせください。72時間で新しいトップページの最初のデザイン案をつくり、ご覧いただきます。' },
      { title: 'ご提案・お見積り', body: '方向性にご納得いただけたら、ページ構成と掲載内容を決め、お見積りをお出しします。' },
      { title: 'デザイン・制作', body: '全ページをデザインし、文章を整えます。パソコンとスマートフォンで同じデザインの世界観を保ちながら、それぞれの画面に合わせて最適化します。' },
      { title: '公開・納品', body: '検索対策の基本を整えて公開し、ログイン情報・データ一式・操作マニュアルをお渡しします。サイトは完全にお客様のものです。' },
    ],
    whyHeading: 'BEEDSが選ばれる理由',
    why: [
      {
        title: '速く、無駄なく',
        body: 'ご契約前にデザインをご確認いただけるので、無駄な打ち合わせを重ねる必要はありません。完成したサイトも無駄のない設計で、パソコンでもスマートフォンでも軽快に動きます。',
      },
      {
        title: '2012年から続く、丁寧なものづくり',
        body: 'タイポグラフィと印刷から始まり、映像、そしてデジタルへ。Webサイトにも、紙の一枚と同じ手間をかけます。',
      },
      {
        title: '世界で機能するクリエイティブ',
        body: '東京とニューヨークを拠点に、日米のお客様とお仕事をしています。',
      },
    ],
    faqHeading: 'FAQ よくあるご質問',
    faq: [
      {
        q: 'ホームページ制作の費用はどのくらいですか？',
        a: 'スタンダードは90万円〜、プラスは300万円〜、大規模・企業向けのカスタムは1,500万円〜（いずれも税別）です。案件ごとにお見積りし、無料の完成イメージと併せてお出しします。',
      },
      { q: '「完成イメージ」とは何ですか？', a: 'ご契約の前に、御社のために新しいトップページを無料でデザインするサービスです。' },
      {
        q: '体験型Webデザインとは何ですか？',
        a: 'スクロールに合わせて動く、カーソルに反応する、ストーリーを語るように展開するなど、サイトに命を吹き込むモーション・インタラクション・3D演出のことです。表示速度を損なわない範囲で、効果的な場所にだけ使います。',
      },
      {
        q: 'プロモーション動画も作ってもらえますか？',
        a: 'はい、ご要望に応じて承ります。専門の撮影チームと組んで高いクオリティで制作し、サイトをデザインする同じチームがディレクションします。各プラットフォーム向けの展開まで対応します。',
      },
      {
        q: '完成したサイトはどのように受け取れますか？',
        a: '公開時に、すべてのログイン情報・認証情報、お客様名義のドメインとサーバー、ソースコード・デザインデータ一式、そしてサイト更新のための操作マニュアルをお渡しします。サイトは完全にお客様のものです。引き続き管理をご希望の場合は、月額保守プランをご利用ください。',
      },
      { q: '今あるホームページのリニューアルもできますか？', a: 'はい。活かせる部分は残し、既存のコンテンツを移行したうえで作り直します。' },
      {
        q: '日本語以外の言語にも対応できますか？',
        a: 'はい。英語・韓国語・中国語をオプションで追加でき、それぞれネイティブが文章を作成します。',
      },
      {
        q: 'Googleで見つけてもらえるようになりますか？',
        a: 'ページタイトルと説明文、サイトマップ、構造化データ、Google Search Consoleの設定など、検索対策の基本を整えて公開します。',
      },
    ],
    ctaHeading: 'まずは、完成イメージを。',
    ctaBody: '事業についてお聞かせください。72時間で、最初のデザイン案を無料でお届けします。',
    cta: '無料で完成イメージを見る',
    labels: { popular: 'おすすめ', oneOff: '制作費（一回）', monthly: '毎月', seePlans: '料金プランを見る' },
  },
}

// One icon per card, in the same order as the copy above (so EN and JA always match).
const BUILD_ICONS: WdIconName[] = ['window', 'spark', 'flag', 'refresh']
const VIDEO_ICONS: WdIconName[] = ['clapper']
const PLAN_ICONS: WdIconName[] = ['page', 'layers', 'compass']
const CARE_ICONS: WdIconName[] = ['shield']
const STEP_ICONS: WdIconName[] = ['eye', 'clipboard', 'pen', 'plane']
const WHY_ICONS: WdIconName[] = ['bolt', 'type', 'globe']

// Runs before the page paints: marks <html> as "JS is on" so the entrances and the closed FAQ can start
// (without it the whole page just shows), and takes the mark away again after 4s if the client code that
// finishes the job (WdMotion) never reported in.
const WD_BOOT =
  "(function(){var d=document.documentElement;d.classList.add('wd-js');setTimeout(function(){if(!d.classList.contains('wd-ready'))d.classList.remove('wd-js')},4000)})()"

export default function WebDesignPage({ lang }: { lang: Locale }) {
  const t = webDesignCopy[lang]
  const ja = lang === 'ja'
  const base = 'https://beedstu.com'
  const url = ja ? `${base}/ja/web-design/` : `${base}/web-design/`
  const prices = PLAN_PRICES[lang]
  const bookingHref = ja ? '/ja/booking/' : '/booking/'

  // Service (with the three starting prices) + FAQPage, tied to the site-wide Organization by @id.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: ja ? 'ホームページ制作' : 'Website design',
        serviceType: ja ? 'ホームページ制作' : 'Website design',
        description: t.lede,
        provider: { '@id': `${base}/#organization` },
        areaServed: [
          { '@type': 'Country', name: 'Japan' },
          { '@type': 'Country', name: 'United States' },
        ],
        url,
        inLanguage: lang,
        offers: t.plans.map((plan, i) => ({
          '@type': 'Offer',
          name: plan.name,
          description: plan.body,
          priceSpecification: {
            '@type': 'PriceSpecification',
            minPrice: prices.amounts[i],
            priceCurrency: prices.currency,
            valueAddedTaxIncluded: false,
          },
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        inLanguage: lang,
        mainEntity: t.faq.map(({ q, a }) => ({
          '@type': 'Question',
          name: q,
          acceptedAnswer: { '@type': 'Answer', text: a },
        })),
      },
    ],
  }

  const L = t.labels

  return (
    <>
      <Navigation lang={lang} switchHref={ja ? '/web-design/' : '/ja/web-design/'} />
      <main className={`wd ${inter.variable}`}>
        {/* Starts the entrances only when JS is running (so the server-rendered page is always fully
            readable); the page-level fallback drops them again if the client code never arrives. */}
        <script dangerouslySetInnerHTML={{ __html: WD_BOOT }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <WdMotion />

        {/* Lede */}
        <section className="pt-24 pb-20 px-10">
          <div className="container-x">
            <h1 className="wd-r text-[23px] leading-[1.35] md:text-5xl md:leading-[1.2] max-w-[900px]">{t.h1}</h1>
            <p className="wd-r mt-8 max-w-[680px] text-[17px] leading-[1.7]" style={{ ['--i' as string]: 1 }}>{t.lede}</p>
            <div className="wd-r mt-10 flex flex-wrap items-center gap-x-8 gap-y-4" style={{ ['--i' as string]: 2 }}>
              <a href={bookingHref} className="wd-btn">{t.cta}</a>
              <a href="#plans" className="wd-link">
                {L.seePlans}
                <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
              </a>
            </div>
          </div>
        </section>

        {/* What we build */}
        <section className="bg-white py-16 px-10">
          <div className="container-x">
            <h2 className="eyebrow mb-8 wd-r">{t.buildHeading}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {t.build.map((item, i) => (
                <div key={item.title} className="wd-r" style={{ ['--i' as string]: i }}>
                  <div className="wd-card wd-card--grey wd-card--row">
                    <span className="wd-badge"><WdIcon name={BUILD_ICONS[i]} /></span>
                    <div>
                      <h3 className="text-xl mb-2">{item.title}</h3>
                      <p className="leading-[1.7] text-[#444]">{item.body}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Video, by the same team */}
        <section className="py-16 px-10">
          <div className="container-x">
            <h2 className="eyebrow mb-6 wd-r">{t.videoHeading}</h2>
            <p className="wd-r max-w-[680px] text-[17px] leading-[1.7] mb-10">{t.videoLede}</p>
            <div className="max-w-[680px]">
              {t.video.map((item, i) => (
                <div key={item.title} className="wd-r" style={{ ['--i' as string]: i }}>
                  <div className="wd-card wd-card--white wd-card--row">
                    <span className="wd-badge wd-badge--grey"><WdIcon name={VIDEO_ICONS[i]} /></span>
                    <div>
                      <h3 className="text-xl mb-2">{item.title}</h3>
                      <p className="leading-[1.7] text-[#444]">{item.body}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Plans: the one-off project price, then add-ons, then the monthly care subscriptions */}
        <section id="plans" className="bg-white py-16 px-10 scroll-mt-20">
          <div className="container-x">
            <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 mb-8">
              <h2 className="eyebrow">{t.plansHeading}</h2>
              <p className="wd-tag"><WdTick kind="check" />{L.oneOff}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
              {t.plans.map((plan, i) => (
                <div key={plan.name} className="flex" style={{ ['--i' as string]: i }}>
                  <PlanCard plan={plan} icon={PLAN_ICONS[i]} first={i === 0} featured={i === 1} popular={L.popular} cta={t.cta} href={bookingHref} />
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm text-[#555]">{t.plansNote}</p>

            {/* add-ons: one quiet block, a name and a price per row */}
            <div className="wd-addons mt-16">
              <h3 className="eyebrow mb-5">{t.addOnsHeading}</h3>
              <ul>
                {t.addOns.map((addOn) => (
                  <li key={addOn.name} className="wd-addon-row">
                    <span>{addOn.name}</span>
                    <span className="wd-addon-price">{addOn.price}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Care plans: the monthly subscription after launch */}
        <section className="py-16 px-10">
          <div className="container-x">
            <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 mb-6">
              <h2 className="eyebrow">{t.careHeading}</h2>
              <p className="wd-tag wd-tag--loop"><WdLoop />{L.monthly}</p>
            </div>
            <p className="max-w-[680px] text-[17px] leading-[1.7] mb-10">{t.careLede}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-[920px]">
              {t.care.map((plan, i) => (
                <div key={plan.name} className="flex">
                  <PlanCard plan={plan} icon={CARE_ICONS[i]} first={i === 0} monthly />
                </div>
              ))}
              {/* what every client receives at launch, care plan or not */}
              <div className="flex">
                <article className="wd-card wd-card--white wd-plan wd-plan--monthly">
                  <span className="wd-badge wd-badge--sm"><WdIcon name="key" /></span>
                  <h3 className="wd-plan-name">{t.handover.heading}</h3>
                  <p className="wd-plan-body">{t.handover.body}</p>
                  <ul className="wd-incl">
                    {t.handover.items.map((line) => (
                      <li key={line}><WdTick kind="check" /><span>{line}</span></li>
                    ))}
                  </ul>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="bg-white py-16 px-10">
          <div className="container-x">
            <h2 className="eyebrow mb-8 wd-r">{t.stepsHeading}</h2>
            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {t.steps.map((step, i) => (
                <li key={step.title} className="wd-r flex" style={{ ['--i' as string]: i }}>
                  <div className="wd-card wd-card--grey">
                    <span className="wd-badge wd-badge--sm"><WdIcon name={STEP_ICONS[i]} /></span>
                    <h3 className="text-xl mt-5 mb-2">{step.title}</h3>
                    <p className="leading-[1.7] text-[#444]">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Why BEEDS */}
        <section className="py-16 px-10">
          <div className="container-x">
            <h2 className="eyebrow mb-8 wd-r">{t.whyHeading}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {t.why.map((item, i) => (
                <div key={item.title} className="wd-r" style={{ ['--i' as string]: i }}>
                  <div className="wd-card wd-card--white">
                    <span className="wd-badge wd-badge--grey"><WdIcon name={WHY_ICONS[i]} /></span>
                    <h3 className="text-xl mt-5 mb-2">{item.title}</h3>
                    <p className="leading-[1.7] text-[#444]">{item.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Questions */}
        <section className="bg-white py-16 px-10">
          <div className="container-x max-w-[900px]">
            <h2 className="eyebrow mb-8">{t.faqHeading}</h2>
            <WdFaq items={t.faq} />
            <a href={ja ? '/ja/web-design/questions/' : '/web-design/questions/'} className="wd-link mt-8">
              {ja ? '費用相場・期間・選び方をもっと詳しく' : 'More answers: cost, timeline, choosing a studio'}
              <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
            </a>
          </div>
        </section>

        {/* The Free Look */}
        <section className="py-20 px-10">
          <div className="container-x">
            <h2 className="wd-r text-[23px] leading-[1.35] md:text-4xl md:leading-[1.2] mb-4">{t.ctaHeading}</h2>
            <p className="wd-r mb-8 leading-[1.7] text-[#444]" style={{ ['--i' as string]: 1 }}>{t.ctaBody}</p>
            <div className="wd-r" style={{ ['--i' as string]: 2 }}>
              <a href={bookingHref} className="wd-btn">{t.cta}</a>
            </div>
          </div>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  )
}

// One plan (project or care). The featured one is set dark; "Everything in ..." lines get a plus and sit
// in the muted tone so what is new in each plan stands out.
function PlanCard({
  plan, icon, first, featured = false, monthly = false, popular, cta, href,
}: {
  plan: Plan
  icon: WdIconName
  first: boolean
  featured?: boolean
  monthly?: boolean
  popular?: string
  cta?: string
  href?: string
}) {
  return (
    <article className={`wd-card wd-plan${featured ? ' wd-plan--featured' : ''}${monthly ? ' wd-plan--monthly' : ''}`}>
      <div className="flex items-center justify-between gap-3">
        <span className="wd-badge wd-badge--sm"><WdIcon name={icon} /></span>
        {featured && popular && <span className="wd-pop">{popular}</span>}
      </div>
      <h3 className="wd-plan-name">{plan.name}</h3>
      <p className="wd-price">
        <span className="sr-only">{plan.price}</span>
        <span aria-hidden="true" className="wd-price-vis">
          {plan.lead && <span className="wd-price-lead">{plan.lead}</span>}
          <span className="wd-price-amt">{plan.amount}</span>
          {plan.unit && <span className="wd-price-unit">{plan.unit}</span>}
        </span>
        {plan.tax && <span aria-hidden="true" className="wd-price-tax">{plan.tax}</span>}
      </p>
      <p className="wd-plan-body">{plan.body}</p>
      <ul className="wd-incl">
        {plan.includes.map((line, j) => {
          const inherits = !first && j === 0
          return (
            <li key={line} className={inherits ? 'wd-incl--inherit' : undefined}>
              <WdTick kind={inherits ? 'plus' : 'check'} />
              <span>{line}</span>
            </li>
          )
        })}
      </ul>
      {cta && href && <a href={href} className="wd-plan-cta">{cta}</a>}
    </article>
  )
}
