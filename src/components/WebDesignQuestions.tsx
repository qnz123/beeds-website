import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import type { Locale } from '@/i18n/config'
// Same sans as the web design page, so the two read as one section of the site.
import { inter } from '@/components/WebDesignPage'

// Questions people actually type into Google about getting a website made (from autocomplete, 2026-11-27:
// cost, 相場, 内訳, timeline, redesign, campaign sites, choosing a studio), each answered on the page in
// full. Every answer opens with a short, direct reply that search and AI answers can quote, then says
// what BEEDS does. All answers are always visible (no accordion) and carry no entrance fade: they are
// full of prices and numbers.

type Item = { id: string; q: string; short: string; body: string[]; list?: string[] }

type Copy = {
  h1: string
  lede: string
  contents: string
  back: string
  items: Item[]
  ctaHeading: string
  ctaBody: string
  cta: string
}

export const questionsCopy: Record<Locale, Copy> = {
  en: {
    h1: 'Website questions, answered',
    lede: 'What a website costs, how long it takes, what you should own at the end and how to choose who builds it. Straight answers first, then what we do at BEEDS.',
    contents: 'Questions on this page',
    back: 'See plans and prices',
    items: [
      {
        id: 'cost',
        q: 'How much does a website cost for a small business?',
        short:
          'Most small-business websites cost between $3,000 and $30,000 to build, depending on the number of pages, how much of the design is custom and what the site needs to do. Hosting and upkeep add roughly $20 to $500 a month.',
        body: [
          'At BEEDS, a focused site of 1 to 5 pages starts from $7,500, a full brand or company site from $25,000, and enterprise sites from $100,000, excluding tax. If you would like us to look after the site after launch, Care is $500 a month.',
          'Every project gets its own quote, and it comes with a free first draft of your homepage.',
        ],
      },
      {
        id: 'timeline',
        q: 'How long does it take to build a website?',
        short:
          'A small site usually takes 4 to 8 weeks and a full company site 2 to 4 months. Most of that time goes on decisions and content, not on building.',
        body: [
          'We shorten the slowest part, deciding what the site should look like, by showing you a first draft of your new homepage within 72 hours, free. Your quote then sets the launch date.',
        ],
      },
      {
        id: 'campaign-site',
        q: 'What is a campaign microsite?',
        short:
          'A campaign microsite is a short-lived website built for one moment, such as a product launch, a tour or a pop-up. It sits apart from the main brand site, with its own address, story and call to action.',
        body: ['A good one usually has:'],
        list: [
          'The date, front and centre, often with a countdown',
          'The product or event story, told in a few screens',
          'A promotion video or strong visuals',
          'Where to buy, book or sign up',
          'Easy sharing on social',
          'Fast loading on phones, where most visitors arrive',
        ],
      },
      {
        id: 'launch-site',
        q: 'What should a product launch website include?',
        short:
          'The launch date, what the product is and why it matters, where to get it, and a way to sign up before the date. Everything else should help one of those four.',
        body: [
          'Our Standard plan, 1 to 5 pages from $7,500, is built for launches and campaigns, with one signature motion moment. A promotion video can be added on request, made with a specialist crew and directed by the same team that designs the site.',
        ],
      },
      {
        id: 'redesign',
        q: 'What does a website redesign cost?',
        short:
          'About the same as building a new site of the same size, sometimes less when the content and structure can be reused.',
        body: [
          'We keep what works, carry your content across and rebuild the rest, on the same plans as a new site. A redesign is also the moment to make sure you own your domain, hosting and files.',
        ],
      },
      {
        id: 'hotel-luxury',
        q: 'What makes a hotel or luxury website work?',
        short:
          'Photography that sells the stay or the product, a booking or enquiry path that works in two taps on a phone, fast loading, and the same calm, considered tone as the place itself.',
        body: [
          'For international guests, we add English, Japanese, Korean or Mandarin, each written by a native speaker, from $2,500 per language.',
        ],
      },
      {
        id: 'choosing',
        q: 'How do I choose a web design studio?',
        short: 'Look past the portfolio and ask a few direct questions before you sign.',
        body: ['Before you choose, find out:'],
        list: [
          'Can I see a design for my business before I commit?',
          'What will I own at the end: domain, hosting, files, logins?',
          'What is the fixed price, and what would change it?',
          'When will the site launch?',
          'Who writes and polishes the copy?',
          'What does it cost each month after launch, and can I cancel?',
        ],
      },
      {
        id: 'ownership',
        q: 'Do I own my website after it is built?',
        short:
          'You should, but not always. Some agencies keep the domain, the hosting or the source files in their own name, which makes it hard to leave. Ask before you sign.',
        body: [
          'At BEEDS you own the site outright from launch day. We hand over every login and credential, the domain and hosting in your name, all source and design files, and a user manual for updating your site.',
        ],
      },
    ],
    ctaHeading: 'See your first draft in 72 hours',
    ctaBody: 'Tell us about your business. We design your new homepage and show it to you, free.',
    cta: 'Start with a free Look',
  },
  ja: {
    h1: 'ホームページ制作のよくある質問',
    lede: '費用の相場、制作期間、納品後に何が手元に残るのか、制作会社の選び方。まず結論を、そのあとにBEEDSの場合をお答えします。',
    contents: 'このページの質問',
    back: '料金プランを見る',
    items: [
      {
        id: 'cost',
        q: 'ホームページ制作の費用相場は？内訳は？',
        short:
          '中小企業のホームページ制作は、30万〜300万円程度が一般的な目安です。ページ数、デザインの作り込み、必要な機能によって大きく変わり、別途サーバー・ドメイン・保守の費用がかかります。',
        body: ['費用の主な内訳は次のとおりです。'],
        list: ['企画・設計（構成、ページ数、目的の整理）', 'デザイン', 'コーディング・構築', '原稿・写真の用意', '公開後の保守・更新'],
      },
      {
        id: 'beeds-price',
        q: 'BEEDSの料金はいくらですか？',
        short:
          'スタンダード（1〜5ページ）は90万円〜、企業サイト全体のプラスは300万円〜、大規模・企業向けのカスタムは1,500万円〜です（いずれも税別）。',
        body: ['公開後の保守をご希望の場合は、月5万円（税別）の保守プランがあります。案件ごとにお見積りし、無料の完成イメージと併せてお出しします。'],
      },
      {
        id: 'timeline',
        q: 'ホームページ制作の期間はどれくらい？',
        short: '小規模なサイトで1〜2か月、企業サイト全体で2〜4か月程度が一般的です。時間がかかるのは制作そのものより、決めることと原稿の準備です。',
        body: ['BEEDSでは、いちばん時間のかかる「どんな見た目にするか」を早く決められるよう、72時間で最初のデザイン案を無料でお見せします。公開日はお見積りの際に決めます。'],
      },
      {
        id: 'campaign-site',
        q: 'キャンペーンサイト・特設サイトとは？',
        short: '新商品の発売、ライブツアー、ポップアップなど、ひとつの出来事のためにつくる期間限定のサイトです。ブランドの公式サイトとは別に、専用のアドレスとストーリー、行動を促す導線を持ちます。',
        body: ['よくできた特設サイトには、たいてい次の要素があります。'],
        list: ['発売日・開催日（カウントダウンも多く使われます）', '商品やイベントのストーリー', 'プロモーション動画や印象的なビジュアル', '購入・予約・申し込みの導線', 'SNSでのシェア', 'スマホでの速い表示（訪問者の多くはスマホから）'],
      },
      {
        id: 'lp',
        q: 'LP制作の相場は？',
        short: 'LP（ランディングページ）は1ページ構成で、10万〜60万円程度が一般的な目安です。テンプレートか、デザインや動きを一から作り込むかで大きく変わります。',
        body: ['BEEDSのスタンダード（90万円〜、税別）は、1〜5ページの特設サイト・キャンペーンサイト向けで、印象に残るモーション演出をひとつ組み込みます。プロモーション動画もご要望に応じて制作します。'],
      },
      {
        id: 'redesign',
        q: 'ホームページリニューアルの費用と進め方は？',
        short: '費用は同じ規模のサイトを新しく作る場合とほぼ同じで、構成や原稿を活かせる場合は抑えられます。',
        body: ['進め方は次のとおりです。'],
        list: ['今のサイトで活かせる部分と課題を洗い出す', '新しいデザインを先に見て、方向性を決める', '原稿・写真を移行し、ページを作り直す', 'ドメインを引き継いで公開し、検索の設定を確認する'],
      },
      {
        id: 'hotel-restaurant',
        q: 'ホテル・飲食店のホームページで大切なことは？',
        short: '滞在や料理の魅力が伝わる写真、スマホで2タップで予約・問い合わせできる導線、速い表示、そしてお店そのものと同じ落ち着いた空気感です。',
        body: ['海外のお客様向けに、英語・韓国語・中国語をオプションで追加でき、それぞれネイティブが文章を作成します。'],
      },
      {
        id: 'choosing',
        q: 'ホームページ制作会社の選び方は？',
        short: '実績を見るだけでなく、契約の前に次のことを確認しましょう。',
        body: [],
        list: ['契約前に、自社のためのデザインを見せてもらえるか', '納品後、ドメイン・サーバー・データ・ログイン情報は誰のものか', '金額は確定か、何で変わるか', 'いつ公開できるか', '原稿は誰が書くのか', '公開後の月額費用はいくらで、解約できるか'],
      },
      {
        id: 'ownership',
        q: '完成後、ドメインやデータは誰のもの？',
        short: '本来はお客様のものですが、制作会社がドメインやサーバー、データを自社名義で持ち続けるケースもあり、乗り換えが難しくなります。契約前に確認しましょう。',
        body: ['BEEDSでは、公開した日からサイトは完全にお客様のものです。すべてのログイン情報・認証情報、お客様名義のドメインとサーバー、ソースコード・デザインデータ一式、更新のための操作マニュアルをお渡しします。'],
      },
    ],
    ctaHeading: '72時間で、最初のデザイン案を。',
    ctaBody: '御社のことを教えてください。新しいトップページをデザインして、無料でお見せします。',
    cta: '無料で完成イメージを見る',
  },
}

