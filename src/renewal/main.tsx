import { StrictMode, useEffect, useRef, useState, type TouchEvent } from 'react'
import { createRoot } from 'react-dom/client'
import '@/styles/global.scss'
import { CAREER_YM, CONTACT } from '@/data/portfolio'
import { useScrolled } from '@/hooks/useScrolled'
import { useInView } from '@/hooks/useInView'
import { useCountUp } from '@/hooks/useCountUp'
import { KakaoContact } from '@/components/ui/KakaoContact/KakaoContact'
import { ContactButton, CursorDot, Footer, MAIL } from './shared'
import { BRANDS, CAREER, STEPS, TOOLS, TOTAL_WORKS, WORK_TABS, type WorkCard } from './data'
import heroSteel from '@/assets/renewal/fx/hero-steel.svg'
import heroViolet from '@/assets/renewal/fx/hero-violet.svg'
import heroPale from '@/assets/renewal/fx/hero-pale.svg'
import heroShadow from '@/assets/renewal/fx/hero-shadow.svg'
import heroShadow2 from '@/assets/renewal/fx/hero-shadow2.svg'
import heroSteelR from '@/assets/renewal/fx/hero-steel-r.svg'
import heroPaleR from '@/assets/renewal/fx/hero-pale-r.svg'
import skillViolet from '@/assets/renewal/fx/skill-violet.svg'
import skillLight from '@/assets/renewal/fx/skill-light.svg'
import skillDepth from '@/assets/renewal/fx/skill-depth.svg'
import skillGlow from '@/assets/renewal/fx/skill-glow.svg'
import skillGlowFar from '@/assets/renewal/fx/skill-glow-far.svg'
import skillDepthR from '@/assets/renewal/fx/skill-depth-r.svg'
import menuBg from '@/assets/renewal/fx/menu-bg.svg'
import stepPlan from '@/assets/renewal/icons/step-plan.svg'
import stepUiux from '@/assets/renewal/icons/step-uiux.svg'
import stepBrand from '@/assets/renewal/icons/step-brand.svg'
import stepWeb from '@/assets/renewal/icons/step-web.svg'
import menuOpen from '@/assets/renewal/icons/menu-open.svg'
import menuClose from '@/assets/renewal/icons/menu-close.svg'
import instagramDot from '@/assets/renewal/icons/instagram-dot.svg'
import kakaoDot from '@/assets/renewal/icons/kakao-dot.svg'
import s from './Renewal.module.scss'

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ')

const NAV = [
  { label: 'WORKS', menu: 'Works', href: '#works' },
  { label: 'SKILL & TOOLS', menu: 'Skill & Tools', href: '#skills' },
  { label: 'CAREER', menu: 'Career', href: '#career' },
  { label: 'WITH TEAM', menu: 'With Team', href: '#team' },
  { label: 'BRANDS', menu: 'Brands', href: '#brands' },
]
const STEP_ICON = { plan: stepPlan, uiux: stepUiux, brand: stepBrand, web: stepWeb }
const DEV_PORTFOLIO = './gongjiyeon/'
// PC 4열은 3줄(12개), 태블릿 2열은 6개까지 먼저 보여 주고 나머지는 '더 보기'
const LIMIT_PC = 12
const LIMIT_TABLET = 6
const THUMB_MAX = 8

function InstagramLink({ className }: { className?: string }) {
  return (
    <a className={cx(s.insta, className)} href={CONTACT.instagram} target="_blank" rel="noopener noreferrer">
      <img src={instagramDot} alt="" width={8} height={8} />
      INSTAGRAM ↗
    </a>
  )
}

function Stat({ label, sub, value, plus, start }: { label: string; sub: string; value: number; plus?: boolean; start: boolean }) {
  const n = useCountUp(value, start)
  return (
    <div className={s.stat}>
      <div>
        <p className={s.statLabel}>{label}</p>
        <p className={s.statSub}>{sub}</p>
      </div>
      <p className={s.statNum}>
        {n}
        {plus && <span>+</span>}
      </p>
    </div>
  )
}

