// 리뉴얼 메인과 PPT 페이지가 같이 쓰는 섹션 (Hero · Gallery · Skill & Tools · 모바일 메뉴). 내용은 props로 받는다.
import { useEffect, useRef, useState, type ReactNode, type TouchEvent } from 'react'
import { CONTACT } from '@/data/portfolio'
import { useScrolled } from '@/hooks/useScrolled'
import { useInView } from '@/hooks/useInView'
import { useCountUp } from '@/hooks/useCountUp'
import { KakaoContact } from '@/components/ui/KakaoContact/KakaoContact'
import { ContactButton, MAIL } from './shared'
import type { WorkCard } from './data'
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
import menuOpen from '@/assets/renewal/icons/menu-open.svg'
import menuClose from '@/assets/renewal/icons/menu-close.svg'
import instagramDot from '@/assets/renewal/icons/instagram-dot.svg'
import kakaoDot from '@/assets/renewal/icons/kakao-dot.svg'
import s from './Renewal.module.scss'

export const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ')

export interface NavItem {
  label: string
  /** 모바일 메뉴에 쓰는 이름 */
  menu: string
  href: string
}

const THUMB_MAX = 8

export function InstagramLink({ className }: { className?: string }) {
  return (
    <a className={cx(s.insta, className)} href={CONTACT.instagram} target="_blank" rel="noopener noreferrer">
      <img src={instagramDot} alt="" width={8} height={8} />
      INSTAGRAM ↗
    </a>
  )
}

export interface StatItem {
  label: string
  sub: string
  /** 숫자면 0부터 올라가고, 문자열(예: 16:9)이면 그대로 */
  value: number | string
  plus?: boolean
}

function Stat({ label, sub, value, plus, start }: StatItem & { start: boolean }) {
  const n = useCountUp(typeof value === 'number' ? value : 0, start)
  return (
    <div className={s.stat}>
      <div>
        <p className={s.statLabel}>{label}</p>
        <p className={s.statSub}>{sub}</p>
      </div>
      <p className={s.statNum}>
        {typeof value === 'number' ? n : value}
        {plus && <span>+</span>}
      </p>
    </div>
  )
}

export function Hero(p: {
  nav: NavItem[]
  onMenu: () => void
  title: ReactNode
  desc: ReactNode
  name: ReactNode
  role: ReactNode
  stats: StatItem[]
  /** 페이지별로 글자 크기 등을 덮어쓸 클래스 */
  classes?: { title?: string; desc?: string; name?: string }
}) {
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
            {p.nav.map((n) => (
              <a key={n.href} href={n.href}>
                {n.label}
              </a>
            ))}
          </nav>
          <InstagramLink className={s.headerInsta} />
          <button type="button" className={s.menuBtn} onClick={p.onMenu} aria-label="메뉴 열기">
            <img src={menuOpen} alt="" width={24} height={24} />
          </button>
        </header>
        <div className={s.heroIntro}>
          <h1 className={cx(s.heroTitle, p.classes?.title)}>{p.title}</h1>
          <p className={cx(s.heroDesc, p.classes?.desc)}>{p.desc}</p>
        </div>
        <div className={s.heroName}>
          <p className={cx(s.bigName, p.classes?.name)}>{p.name}</p>
          <p className={s.role}>{p.role}</p>
        </div>
      </div>

      <div className={s.heroRight} ref={statsRef}>
        <div className={s.contactRow}>
          <span>CONTACT</span>
          <InstagramLink />
        </div>
        {p.stats.map((st) => (
          <Stat key={st.label} {...st} start={inView} />
        ))}
        <div className={s.ctaWrap}>
          <ContactButton className={s.cta} />
        </div>
      </div>
    </section>
  )
}

export function Gallery({ cards }: { cards: WorkCard[] }) {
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

export function Skills(p: {
  id: string
  title: ReactNode
  lead: ReactNode
  desc: ReactNode
  steps: { icon: string; title: string; desc: string }[]
  tools: { name: string; icon: string }[]
}) {
  const fillers = p.tools.length % 5 ? 5 - (p.tools.length % 5) : 0 // 모바일 5열을 채우는 빈 칸 수 (PC 9열·태블릿 6열은 1칸)
  return (
    <section className={s.skills} id={p.id}>
      <div className={s.skillLeft}>
        <div className={s.skillFx} aria-hidden>
          <img src={skillViolet} alt="" className={cx(s.blob, s.sb1)} />
          <img src={skillLight} alt="" className={cx(s.blob, s.sb2)} />
          <img src={skillDepth} alt="" className={cx(s.blob, s.sb3)} />
        </div>
        <h2 className={s.skillTitle}>{p.title}</h2>
        <div className={s.skillIntro}>
          <p className={s.skillLead}>{p.lead}</p>
          <p className={s.skillDesc}>{p.desc}</p>
        </div>
      </div>

      <div className={s.skillRight}>
        <div className={s.skillFx} aria-hidden>
          <img src={skillGlow} alt="" className={cx(s.blob, s.sg1)} />
          <img src={skillGlowFar} alt="" className={cx(s.blob, s.sg2)} />
          <img src={skillDepthR} alt="" className={cx(s.blob, s.sg3)} />
        </div>
        <ul className={s.steps}>
          {p.steps.map((st, i) => (
            <li key={st.title} className={s.step}>
              <div className={s.stepTop}>
                <img src={st.icon} alt="" width={48} height={48} />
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
            {p.tools.map((t) => (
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

export function Menu({ nav, open, onClose }: { nav: NavItem[]; open: boolean; onClose: () => void }) {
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
          {nav.map((n, i) => (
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