export default function WebDesignQuestions({ lang }: { lang: Locale }) {
  const t = questionsCopy[lang]
  const ja = lang === 'ja'
  const base = 'https://beedstu.com'
  const path = ja ? '/ja/web-design/questions/' : '/web-design/questions/'
  const servicePath = ja ? '/ja/web-design/' : '/web-design/'
  const bookingHref = ja ? '/ja/booking/' : '/booking/'

  const answerText = (item: Item) => [item.short, ...item.body, ...(item.list ?? [])].join(' ')

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'FAQPage',
        '@id': `${base}${path}#faq`,
        url: `${base}${path}`,
        inLanguage: lang,
        publisher: { '@id': `${base}/#organization` },
        mainEntity: t.items.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: answerText(item) },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'BEEDS', item: `${base}${ja ? '/ja/' : '/'}` },
          { '@type': 'ListItem', position: 2, name: ja ? 'ホームページ制作' : 'Web design', item: `${base}${servicePath}` },
          { '@type': 'ListItem', position: 3, name: t.h1, item: `${base}${path}` },
        ],
      },
    ],
  }

  return (
    <>
      <Navigation lang={lang} switchHref={ja ? '/web-design/questions/' : '/ja/web-design/questions/'} />
      <main className={`wd ${inter.variable}`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

        {/* Lede and contents */}
        <section className="pt-24 pb-16 px-10">
          <div className="container-x max-w-[900px]">
            <h1 className="text-[23px] leading-[1.35] md:text-5xl md:leading-[1.2]">{t.h1}</h1>
            <p className="mt-8 max-w-[680px] text-[17px] leading-[1.7]">{t.lede}</p>
            <nav aria-label={t.contents} className="mt-12">
              <h2 className="eyebrow mb-5">{t.contents}</h2>
              <ol className="grid gap-2">
                {t.items.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} className="wd-link">{item.q}</a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
        </section>

        {/* The answers, all open */}
        <section className="bg-white py-16 px-10">
          <div className="container-x max-w-[900px] grid gap-5">
            {t.items.map((item) => (
              <article key={item.id} id={item.id} className="wd-card wd-card--grey scroll-mt-24">
                <h2 className="text-xl md:text-2xl mb-4">{item.q}</h2>
                <p className="text-[17px] leading-[1.7] font-medium">{item.short}</p>
                {item.body.map((para) => (
                  <p key={para} className="mt-4 leading-[1.7] text-[#444]">{para}</p>
                ))}
                {item.list && (
                  <ul className="mt-4 grid gap-2 leading-[1.6] text-[#444] list-disc pl-5">
                    {item.list.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
            <p className="mt-6">
              <a href={`${servicePath}#plans`} className="wd-link">
                {t.back}
                <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
              </a>
            </p>
          </div>
        </section>

        {/* The Free Look */}
        <section className="py-20 px-10">
          <div className="container-x max-w-[900px]">
            <h2 className="text-[23px] leading-[1.35] md:text-4xl md:leading-[1.2] mb-4">{t.ctaHeading}</h2>
            <p className="mb-8 leading-[1.7] text-[#444]">{t.ctaBody}</p>
            <a href={bookingHref} className="wd-btn">{t.cta}</a>
          </div>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  )
}
