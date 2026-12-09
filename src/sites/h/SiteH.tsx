// SiteH: LITHE — 스털링 실버 주얼리 랜딩 (피그마 PJhUb3OEhhkABSvH9GvgqX · 23:2, Desktop 1440 기준 반응형)
import { useState, type FormEvent } from 'react'
import logo from './img/logo.svg'
import logoLight from './img/logo-light.svg'
import hero from './img/hero.jpg'
import ring from './img/ring.jpg'
import necklace from './img/necklace.jpg'
import earrings from './img/earrings.jpg'
import cuff from './img/cuff.jpg'
import neck from './img/neck.jpg'
import ear from './img/ear.jpg'
import bench from './img/bench.jpg'
import './site.scss'

const NAV = [
  ['컬렉션', '#collection'],
  ['착용', '#worn'],
  ['아틀리에', '#atelier'],
  ['관리', '#care'],
]

const FEATURES = [
  ['Sterling 925', '순도 92.5% 스털링 실버'],
  ['Hand-forged', '한 점씩 손으로 두드려 만듭니다'],
  ['Small batch', '컬렉션마다 소량만 제작'],
  ['Lifetime polish', '언제든 다시 광을 내 드립니다'],
]

const PIECES = [
  { name: 'Molten Ring', code: 'R — 01', desc: '녹은 은이 굳은 듯한 물결 형태의 반지.', img: ring },
  { name: 'Knot Necklace', code: 'N — 01', desc: '세 가닥을 엮은 매듭 펜던트와 가는 체인.', img: necklace },
  { name: 'Knot Hoops', code: 'E — 01', desc: '매듭이 후프를 따라 움직이는 귀걸이.', img: earrings },
  { name: 'Forge Cuff', code: 'B — 01', desc: '망치 자국을 그대로 남긴 넓은 커프.', img: cuff },
]

const STEPS = [
  ['자르기', '은판과 은선을 치수에 맞게 자릅니다.'],
  ['달구기', '불로 달궈 은을 무르게 만듭니다.'],
  ['두드리기', '망치로 형태와 표면의 결을 만듭니다.'],
  ['닦기', '손으로 문질러 원하는 만큼만 광을 냅니다.'],
]

const CARE = [
  ['Wear', '자주 착용할수록 덜 변색됩니다.'],
  ['Clean', '은 전용 천으로 가볍게 문질러 닦습니다.'],
  ['Store', '지퍼백에 넣어 공기와 닿지 않게 보관합니다.'],
  ['Avoid', '온천, 수영장, 표백제는 피해 주세요.'],
]

// 시안에는 질문만 있어 답변은 컨셉에 맞춰 채움
const FAQ = [
  ['반지 사이즈는 어떻게 고르나요?', '평소 끼는 반지의 안쪽 지름을 재어 주시거나, 무료 링 게이지를 신청해 손가락에 맞춰 보세요.'],
  ['주문 후 받기까지 얼마나 걸리나요?', '한 점씩 손으로 만들기 때문에 주문 후 7~14일 정도 걸립니다. 제작이 끝나면 바로 발송 안내를 드립니다.'],
  ['변색되면 어떻게 하나요?', '은 전용 천으로 문지르면 대부분 돌아옵니다. 깊게 변색된 경우 아틀리에로 보내 주시면 평생 무료로 광을 내 드립니다.'],
  ['선물 포장이 되나요?', '모든 주얼리는 리넨 파우치와 상자에 담겨 갑니다. 원하시면 손글씨 카드도 함께 넣어 드립니다.'],
]

function Logo({ light }: { light?: boolean }) {
  return (
    <a className={light ? 'logo logo--foot' : 'logo'} href="#top" aria-label="LITHE 홈">
      <img src={light ? logoLight : logo} alt="" width={30} height={30} />
      <span>LITHE</span>
    </a>
  )
}

