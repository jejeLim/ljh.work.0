import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import '@/styles/global.scss'
import { CAREER_YM } from '@/data/portfolio'
import { CursorDot, Footer } from './shared'
import { BRANDS, CAREER, STEPS, TOOLS, TOTAL_WORKS, WORK_TABS } from './data'
import { Gallery, Hero, Menu, Skills, cx, type NavItem } from './sections'
import stepPlan from '@/assets/renewal/icons/step-plan.svg'
import stepUiux from '@/assets/renewal/icons/step-uiux.svg'
import stepBrand from '@/assets/renewal/icons/step-brand.svg'
import stepWeb from '@/assets/renewal/icons/step-web.svg'
import s from './Renewal.module.scss'

const NAV: NavItem[] = [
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

function MainHero({ onMenu }: { onMenu: () => void }) {
  return (
    <Hero
      nav={NAV}
      onMenu={onMenu}
      title={
        <>
          기획부터 퍼블리싱까지
          <br />한 흐름으로 만듭니다
        </>
      }
      desc={
        <>
          2014년부터 웹 디자인과 퍼블리싱을 시작해
          <br />
          보안 솔루션, 공공기관, 플랫폼 서비스의 <span className={s.nowrap}>웹·앱 UX/UI를</span> 담당해 왔습니다.
        </>
      }
      name={
        <>
          LIM
          <br />
          JIHYE
        </>
      }
      role={
        <>
          UX/UI DESIGNER
          <br />& WEB PUBLISHER
        </>
      }
      stats={[
        { label: '경력', sub: 'years · since 2014', value: CAREER_YM.years },
        { label: '클라이언트 작업', sub: 'projects', value: TOTAL_WORKS, plus: true },
        { label: '함께한 브랜드', sub: 'brands', value: BRANDS.length },
        { label: '작업 분야', sub: 'work fields', value: WORK_TABS.length - 1 },
      ]}
    />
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

function MainSkills() {
  return (
    <Skills
      id="skills"
      title={
        <>
          Skill
          <br />& Tools
        </>
      }
      lead={
        <>
          기획부터 웹 퍼블리싱까지,
          <br />한 사람이 처음부터 끝까지
        </>
      }
      desc="디자인과 퍼블리싱을 함께 해온 경험을 바탕으로 개발자가 그대로 구현할 수 있는 화면을 만듭니다."
      steps={STEPS.map((st) => ({ ...st, icon: STEP_ICON[st.icon] }))}
      tools={TOOLS}
    />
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

function Renewal() {
  const [menuOpen, setMenuOpen] = useState(false)

  // 상세 페이지의 'WORKS 목록'(…/#works)으로 들어오면: 브라우저는 렌더 전에 앵커를 찾으므로 그린 뒤 직접 이동
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1))
    if (id) document.getElementById(id)?.scrollIntoView()
  }, [])

  return (
    <div className={s.page} id="top">
      <MainHero onMenu={() => setMenuOpen(true)} />
      <main>
        <Works />
        <MainSkills />
        <Career />
        <Team />
        <Brands />
      </main>
      <Footer />
      <CursorDot />
      <Menu nav={NAV} open={menuOpen} onClose={() => setMenuOpen(false)} />
    </div>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Renewal />
  </StrictMode>,
)