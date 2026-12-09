// SiteI: NORU — 원목 가구 아틀리에 랜딩 (피그마 PJhUb3OEhhkABSvH9GvgqX · 25:2, Desktop 1440 기준 반응형)
import { useEffect, useState } from 'react'
import logo from './img/logo.svg'
import logoFooter from './img/logo-footer.svg'
import hero from './img/hero.jpg'
import chair from './img/chair.jpg'
import table from './img/table.jpg'
import sideboard from './img/sideboard.jpg'
import craft from './img/craft.jpg'
import './site.scss'

const NAV = [
  ['컬렉션', '#collection'],
  ['제작 과정', '#craft'],
  ['소재', '#material'],
  ['쇼룸', '#showroom'],
]

const PIECES = [
  { name: 'Sol Lounge Chair', no: 'No. 01', desc: '몸을 감싸는 낮은 등받이와 손으로 깎은 팔걸이.', spec: '월넛 · 부클레 패브릭', img: chair },
  { name: 'Dam Dining Table', no: 'No. 02', desc: '돌과 나무, 두 가지 무게가 만나는 원형 식탁.', spec: '트래버틴 · 스모크드 오크', img: table },
  { name: 'Gyeol Sideboard', no: 'No. 03', desc: '빛에 따라 달라지는 세로 결 문짝의 수납장.', spec: '월넛 · 무광 황동', img: sideboard },
]

const STEPS = [
  ['고르기', '결과 색이 고른 원목을 한 장씩 직접 고릅니다.'],
  ['짜맞추기', '못과 나사 없이 이음과 맞춤으로 결구합니다.'],
  ['마감하기', '천연 오일을 여러 번 먹여 손으로 닦아 냅니다.'],
]

const MATERIALS = [
  { name: 'Walnut', color: '#5a3d2b', desc: '깊은 갈색과 부드러운 결. 쓸수록 색이 맑아집니다.' },
  { name: 'Smoked Oak', color: '#6e5a45', desc: '훈연으로 색을 낸 오크. 단단하고 묵직합니다.' },
  { name: 'Travertine', color: '#cdbfa8', desc: '자연의 기공이 그대로 남은 석재 상판.' },
  { name: 'Bouclé', color: '#e6dfd0', desc: '고리 모양 실로 짠 포근한 질감의 패브릭.' },
]

const SHOWROOM = [
  ['위치', '[쇼룸 주소]'],
  ['운영', '[운영 요일 · 시간]'],
  ['문의', '[전화 · 이메일]'],
]

export function SiteI() {
  const [menu, setMenu] = useState(false)
  const [solid, setSolid] = useState(false)

  // 히어로를 지나면 투명 헤더에 배경을 깐다
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <div className="noru" id="top">
      <header className={['nav', solid && 'is-solid', menu && 'is-open'].filter(Boolean).join(' ')}>
        <div className="nav__in">
          <a className="nav__logo" href="#top" aria-label="NORU 홈">
            <img src={logo} alt="" width={117} height={30} />
          </a>
          <nav className="nav__links" aria-label="주요 메뉴">
            {NAV.map(([t, h]) => (
              <a key={t} href={h}>
                {t}
              </a>
            ))}
          </nav>
          <a className="nav__cta" href="#showroom">
            쇼룸 예약
          </a>
          <button className="burger" type="button" aria-label={menu ? '메뉴 닫기' : '메뉴 열기'} aria-expanded={menu} onClick={() => setMenu((v) => !v)}>
            <i />
            <i />
          </button>
        </div>
        <nav className="sheet" aria-label="모바일 메뉴" hidden={!menu}>
          {[...NAV, ['쇼룸 예약', '#showroom']].map(([t, h]) => (
            <a key={t} href={h} onClick={() => setMenu(false)}>
              {t}
            </a>
          ))}
        </nav>
      </header>

      <main>
        <section className="hero">
          <img className="hero__bg" src={hero} alt="" />
          <div className="wrap hero__txt">
            <p className="eyebrow">2027 COLLECTION — STILL</p>
            <h1>
              오래 머무는
              <br />
              자리를 만듭니다
            </h1>
            <p className="hero__lead">한 그루의 나무에서 한 점의 가구까지. 노루는 손으로 다듬은 원목 가구를 주문 제작합니다.</p>
            <div className="btns">
              <a className="btn btn--fill" href="#collection">
                컬렉션 보기
              </a>
              <a className="btn btn--line" href="#craft">
                제작 과정
              </a>
            </div>
          </div>
        </section>

        <section className="philo wrap">
          <p className="eyebrow">PHILOSOPHY</p>
          <p className="philo__txt">좋은 가구는 눈에 띄기보다 곁에 남습니다. 우리는 유행을 덜어내고 비례와 결, 손에 닿는 감촉만 남깁니다.</p>
        </section>

        <section className="collection wrap" id="collection">
          <div className="head">
            <div>
              <p className="eyebrow">COLLECTION</p>
              <h2>Still, 고요한 형태</h2>
            </div>
            <a className="more" href="#collection">
              전체 컬렉션 보기
            </a>
          </div>
          <ul className="pieces">
            {PIECES.map((p) => (
              <li key={p.name}>
                <a className="piece" href="#showroom">
                  <span className="piece__img">
                    <img src={p.img} alt={p.name} loading="lazy" />
                  </span>
                  <span className="piece__name">
                    <b>{p.name}</b>
                    <i>{p.no}</i>
                  </span>
                  <span className="piece__desc">{p.desc}</span>
                  <span className="piece__spec">{p.spec}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="craft" id="craft">
          <div className="wrap craft__in">
            <div className="craft__img">
              <img src={craft} alt="짜맞춤으로 결구한 월넛 상자 모서리와 끌" loading="lazy" />
            </div>
            <div>
              <p className="eyebrow">CRAFT</p>
              <h2>
                못 하나 없이,
                <br />
                나무와 나무로
              </h2>
              <p className="body">모든 가구는 전통 짜맞춤으로 결구합니다. 한 점이 완성되기까지 한 사람의 장인이 처음부터 끝까지 맡습니다.</p>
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
          </div>
        </section>

        <section className="material wrap" id="material">
          <p className="eyebrow">MATERIAL</p>
          <h2>시간이 지날수록 깊어지는 소재</h2>
          <ul className="mats">
            {MATERIALS.map((m) => (
              <li key={m.name}>
                <span className="mats__chip" style={{ background: m.color }} />
                <b>{m.name}</b>
                <p>{m.desc}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="showroom" id="showroom">
          <div className="wrap showroom__in">
            <div>
              <p className="eyebrow">SHOWROOM</p>
              <h2>
                직접 앉아 보고,
                <br />
                결을 만져 보세요
              </h2>
              <p className="body">쇼룸은 하루 네 팀만 예약제로 운영합니다. 공간과 쓰임에 맞춰 크기와 소재를 함께 정합니다.</p>
            </div>
            <div className="showroom__box">
              <dl>
                {SHOWROOM.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              <a className="btn btn--fill btn--block" href="#showroom">
                쇼룸 방문 예약하기
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap">
          <div className="foot__top">
            <div>
              <img src={logoFooter} alt="NORU" width={250} height={64} />
              <p className="eyebrow">HANDCRAFTED WOOD FURNITURE</p>
            </div>
            <nav aria-label="푸터 메뉴">
              {NAV.map(([t, h]) => (
                <a key={t} href={h}>
                  {t}
                </a>
              ))}
            </nav>
          </div>
          <p className="foot__copy">© NORU Atelier. Concept design by Lim Jihye.</p>
        </div>
      </footer>
    </div>
  )
}
