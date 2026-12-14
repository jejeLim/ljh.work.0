// 메인·상세 페이지가 함께 쓰는 공통 요소: 푸터, 화면 폭 변수(--vw)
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
