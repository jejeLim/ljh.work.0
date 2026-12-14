// 메인·상세 페이지가 함께 쓰는 공통 요소: 푸터, 화면 폭 변수(--vw)
import { useEffect, useRef } from 'react'
import { CONTACT } from '@/data/portfolio'
import { KakaoContact } from '@/components/ui/KakaoContact/KakaoContact'
import { ScrollTop } from '@/components/ui/ScrollTop/ScrollTop'
import kakaoDot from '@/assets/renewal/icons/kakao-dot.svg'
import s from './Renewal.module.scss'

export const MAIL = `mailto:${CONTACT.email}`
const TEL = CONTACT.mobile.replace(/\s/g, '-')

// 100vw는 세로 스크롤바 폭까지 포함하므로, 실제 콘텐츠 폭을 --vw로 넘겨 비례 크기(--u)의 기준으로 쓴다
const html = document.documentElement
new ResizeObserver(() => html.style.setProperty('--vw', `${html.clientWidth}px`)).observe(html)

/** compact: 상세 페이지용 — 위 여백을 넓히고 CONTACT 글자를 작게 (Figma Detail 시안) */
export function Footer({ compact }: { compact?: boolean }) {
  return (
    <footer className={compact ? `${s.footer} ${s.footerCompact}` : s.footer} id="contact">
      <div className={s.footTop}>
        <p className={s.footTitle}>
          프로젝트
          <br />
          문의하기
        </p>
        <div className={s.footContact}>
          <a href={MAIL} className={s.footMail}>
            {CONTACT.email}
          </a>
          <a href={`tel:${TEL}`} className={s.footTel}>
            T. {TEL}
          </a>
        </div>
        <KakaoContact className={s.kakaoBtn}>
          <img src={kakaoDot} alt="" width={11} height={11} />
          카카오톡&nbsp;&nbsp;{CONTACT.kakao}&nbsp;&nbsp;&nbsp;친구추가 ↗
        </KakaoContact>
      </div>
      <p className={s.footDisplay} aria-hidden>
        <span>CONTACT</span>
      </p>
      <div className={s.footBar}>
        <span>© 2026 LIM JIHYE</span>
        <span>UX/UI DESIGNER &amp; WEB PUBLISHER · SINCE 2014</span>
      </div>
      {/* 기존 사이트의 맨 위로 버튼 재사용: 메인·상세 모든 리뉴얼 페이지 오른쪽 하단 */}
      <ScrollTop />
    </footer>
  )
}

/** 맨 위 '프로젝트 문의' 버튼: 푸터의 카카오톡 버튼과 같은 연락 창(카카오톡 ID · 이메일 · 전화)을 연다 */
export function ContactButton({ className }: { className?: string }) {
  return (
    <KakaoContact plain className={`${s.contactBtn} ${className ?? ''}`}>
      <span>프로젝트 문의</span>
      <span className={s.ctaArrow}>↗</span>
    </KakaoContact>
  )
}

// 마우스 화살표 오른쪽 아래를 따라다니는 보라색 점 (파비콘의 점). 터치 기기는 CSS에서 숨긴다
export function CursorDot() {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const el = ref.current!
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      // transform이 아니라 translate: 클릭 때 scale 애니메이션이 점 자리를 기준으로 줄어들게
      el.style.translate = `${e.clientX}px ${e.clientY}px`
      el.style.opacity = '1'
    }
    const hide = () => (el.style.opacity = '0')
    // 클릭하면 점 자리에서 pop! — 고리 하나 + 사방으로 튀는 작은 점 8개
    const pop = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
      const burst = document.createElement('span')
      burst.className = s.cursorPop
      burst.style.translate = `${e.clientX}px ${e.clientY}px`
      burst.innerHTML = '<i></i>'.repeat(8)
      document.body.append(burst)
      setTimeout(() => burst.remove(), 600)
      el.animate([{ scale: 1 }, { scale: 0.4 }, { scale: 1 }], { duration: 350, easing: 'ease-out' })
    }
    addEventListener('pointermove', move)
    addEventListener('pointerdown', pop)
    document.documentElement.addEventListener('mouseleave', hide)
    return () => {
      removeEventListener('pointermove', move)
      removeEventListener('pointerdown', pop)
      document.documentElement.removeEventListener('mouseleave', hide)
    }
  }, [])
  return <span ref={ref} className={s.cursorDot} aria-hidden="true" />
}