function Hero({ onMenu }: { onMenu: () => void }) {
  const scrolled = useScrolled(40)
  const statsRef = useRef<HTMLDivElement>(null)
  const inView = useInView(statsRef, { threshold: 0.3 })
  return (
    <section className={s.hero}>
      <div className={s.heroFx} aria-hidden>
        <img src={heroSteel} alt="" className={cx(s.blob, s.hb1)} />
        <img src={heroViolet} alt="" className={cx(s.blob, s.hb2)} />
        <img src={heroPale} alt="" className={cx(s.blob, s.hb3)} />
        <img src={heroShadow} alt="" className={cx(s.blob, s.hb4)} />
        <img src={heroShadow2} alt="" className={cx(s.blob, s.hb5)} />
        <img src={heroSteelR} alt="" className={cx(s.blob, s.hb6)} />
        <img src={heroPaleR} alt="" className={cx(s.blob, s.hb7)} />
      </div>

      <div className={s.heroLeft}>
        <header className={cx(s.header, scrolled && s.headerScrolled)}>
          <a href="#top" className={s.logo}>
            Lim Jihye<span className={s.logoDot}>.</span>
          </a>
          <nav className={s.nav} aria-label="주요 메뉴">
            {NAV.map((n) => (
              <a key={n.href} href={n.href}>
                {n.label}
              </a>
            ))}
          </nav>
          <InstagramLink className={s.headerInsta} />
          <button type="button" className={s.menuBtn} onClick={onMenu} aria-label="메뉴 열기">
            <img src={menuOpen} alt="" width={24} height={24} />
          </button>
        </header>
        <div className={s.heroIntro}>
          <h1 className={s.heroTitle}>
            기획부터 퍼블리싱까지
            <br />한 흐름으로 만듭니다
          </h1>
          <p className={s.heroDesc}>
            2014년부터 웹 디자인과 퍼블리싱을 시작해
            <br />
            보안 솔루션, 공공기관, 플랫폼 서비스의 <span className={s.nowrap}>웹·앱 UX/UI를</span> 담당해 왔습니다.
          </p>
        </div>
        <div className={s.heroName}>
          <p className={s.bigName}>
            LIM
            <br />
            JIHYE
          </p>
          <p className={s.role}>
            UX/UI DESIGNER
            <br />& WEB PUBLISHER
          </p>
        </div>
      </div>

      <div className={s.heroRight} ref={statsRef}>
        <div className={s.contactRow}>
          <span>CONTACT</span>
          <InstagramLink />
        </div>
        <Stat label="경력" sub={`years · since 2014`} value={CAREER_YM.years} start={inView} />
        <Stat label="클라이언트 작업" sub="projects" value={TOTAL_WORKS} plus start={inView} />
        <Stat label="함께한 브랜드" sub="brands" value={BRANDS.length} start={inView} />
        <Stat label="작업 분야" sub="work fields" value={WORK_TABS.length - 1} start={inView} />
        <div className={s.ctaWrap}>
          <ContactButton className={s.cta} />
        </div>
      </div>
    </section>
  )
}

function Gallery({ cards }: { cards: WorkCard[] }) {
  const [index, setIndex] = useState(0)
  const touchX = useRef<number | null>(null)
  const card = cards[index]
  const go = (i: number) => setIndex(Math.max(0, Math.min(cards.length - 1, i)))
  const onTouchEnd = (e: TouchEvent) => {
    if (touchX.current === null) return
    const dx = e.changedTouches[0].clientX - touchX.current
    if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1))
    touchX.current = null
  }
  // +N 썸네일을 누르면 나머지 썸네일까지 모두 펼친다 (탭이 바뀌면 key로 초기화)
  const [showAll, setShowAll] = useState(false)
  const shown = showAll ? cards : cards.slice(0, THUMB_MAX)
  const more = showAll ? 0 : cards.length - THUMB_MAX

  return (
    <div className={s.gallery}>
      <div className={s.preview} onTouchStart={(e) => (touchX.current = e.touches[0].clientX)} onTouchEnd={onTouchEnd}>
        <img src={card.image} alt={card.title} style={card.top ? { objectPosition: 'top' } : undefined} />
        <button type="button" className={cx(s.swipe, s.swipePrev)} onClick={() => go(index - 1)} disabled={index === 0} aria-label="이전 작업">
        </button>
        <button type="button" className={s.swipe} onClick={() => go(index + 1)} disabled={index === cards.length - 1} aria-label="다음 작업">
        </button>
        <span className={s.count}>
          {index + 1} / {cards.length}
        </span>
      </div>
      <div className={s.cardText}>
        <p className={s.cardTitle}>{card.title}</p>
        <p className={s.cardTags}>{card.tags.map((t) => `#${t}`).join('  ')}</p>
      </div>
      <a href={card.href} className={s.detailBtn}>
        <span>자세히 보기</span>
        <span className={s.ctaArrow}>↗</span>
      </a>
      <div className={s.thumbs}>
        {shown.map((c, i) => {
          const isMore = i === THUMB_MAX - 1 && more > 0
          return (
            <button
              type="button"
              key={c.title + i}
              className={cx(s.thumb, i === index && s.thumbOn, isMore && s.thumbMore)}
              onClick={() => (isMore ? setShowAll(true) : go(i))}
              aria-label={isMore ? `나머지 ${more + 1}개 작업 더 보기` : c.title}
            >
              <img src={c.image} alt="" style={c.top ? { objectPosition: 'top' } : undefined} />
              {isMore && <span>+{more}</span>}
            </button>
          )
        })}
      </div>
    </div>
  )
}