export function SiteH() {
  const [menu, setMenu] = useState(false)
  const [sent, setSent] = useState(false)
  const close = () => setMenu(false)
  const submit = (e: FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div className="lithe" id="top">
      <header className="nav">
        <nav className="nav__l" aria-label="주요 메뉴">
          {NAV.map(([t, h]) => (
            <a key={t} href={h}>
              {t}
            </a>
          ))}
        </nav>
        <Logo />
        <div className="nav__r">
          <a href="#journal">저널</a>
          <a href="#letter">장바구니 (0)</a>
        </div>
        <button className="burger" type="button" aria-label={menu ? '메뉴 닫기' : '메뉴 열기'} aria-expanded={menu} onClick={() => setMenu((v) => !v)}>
          <i />
          <i />
        </button>
      </header>
      <div className={menu ? 'sheet is-open' : 'sheet'} hidden={!menu}>
        {[...NAV, ['저널', '#journal'], ['장바구니 (0)', '#letter']].map(([t, h]) => (
          <a key={t} href={h} onClick={close}>
            {t}
          </a>
        ))}
      </div>

      <main>
        <section className="hero">
          <div className="hero__txt">
            <p className="eyebrow">Sterling silver 925 — Collection 04</p>
            <h1>
              Light
              <br />
              leaves
              <br />a mark
            </h1>
            <p className="hero__lead">빛이 닿은 자리에 남는 형태. 손으로 두드리고 녹여 만든 스털링 실버 주얼리.</p>
            <div className="btns">
              <a className="btn btn--fill" href="#collection">
                컬렉션 보기
              </a>
              <a className="btn btn--line" href="#atelier">
                만드는 과정
              </a>
            </div>
          </div>
          <div className="hero__img">
            <img src={hero} alt="햇빛과 그림자가 드리운 돌 위, 실버 반지 세 개를 낀 손" />
          </div>
        </section>

        <ul className="features">
          {FEATURES.map(([k, v]) => (
            <li key={k}>
              <b>{k}</b>
              <span>{v}</span>
            </li>
          ))}
        </ul>

        <section className="about wrap">
          <p className="eyebrow">About</p>
          <p className="about__txt">완벽하게 매끈한 은은 없습니다. 망치 자국과 녹아 흐른 결, 그 위에 맺히는 빛까지가 한 점의 주얼리라고 생각합니다.</p>
        </section>

        <section className="collection wrap" id="collection">
          <div className="head">
            <h2>
              Collection 04
              <br />
              <span>Shadow Study</span>
            </h2>
            <a className="more" href="#collection">
              전체 컬렉션 보기
            </a>
          </div>
          <ul className="pieces">
            {PIECES.map((p) => (
              <li key={p.name}>
                <a href="#collection" className="piece">
                  <span className="piece__img">
                    <img src={p.img} alt={p.name} loading="lazy" />
                  </span>
                  <span className="piece__name">
                    <b>{p.name}</b>
                    <i>{p.code}</i>
                  </span>
                  <span className="piece__desc">{p.desc}</span>
                  <span className="piece__price">[가격]</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="worn" id="worn">
          <div className="wrap">
            <div className="worn__head">
              <h2>
                Worn, not
                <br />
                displayed
              </h2>
              <p>진열장보다 피부 위에서 더 좋은 주얼리. 매일 끼고 자고 씻어도 되는 두께와 무게로 만듭니다.</p>
            </div>
            <div className="worn__figs">
              <figure>
                <img src={neck} alt="흰 셔츠 위에 걸친 가는 체인의 사각 펜던트 목걸이" loading="lazy" />
                <figcaption>
                  Plane Necklace<i>N — 02</i>
                </figcaption>
              </figure>
              <figure className="worn__ear">
                <img src={ear} alt="귀에 착용한 매듭 후프 귀걸이와 이어 커프" loading="lazy" />
                <figcaption>
                  Knot Hoops · Line Cuff<i>E — 01</i>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="atelier wrap" id="atelier">
          <div className="atelier__img">
            <img src={bench} alt="작업대 위에서 망치로 은 반지를 두드리는 손" loading="lazy" />
          </div>
          <div className="atelier__txt">
            <p className="eyebrow">Atelier</p>
            <h2>
              Made by hand,
              <br />
              one at a time
            </h2>
            <p className="body">틀에 부어 찍어내지 않습니다. 은판을 자르고, 불로 달구고, 망치로 두드려 한 점씩 만듭니다. 그래서 같은 반지도 자국이 조금씩 다릅니다.</p>
            <ol className="steps">
              {STEPS.map(([t, d], i) => (
                <li key={t}>
                  <i>{String(i + 1).padStart(2, '0')}</i>
                  <div>
                    <b>{t}</b>
                    <span>{d}</span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="care" id="care">
          <div className="wrap care__in">
            <div className="care__txt">
              <p className="eyebrow">Material &amp; care</p>
              <h2>
                Silver changes
                <br />
                with you
              </h2>
              <p className="body">은은 공기와 닿으며 조금씩 어두워집니다. 흠이 아니라 시간이 남긴 색입니다. 다시 밝히고 싶을 때는 이렇게 하세요.</p>
              <dl className="care__grid">
                {CARE.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="care__img">
              <img src={cuff} alt="콘크리트 받침 위에 놓인 망치 자국의 실버 커프" loading="lazy" />
            </div>
          </div>
        </section>

        <section className="faq wrap" id="journal">
          <div>
            <p className="eyebrow">Questions</p>
            <h2>
              Before
              <br />
              you order
            </h2>
          </div>
          <div className="faq__list">
            {FAQ.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="foot" id="letter">
        <div className="wrap letter">
          <div>
            <p className="eyebrow">Letter</p>
            <h2>
              New pieces,
              <br />
              first to you
            </h2>
            <p className="body">새 컬렉션은 소량만 만듭니다. 공개 전에 편지로 먼저 알려 드립니다.</p>
          </div>
          <form className="letter__form" onSubmit={submit}>
            <label>
              이메일
              <input type="email" required autoComplete="email" disabled={sent} />
            </label>
            <button type="submit" disabled={sent}>
              {sent ? '신청되었습니다' : '편지 받기'}
            </button>
          </form>
        </div>
        <div className="foot__bar">
          <Logo light />
          <nav aria-label="푸터 메뉴">
            <a href="#collection">컬렉션</a>
            <a href="#atelier">아틀리에</a>
            <a href="#care">관리</a>
            <a href="#journal">자주 묻는 질문</a>
          </nav>
          <p>© LITHE Silver. Concept design by Lim Jihye. [주소 · 연락처]</p>
        </div>
      </footer>
    </div>
  )
}
