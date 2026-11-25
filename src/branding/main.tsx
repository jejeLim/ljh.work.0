import { StrictMode, useRef, type CSSProperties, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import '@/styles/global.scss'
import { CONTACT } from '@/data/portfolio'
import { useReveal } from '@/hooks/useReveal'
import { useInView } from '@/hooks/useInView'
import { useCountUp } from '@/hooks/useCountUp'
import { useScrolled } from '@/hooks/useScrolled'
import { Reveal } from '@/components/ui/Reveal/Reveal'
import { ScrollTop } from '@/components/ui/ScrollTop/ScrollTop'
import { KakaoContact } from '@/components/ui/KakaoContact/KakaoContact'
import { BrandGrid } from '@/components/sections/Brands/Brands'
import banimaniBoard from '@/assets/portfolio/brands/banimani.jpg'
import modenyHero from '@/assets/portfolio/brands/modeny.jpg'
import banimaniApp from '@/assets/branding/banimani-app.jpg'
import sns from '@/assets/branding/sns.jpg'
import banimaniOffline from '@/assets/branding/banimani-offline.jpg'
import modenyPrint from '@/assets/branding/modeny-print.jpg'
import modenyPromo from '@/assets/branding/modeny-promo.jpg'
import deckJoseon from '@/assets/branding/deck-joseon.jpg'
import deckDfinite from '@/assets/branding/deck-dfinite.jpg'
import deckItai from '@/assets/branding/deck-itai.jpg'
import deckNpo from '@/assets/branding/deck-npo.jpg'
import deckOm from '@/assets/branding/deck-om.jpg'
import markDark from '@/assets/branding/mark-dark.svg'
import markLight from '@/assets/branding/mark-light.svg'
import markAccent from '@/assets/branding/mark-accent.svg'
import avatar96 from '@/assets/branding/mark-avatar-96.svg'
import avatar64 from '@/assets/branding/mark-avatar-64.svg'
import avatar40 from '@/assets/branding/mark-avatar-40.svg'
import s from './Branding.module.scss'

// /branding/: 브랜딩 의뢰자에게 보내는 페이지 (Figma: Branding Portfolio · Desktop 1440)

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ')

const NAV = [
  { label: 'Approach', href: '#approach' },
  { label: 'Cases', href: '#cases' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Contact', href: '#contact' },
]

const CASES = [
  { id: 'banimani', name: 'Banimani', sub: 'Brand Renewal' },
  { id: 'modeny', name: 'MODENY', sub: 'Corporate Identity' },
  { id: 'decks', name: 'Corporate Decks', sub: 'Brand Communication' },
  { id: 'mark', name: '[/.] Team Mark', sub: 'Symbol Design' },
]

const APPROACH = [
  ['Discover', '브랜드 진단', '사업 방향·타깃·경쟁 브랜드를 정리하고, 기존 자산 중 지킬 것과 바꿀 것을 구분합니다.'],
  ['Define', '핵심 정의', '브랜드가 줄 인상을 키워드로 좁히고, 심볼·컬러·톤의 방향을 한 문장으로 합의합니다.'],
  ['Design', '아이덴티티 설계', '로고·심볼, 컬러 팔레트, 타이포그래피, 그리드를 시스템으로 디자인합니다.'],
  ['Deploy', '적용 & 관리', '웹·앱·명함·회사소개서·SNS에 적용하고 가이드로 정리해 일관성을 유지합니다.'],
]

const SCOPE = [
  { en: 'Branding', ko: '브랜딩', items: ['BI · CI · 로고 리뉴얼', '컬러 · 타이포 시스템', '브랜드 가이드'], foot: 'Banimani · MODENY · [/.]' },
  { en: 'Production', ko: '프로덕션', items: ['명함 · 리플렛 · POP · X배너', 'SNS 콘텐츠 · 상세페이지', '인쇄 사양 · 납품 관리'], foot: 'POP 08 · SNS 03 · 상세 04' },
  { en: 'B2B', ko: '기업 대상', items: ['회사소개서 · 제안 발표', '전략 보고서 · IR 자료', '보안·공공·AI 솔루션'], foot: 'Joseon Global · Dfinite · IT/AI' },
  { en: 'B2C', ko: '소비자 대상', items: ['앱·웹 서비스 브랜딩', '프로모션 · 이벤트 POP', '제품 상세페이지'], foot: 'Banimani · 상세페이지 · 페스타 POP' },
]

const CAPABILITIES = [
  ['Brand Strategy', ['브랜드 진단 · 포지셔닝', '키워드 · 무드보드', '방향 정리 · 합의']],
  ['Identity Design', ['로고 · 심볼 · 워드마크', '컬러 · 타이포 시스템', '브랜드 가이드라인']],
  ['Brand Experience', ['웹 · 앱 UI 리뉴얼', 'SNS 채널 · 콘텐츠', '상세페이지']],
  ['Production', ['명함 · 리플렛 · POP', 'X배너 · 인쇄 사양 관리', '회사소개서 · 제안서']],
] as const

const pad = (n: number) => String(n).padStart(2, '0')

function Header() {
  const scrolled = useScrolled(40)
  return (
    <header className={cx(s.header, scrolled && s.headerScrolled)}>
      <a href="#top" className={s.logo}>
        LIM JIHYE — BRAND WORKS
      </a>
      <nav className={s.nav} aria-label="섹션 이동">
        {NAV.map((n) => (
          <a key={n.href} href={n.href}>
            {n.label}
          </a>
        ))}
      </nav>
    </header>
  )
}

/** 화면에 들어오면 0부터 올라가는 숫자 */
function Count({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const value = useCountUp(to, useInView(ref), 1400)
  return (
    <span ref={ref}>
      {pad(value)}
      {suffix}
    </span>
  )
}

function Hero() {
  return (
    <section id="top" className={s.hero}>
      <span className={s.heroGlow} aria-hidden="true" />
      <div className={s.inner}>
        <Reveal variant="fade" className={s.role}>
          <i />
          Brand Designer &nbsp;/&nbsp; Design Lead
        </Reveal>
        <h1 className={s.heroTitle}>
          <Reveal as="span" variant="clip" className={s.line}>
            <span>Brands that</span>
          </Reveal>
          <Reveal as="span" variant="clip" delay={120} className={s.line}>
            <span>
              <em>speak</em> one
            </span>
          </Reveal>
          <Reveal as="span" variant="clip" delay={240} className={cx(s.line, s.accent)}>
            <span>language.</span>
          </Reveal>
        </h1>
        <div className={s.heroFoot}>
          <Reveal as="p" delay={360} className={s.heroDesc}>
            로고 한 장에서 끝나지 않는 브랜딩.
            <br />
            심볼과 컬러, 타이포그래피를 규칙으로 정리하고
            <br />
            웹·앱·인쇄물·회사소개서까지 같은 목소리로 확장합니다.
          </Reveal>
          <Reveal delay={440} className={s.stats}>
            <div>
              <strong>
                <Count to={CASES.length} />
              </strong>
              <span>Brand Cases</span>
            </div>
            <div>
              <strong className={s.statText}>B2B·B2C</strong>
              <span>Markets</span>
            </div>
            <div>
              <strong>
                <Count to={11} suffix="+" />
              </strong>
              <span>Years</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function CaseIndex() {
  return (
    <nav id="cases" className={s.caseIndex} aria-label="브랜드 케이스">
      <div className={cx(s.inner, s.caseIndexRow)}>
        {CASES.map((c, i) => (
          <Reveal variant="fade" delay={i * 80} key={c.id}>
            <a href={`#${c.id}`} className={s.caseLink}>
              <span className={s.num}>{pad(i + 1)}</span>
              <strong>{c.name}</strong>
              <em>{c.sub}</em>
            </a>
          </Reveal>
        ))}
      </div>
    </nav>
  )
}

/** 섹션 머리: 작은 라벨 + 큰 제목(왼쪽), 설명(오른쪽) */
function SecHead({ label, title, desc }: { label: string; title: ReactNode; desc: ReactNode }) {
  return (
    <div className={s.secHead}>
      <div>
        <Reveal as="p" variant="fade" className={s.label}>
          {label}
        </Reveal>
        <Reveal as="h2" variant="clip" className={s.secTitle}>
          <span>{title}</span>
        </Reveal>
      </div>
      <Reveal as="p" delay={120} className={s.secDesc}>
        {desc}
      </Reveal>
    </div>
  )
}

function Approach() {
  return (
    <section id="approach" className={s.approach}>
      <div className={s.inner}>
        <SecHead
          label="APPROACH"
          title={
            <>
              From a mark
              <br />
              to a <em>system</em>.
            </>
          }
          desc={
            <>
              브랜드를 처음 정의하는 단계부터 실제 화면과 인쇄물에
              <br />
              적용되는 순간까지, 한 사람이 방향을 잡고 끝까지 관리합니다.
              <br />
              기획 · 디자인 · 퍼블리싱을 모두 해왔기에 구현 가능한 규칙을 만듭니다.
            </>
          }
        />
        <ol className={s.steps}>
          {APPROACH.map(([en, ko, desc], i) => (
            <Reveal as="li" key={en} delay={i * 100}>
              <span className={s.num}>{pad(i + 1)}</span>
              <h3>{en}</h3>
              <strong>{ko}</strong>
              <p>{desc}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Scope() {
  return (
    <section className={s.scope}>
      <div className={s.inner}>
        <SecHead
          label="SCOPE"
          title={
            <>
              Branding to <em>production</em>,
              <br />
              B2B to B2C.
            </>
          }
          desc={
            <>
              브랜드를 만드는 일과 실제로 찍어내는 일,
              <br />
              기업 고객과 일반 소비자를 모두 다뤄왔습니다.
            </>
          }
        />
        <ul className={s.scopeGrid}>
          {SCOPE.map((c, i) => (
            <Reveal as="li" key={c.en} delay={i * 100} className={cx(s.scopeCard, i === 0 && s.scopeCardDark)}>
              <div className={s.scopeHead}>
                <h3>{c.en}</h3>
                <span>{c.ko}</span>
              </div>
              <p>
                {c.items.map((it) => (
                  <span key={it}>{it}</span>
                ))}
              </p>
              <em>{c.foot}</em>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

type Theme = 'purple' | 'dark' | 'light'

/** 케이스 머리: 태그 · 큰 이름 · 부제(왼쪽), 정보 표(오른쪽) */
function CaseHead({ n, tags, title, sub, meta }: { n: number; tags: string[]; title: ReactNode; sub: string; meta: [string, string][] }) {
  return (
    <div className={s.caseHead}>
      <div>
        <Reveal variant="fade" className={s.tags}>
          <span className={s.tagMain}>CASE {pad(n)}</span>
          {tags.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </Reveal>
        <Reveal as="h2" variant="clip" className={s.caseTitle}>
          <span>{title}</span>
        </Reveal>
        <Reveal as="p" delay={150} className={s.caseSub}>
          {sub}
        </Reveal>
      </div>
      <dl className={s.meta}>
        {meta.map(([k, v], i) => (
          <Reveal key={k} variant="fade" delay={i * 70}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </Reveal>
        ))}
      </dl>
    </div>
  )
}

/** 캡션이 달린 작업 이미지. 호버 시 살짝 확대된다 */
function Shot({ src, alt, caption, fit = 'contain', bg, className, delay = 0 }: { src: string; alt: string; caption?: string; fit?: 'contain' | 'cover'; bg?: string; className?: string; delay?: number }) {
  return (
    <Reveal as="figure" delay={delay} className={cx(s.shot, className)}>
      <div className={s.shotImg} style={{ background: bg } as CSSProperties}>
        <img src={src} alt={alt} loading="lazy" style={{ objectFit: fit }} />
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </Reveal>
  )
}

/** 컬러 칩: 호버한 칩이 넓어진다 */
function Palette({ colors, className }: { colors: [name: string, hex: string, dark?: boolean][]; className?: string }) {
  return (
    <div className={cx(s.palette, className)}>
      {colors.map(([name, hex, darkText]) => (
        <div key={hex} style={{ background: hex, color: darkText ? '#111' : '#fff' }}>
          <strong>{name}</strong>
          <span>{hex}</span>
        </div>
      ))}
    </div>
  )
}

function CaseSection({ id, theme, children }: { id: string; theme: Theme; children: ReactNode }) {
  return (
    <section id={id} className={cx(s.case, s[theme])}>
      <div className={s.inner}>{children}</div>
    </section>
  )
}

function Banimani() {
  return (
    <CaseSection id="banimani" theme="purple">
      <CaseHead
        n={1}
        tags={['BRANDING', 'B2C', 'PRODUCTION']}
        title="Banimani"
        sub="Brand Renewal — Logo, Web & App"
        meta={[
          ['Role', '브랜드 총괄 · 로고 리뉴얼 · UX/UI'],
          ['Scope', 'BI · 웹 리뉴얼 · 앱 리뉴얼 · UI 콘텐츠'],
          ['Period', '2023.04 — 2024.06'],
          ['Client', '바니마니 (In-house)'],
        ]}
      />
      <div className={s.feature}>
        <Shot src={banimaniBoard} alt="바니마니 브랜드 리뉴얼 로고 시스템" bg="#fff" className={s.featureImg} />
        <Reveal delay={120} className={s.story}>
          <h3>Challenge</h3>
          <p>영문·국문 로고가 따로 놀고, 웹·앱·콘텐츠마다 보라색과 서체가 달라 브랜드가 한 회사처럼 보이지 않았습니다.</p>
          <h3>Solution</h3>
          <p>‘b’ 심볼을 중심으로 영문·국문 시그니처를 재정리하고, 퍼플 단일 컬러 시스템과 서체 규칙을 만들어 웹·앱·SNS·오프라인 X배너까지 한 톤으로 통일했습니다.</p>
        </Reveal>
      </div>
      <div className={s.system}>
        <Reveal className={s.paletteBox}>
          <Palette
            colors={[
              ['Banimani Purple', '#6E3AAE'],
              ['Deep Violet', '#3E1F6A'],
              ['Lilac', '#B898D8', true],
              ['Ink', '#0A0A0A'],
              ['Paper', '#F8F8F8', true],
            ]}
          />
        </Reveal>
        <Reveal delay={120} className={s.type}>
          <span>Typography</span>
          <strong>Aa 가나</strong>
          <p>
            Primary Sans — Bold / Medium
            <br />
            국문 고딕 계열 — 로고 시그니처 대응
          </p>
        </Reveal>
      </div>
      <div className={s.gallery}>
        <Shot src={banimaniApp} alt="바니마니 앱 리뉴얼 화면" caption="App UI · 앱 리뉴얼" bg="#ede7f6" />
        <Shot src={sns} alt="바니마니 SNS 채널" caption="SNS · 브랜드 채널" bg="#ede7f6" delay={100} />
        <Shot src={banimaniOffline} alt="바니마니 X배너와 POP" caption="Offline · X배너 / POP" bg="#ede7f6" delay={200} />
      </div>
    </CaseSection>
  )
}

function Modeny() {
  return (
    <CaseSection id="modeny" theme="dark">
      <CaseHead
        n={2}
        tags={['BRANDING', 'B2B', 'PRODUCTION']}
        title="MODENY"
        sub="Corporate Identity for an IT Platform Developer"
        meta={[
          ['Role', '팀장 · 브랜딩 & 마케팅 디자인 총괄'],
          ['Scope', '로고 · 명함 · 회사소개서 · 리플렛 · SNS · 제안서'],
          ['Period', '2023.01 — 2023.04'],
          ['Client', '㈜모드니코퍼레이션 (In-house)'],
        ]}
      />
      <div className={cx(s.feature, s.featureModeny)}>
        <Shot src={modenyHero} alt="모드니 로고 목업" fit="cover" bg="#d8d8d8" className={s.featureImg} />
        <Reveal delay={120} className={s.concept}>
          <div>
            <h3>CONCEPT</h3>
            <blockquote>
              “Modern,
              <br />
              yet steady.”
            </blockquote>
            <p>IT·플랫폼 개발사의 신뢰감을 위해 컬러를 덜어낸 모노톤 시스템을 선택했습니다. 이니셜 M을 기울인 심볼과 넓은 자간의 워드마크로 ‘현대적이지만 흔들리지 않는’ 인상을 만들고, 명함부터 제안서까지 같은 그리드로 적용했습니다.</p>
          </div>
          <Palette
            className={s.paletteChips}
            colors={[
              ['Ink', '#0A0A0A'],
              ['Stone', '#D8D8D8', true],
              ['Ivory', '#F6F4EA', true],
            ]}
          />
        </Reveal>
      </div>
      <div className={cx(s.gallery, s.galleryWide)}>
        <Shot src={modenyPrint} alt="모드니 명함 · 리플렛 · 회사소개서" caption="Print · 명함 / 리플렛 / 회사소개서" bg="#1c1c20" />
        <Shot src={sns} alt="모드니 SNS 채널" caption="SNS · 브랜드 채널" bg="#1c1c20" delay={100} />
        <Shot src={modenyPromo} alt="모드니 이벤트 콘텐츠" caption="Promotion · 이벤트 콘텐츠" bg="#1c1c20" delay={200} />
      </div>
    </CaseSection>
  )
}

function Decks() {
  const decks = [
    [deckDfinite, 'Dfinite', '제조 AI 회사소개서'],
    [deckItai, 'IT × AI', '하네스 엔지니어링 보고서'],
    [deckNpo, 'Cloud AX', 'NPO 운영 혁신 제안'],
    [deckOm, 'O&M Strategy', '운영유지보수 전략 보고서'],
  ]
  return (
    <CaseSection id="decks" theme="light">
      <CaseHead
        n={3}
        tags={['B2B', 'BRAND COMMUNICATION']}
        title={
          <>
            Corporate
            <br />
            Decks
          </>
        }
        sub="Company Profiles, Proposals & Strategy Reports"
        meta={[
          ['Role', '기획 · 구성 · 디자인 총괄'],
          ['Scope', '회사소개서 · 제안 발표 · 전략 보고서'],
          ['Clients', '조선글로벌 · 디피니트 · IT/AI · 공공'],
          ['Format', 'PPT · PDF · 인쇄'],
        ]}
      />
      <div className={s.featured}>
        <Reveal variant="scale" className={s.deckMain}>
          <img src={deckJoseon} alt="조선글로벌 회사소개서 표지" loading="lazy" />
        </Reveal>
        <Reveal delay={120} className={s.featuredText}>
          <span>FEATURED — JOSEON GLOBAL</span>
          <h3>
            회사의 첫인상을
            <br />
            한 권으로 설계합니다.
          </h3>
          <p>회사소개서는 브랜드가 가장 길게 말하는 매체입니다. 기업의 톤에 맞춘 커버 아트워크, 목차 구조, 데이터 시각화 규칙을 정해 수십 장이 넘는 문서도 한 브랜드처럼 읽히게 만듭니다.</p>
        </Reveal>
      </div>
      <ul className={s.deckList}>
        {decks.map(([src, name, desc], i) => (
          <Reveal as="li" key={name} delay={i * 90}>
            <div className={s.deckThumb}>
              <img src={src} alt={`${name} ${desc} 표지`} loading="lazy" />
            </div>
            <p>
              <strong>{name}</strong>
              <span>{desc}</span>
            </p>
          </Reveal>
        ))}
      </ul>
    </CaseSection>
  )
}

function TeamMark() {
  return (
    <CaseSection id="mark" theme="dark">
      <CaseHead
        n={4}
        tags={['BRANDING', 'SYMBOL']}
        title="[/.] Mark"
        sub="A Text-free Symbol for a Design × Dev Team"
        meta={[
          ['Role', '심볼 디자인 · 아이덴티티'],
          ['Scope', '심볼 · 그리드 · 컬러 · 프로필 적용'],
          ['Use', '외주 플랫폼 팀 프로필'],
          ['Team', '기획·디자인 + 개발 2인'],
        ]}
      />
      <div className={s.marks}>
        <Reveal variant="scale" className={cx(s.markCard, s.markGrid)}>
          <img src={markDark} alt="[/.] 심볼 — 어두운 배경, 구성 그리드" width={300} height={180} />
          <span>PRIMARY — ON DARK / CONSTRUCTION GRID</span>
        </Reveal>
        <Reveal variant="scale" delay={100} className={cx(s.markCard, s.markLight)}>
          <img src={markLight} alt="[/.] 심볼 — 밝은 배경" width={220} height={132} />
          <span>ON LIGHT</span>
        </Reveal>
        <Reveal variant="scale" delay={200} className={cx(s.markCard, s.markAccent)}>
          <img src={markAccent} alt="[/.] 심볼 — 포인트 컬러 배경" width={220} height={132} />
          <span>ACCENT</span>
        </Reveal>
      </div>
      <div className={s.markInfo}>
        <Reveal className={s.markIdea}>
          <h3>Idea</h3>
          <p>대괄호 [ ]는 코드와 구조, 슬래시 /는 디자인의 방향, 점 .은 완성을 뜻합니다. 글자 없이도 ‘기획부터 개발까지 한 번에 끝내는 팀’이라는 메시지를 기호 세 개로 압축했습니다.</p>
        </Reveal>
        <Reveal delay={120} className={s.avatars}>
          <span className={s.av96}>
            <img src={avatar96} alt="" width={59.5} height={35.7} />
          </span>
          <span className={s.av64}>
            <img src={avatar64} alt="" width={39.7} height={23.8} />
          </span>
          <span className={s.av40}>
            <img src={avatar40} alt="" width={24.8} height={14.9} />
          </span>
          <p>
            <strong>Profile Avatar</strong>
            <span>96 · 64 · 40px 최소 크기 검증</span>
          </p>
        </Reveal>
      </div>
    </CaseSection>
  )
}

function Capabilities() {
  return (
    <section id="capabilities" className={s.capabilities}>
      <div className={s.inner}>
        <SecHead
          label="CAPABILITIES"
          title={
            <>
              What I <em>lead</em>.
            </>
          }
          desc={
            <>
              브랜드 전략부터 최종 납품까지,
              <br />
              디자이너이자 디렉터로서 전 과정을 리드합니다.
            </>
          }
        />
        <ol className={cx(s.steps, s.capSteps)}>
          {CAPABILITIES.map(([title, lines], i) => (
            <Reveal as="li" key={title} delay={i * 100}>
              <span className={s.num}>{pad(i + 1)}</span>
              <h3>{title}</h3>
              <p>
                {lines.map((l) => (
                  <span key={l}>{l}</span>
                ))}
              </p>
            </Reveal>
          ))}
        </ol>
        <div className={s.brands}>
          <BrandGrid />
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <footer id="contact" className={s.contact}>
      <div className={s.inner}>
        <div className={s.contactMain}>
          <h2 className={s.contactTitle}>
            <Reveal as="span" variant="clip" className={s.line}>
              <span>Let’s build</span>
            </Reveal>
            <Reveal as="span" variant="clip" delay={120} className={s.line}>
              <span>
                <em>your</em> brand.
              </span>
            </Reveal>
          </h2>
          <Reveal delay={240} className={s.contactCta}>
            <a href={`mailto:${CONTACT.email}`} className={s.email}>
              {CONTACT.email}
            </a>
            <KakaoContact className={s.cta}>브랜딩 프로젝트 문의 ↗</KakaoContact>
            <em>Branding · Production · B2B · B2C</em>
          </Reveal>
        </div>
        <div className={s.footBar}>
          <p>LIM JIHYE — Brand Designer / Design Lead</p>
          <p>© 2026 LIM JIHYE</p>
        </div>
      </div>
    </footer>
  )
}

function BrandingPage() {
  useReveal()
  return (
    <div className={s.page}>
      <Header />
      <main>
        <Hero />
        <CaseIndex />
        <Approach />
        <Scope />
        <Banimani />
        <Modeny />
        <Decks />
        <TeamMark />
        <Capabilities />
      </main>
      <Contact />
      <ScrollTop />
    </div>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrandingPage />
  </StrictMode>,
)