function Works() {
  // ?tab=all|web|app|ppt… 로 탭을 구분 (없거나 모르는 값이면 전체)
  const [tabIndex, setTabIndex] = useState(() => {
    const i = WORK_TABS.findIndex((t) => t.id.toLowerCase() === new URLSearchParams(location.search).get('tab'))
    return Math.max(i, 0)
  })
  const [expanded, setExpanded] = useState(false)
  const tab = WORK_TABS[tabIndex]
  const total = tab.cards.length
  const select = (i: number) => {
    setTabIndex(i)
    setExpanded(false)
    const url = new URL(location.href)
    url.searchParams.set('tab', WORK_TABS[i].id.toLowerCase())
    history.replaceState(null, '', url)
  }

  return (
    <section className={s.works} id="works">
      <div className={s.worksHead}>
        <p className={s.worksCount}>
          CLIENT WORKS
          <br />
          <em>{TOTAL_WORKS}</em> PROJECTS
          <br />
          <em>{WORK_TABS.length - 1}</em> FIELDS
        </p>
        <p className={s.worksFields}>웹 · 앱 · PPT · 브랜딩 · POP</p>
      </div>
      <h2 className={s.display}>
        <span>WORKS</span>
      </h2>

      <div className={s.tabs} role="tablist" aria-label="작업 분야">
        {WORK_TABS.map((t, i) => (
          <button key={t.id} type="button" role="tab" aria-selected={i === tabIndex} className={cx(s.tab, i === tabIndex && s.tabOn)} onClick={() => select(i)}>
            {t.label}
            <span>{t.cards.length}</span>
          </button>
        ))}
      </div>

      <div className={s.catRow}>
        <h3 className={s.catTitle}>{tab.label}</h3>
        <p className={s.catCount}>{total} PROJECTS</p>
      </div>

      {/* 태블릿 이상: 카드 그리드 / 모바일: 큰 미리보기 + 썸네일 */}
      <ul className={cx(s.grid, expanded && s.gridAll)}>
        {tab.cards.map((c, i) => (
          <li key={c.title + i}>
            <a href={c.href} className={s.card}>
              <span className={s.cardImg}>
                <img src={c.image} alt="" loading="lazy" />
              </span>
              <span className={s.cardText}>
                <span className={s.cardTitle}>{c.title}</span>
                <span className={s.cardTags}>{c.tags.map((t) => `#${t}`).join('  ')}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      {!expanded && total > LIMIT_TABLET && (
        <div className={cx(s.moreWrap, total <= LIMIT_PC && s.tabletOnly)}>
          <button type="button" className={s.more} onClick={() => setExpanded(true)}>
            더 보기
            <em className={s.pcOnly}>+{total - LIMIT_PC}</em>
            <em className={s.tabletOnlyInline}>+{total - LIMIT_TABLET}</em>
          </button>
        </div>
      )}

      <Gallery key={tab.id} cards={tab.cards} />
    </section>
  )
}

function Skills() {
  const fillers = (TOOLS.length % 5 ? 5 - (TOOLS.length % 5) : 0) // 모바일 5열을 채우는 빈 칸 수 (PC 9열·태블릿 6열은 1칸)
  return (
    <section className={s.skills} id="skills">
      <div className={s.skillLeft}>
        <div className={s.skillFx} aria-hidden>
          <img src={skillViolet} alt="" className={cx(s.blob, s.sb1)} />
          <img src={skillLight} alt="" className={cx(s.blob, s.sb2)} />
          <img src={skillDepth} alt="" className={cx(s.blob, s.sb3)} />
        </div>
        <h2 className={s.skillTitle}>
          Skill
          <br />& Tools
        </h2>
        <div className={s.skillIntro}>
          <p className={s.skillLead}>
            기획부터 웹 퍼블리싱까지,
            <br />한 사람이 처음부터 끝까지
          </p>
          <p className={s.skillDesc}>디자인과 퍼블리싱을 함께 해온 경험을 바탕으로 개발자가 그대로 구현할 수 있는 화면을 만듭니다.</p>
        </div>
      </div>

      <div className={s.skillRight}>
        <div className={s.skillFx} aria-hidden>
          <img src={skillGlow} alt="" className={cx(s.blob, s.sg1)} />
          <img src={skillGlowFar} alt="" className={cx(s.blob, s.sg2)} />
          <img src={skillDepthR} alt="" className={cx(s.blob, s.sg3)} />
        </div>
        <ul className={s.steps}>
          {STEPS.map((st, i) => (
            <li key={st.title} className={s.step}>
              <div className={s.stepTop}>
                <img src={STEP_ICON[st.icon]} alt="" width={48} height={48} />
                <span>{String(i + 1).padStart(2, '0')}</span>
              </div>
              <div>
                <p className={s.stepTitle}>{st.title}</p>
                <p className={s.stepDesc}>{st.desc}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className={s.tools}>
          <p className={s.toolsLabel}>TOOLS</p>
          <ul className={s.toolGrid}>
            {TOOLS.map((t) => (
              <li key={t.name} className={s.tool}>
                <span className={s.toolIcon}>
                  <img src={t.icon} alt="" />
                </span>
                {t.name}
              </li>
            ))}
            {Array.from({ length: Math.max(1, fillers) }, (_, i) => (
              <li key={i} className={cx(s.tool, i > 0 && s.mobileOnlyCell)} aria-hidden />
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Career() {
  return (
    <section className={s.career} id="career">
      <div className={s.careerHead}>
        <span className={s.mark} />
        <span className={s.headAbout}>About career</span>
        <span className={s.headSince}>© 2014 —</span>
        <span>
          <span className={s.yearsNum}>{CAREER_YM.years}</span> years
        </span>
      </div>
      <div className={s.careerBody}>
        <div className={s.careerLeft}>
          <h2 className={s.careerTitle}>Career</h2>
          <div className={s.profile}>
            <p className={s.profileName}>
              임지혜 <em>Lim Jihye</em>
            </p>
            <p className={s.profileRole}>UX/UI Designer &amp; Web Publisher</p>
            <ul className={s.pills}>
              {['보안 솔루션', '공공기관', '플랫폼 서비스'].map((f) => (
                <li key={f} className={s.pill}>
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <ul className={s.careerList}>
          {CAREER.map((c) => (
            <li key={c.company} className={cx(c.current && s.current)}>
              <span>{c.company}</span>
              <span className={s.period}>{c.period}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Team() {
  return (
    <section className={s.team} id="team">
      <div className={s.teamInner}>
        <p className={s.teamLabel}>WITH TEAM</p>
        <div className={s.teamMid}>
          <div className={s.teamName}>
            <strong>공지연</strong>
            <span className={s.pill}>Frontend Developer</span>
            <span className={s.teamSince}>2016 —</span>
          </div>
          <p className={s.teamDesc}>2016년부터 보험·금융·헬스케어 서비스 화면을 React·Vue로 직접 구현해 왔습니다.</p>
        </div>
        <div className={s.teamRight}>
          <a className={s.devBtn} href={DEV_PORTFOLIO} target="_blank" rel="noopener noreferrer">
            개발자 포트폴리오 보기 ↗
          </a>
          <p className={s.process}>
            협력 Process<span>기획 → 디자인 → 퍼블리싱 → 검수 &amp; 업그레이드</span>
          </p>
        </div>
      </div>
    </section>
  )
}

function Brands() {
  const half = Math.ceil(BRANDS.length / 2)
  return (
    <section className={s.brands} id="brands">
      <h2 className={s.brandsTitle}>Brands</h2>
      <ul className={s.logoGrid}>
        {BRANDS.map((b) => (
          <li key={b.name} className={cx(s.logo_, b.dark && s.logoDark)}>
            <img src={b.src} alt={b.name} loading="lazy" />
          </li>
        ))}
      </ul>
      {/* 모바일: 2줄로 나눠 위·아래 줄이 반대 방향으로 흐르는 슬라이드. 같은 목록을 두 번 이어 붙여 끊김 없이 반복 */}
      <div className={s.logoMarquee} aria-hidden>
        {[BRANDS.slice(0, half), BRANDS.slice(half)].map((row, r) => (
          <div key={r} className={cx(s.marqueeRow, r === 1 && s.marqueeReverse)}>
            <ul className={s.marqueeTrack}>
              {[...row, ...row].map((b, i) => (
                <li key={b.name + i} className={cx(s.logo_, b.dark && s.logoDark)}>
                  <img src={b.src} alt="" loading="lazy" />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

function Menu({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return
    document.body.classList.add('is-locked')
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    // 모바일 메뉴는 767px 이하에서만 쓰므로, 화면이 넓어지면 닫는다 (bp-mo와 같은 값)
    const mq = window.matchMedia('(max-width: 767px)')
    const onWide = () => !mq.matches && onClose()
    mq.addEventListener('change', onWide)
    return () => {
      document.body.classList.remove('is-locked')
      window.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onWide)
    }
  }, [open, onClose])

  return (
    <div className={cx(s.menu, open && s.menuOpen)} role="dialog" aria-modal="true" aria-label="전체 메뉴" aria-hidden={!open} inert={!open}>
      <img src={menuBg} alt="" className={s.menuBg} />
      <div>
        <div className={s.menuHead}>
          <span className={s.logo}>
            Lim Jihye<span className={s.logoDot}>.</span>
          </span>
          <button type="button" className={s.menuBtn} onClick={onClose} aria-label="메뉴 닫기">
            <img src={menuClose} alt="" width={24} height={24} />
          </button>
        </div>
        <nav className={s.menuNav}>
          {NAV.map((n, i) => (
            <a key={n.href} href={n.href} onClick={onClose}>
              <span className={s.menuNum}>{String(i + 1).padStart(2, '0')}</span>
              <span className={cx(s.menuLabel, i === 0 && s.menuLabelItalic)}>{n.menu}</span>
              <span className={s.menuArrow}>→</span>
            </a>
          ))}
        </nav>
      </div>
      <div className={s.menuFoot}>
        <div className={s.menuInfo}>
          <div>
            <p className={s.menuMail}>{CONTACT.email}</p>
            <p className={s.menuRole}>UX/UI DESIGNER &amp; WEB PUBLISHER</p>
          </div>
          <InstagramLink className={s.instaLight} />
        </div>
        <a className={s.menuCta} href={MAIL}>
          <span>프로젝트 문의</span>
          <span className={s.ctaArrow}>↗</span>
        </a>
        <KakaoContact className={s.menuKakao}>
          <img src={kakaoDot} alt="" width={8} height={8} />
          카카오톡 친구추가
        </KakaoContact>
      </div>
    </div>
  )
}

function Renewal() {
  const [menuOpen, setMenuOpen] = useState(false)

  // 상세 페이지의 'WORKS 목록'(…/#works)으로 들어오면: 브라우저는 렌더 전에 앵커를 찾으므로 그린 뒤 직접 이동
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1))
    if (id) document.getElementById(id)?.scrollIntoView()
  }, [])

  return (
    <div className={s.page} id="top">
      <Hero onMenu={() => setMenuOpen(true)} />
      <main>
        <Works />
        <Skills />
        <Career />
        <Team />
        <Brands />
      </main>
      <Footer />
      <CursorDot />
      <Menu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </div>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Renewal />
  </StrictMode>,
)
