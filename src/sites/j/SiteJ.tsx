// SiteJ: SERA — 실크 원단 아틀리에 랜딩 (피그마 PJhUb3OEhhkABSvH9GvgqX · 27:2, Desktop 1440 기준 반응형)
import { useState, type FormEvent } from 'react'
import logo from './img/logo.svg'
import logoFooter from './img/logo-footer.svg'
import hero from './img/hero.jpg'
import plum from './img/plum.jpg'
import olive from './img/olive.jpg'
import black from './img/black.jpg'
import ivory from './img/ivory.jpg'
import loom from './img/loom.jpg'
import './site.scss'

const NAV = [
  ['원단', '#fabric'],
  ['컬러', '#colour'],
  ['직조', '#atelier'],
  ['관리', '#care'],
  ['스와치', '#swatch'],
]

const FEATURES = [
  ['Mulberry Silk', '뽕나무 누에의 생사만 씁니다'],
  ['Woven In-house', '실 꼬기부터 직조까지 한 공방에서'],
  ['Small-batch Dye', '소량씩 물들여 색을 맞춥니다'],
  ['Made to Order', '필요한 만큼만 주문 받아 짭니다'],
]

const FABRICS = [
  { en: 'Chiffon', kr: '시폰', desc: '가장 얇고 부드럽게 떨어지는 평직. 겹칠수록 색이 깊어집니다.', use: '스카프 · 드레스 겉감', img: plum },
  { en: 'Organza', kr: '오간자', desc: '빳빳하게 형태를 잡는 투명한 원단. 빛을 머금어 은은하게 빛납니다.', use: '볼륨 소매 · 베일 · 장식', img: olive },
  { en: 'Georgette', kr: '조젯', desc: '강하게 꼰 실로 짜 표면이 잔잔하고, 탄력 있게 흐릅니다.', use: '블라우스 · 이브닝 웨어', img: black },
  { en: 'Charmeuse', kr: '샤르뫼즈', desc: '한쪽 면에 깊은 광택이 도는 수자직. 묵직하게 몸을 따라 흐릅니다.', use: '슬립 드레스 · 안감 · 침구', img: ivory },
]

const COLOURS = [
  ['Aubergine', '가지색', '#4a2340'],
  ['Plum Smoke', '연자주', '#7a5c74'],
  ['Rosewood', '자단', '#7a3b4a'],
  ['Moss', '이끼', '#6f7446'],
  ['Olive Mist', '연올리브', '#a9a77c'],
  ['Dusk', '저녁 남색', '#3d4460'],
  ['Ink', '먹', '#1e1b1e'],
  ['Pearl', '진주', '#efe6d6'],
]

const FOR_WHOM = [
  ['패션 디자이너', '컬렉션의 무드에 맞춰 원단과 색을 함께 고릅니다. 시즌 전 샘플 원단부터 본 생산까지 같은 결로 공급합니다.', '시폰 · 조젯 · 샤르뫼즈'],
  ['웨딩 · 쿠튀르 아틀리에', '베일과 볼륨 소매처럼 형태가 중요한 자리에 맞는 원단을 제안합니다. 한 벌을 위한 소량 주문도 받습니다.', '오간자 · 샤르뫼즈'],
  ['인테리어 · 리빙', '빛이 비치는 커튼, 피부에 닿는 침구처럼 공간에서 쓰이는 실크를 폭과 길이에 맞춰 짭니다.', '오간자 · 샤르뫼즈'],
]

const STEPS = [
  ['고르기', '굵기가 고른 뽕나무 누에의 생사만 고릅니다.'],
  ['꼬기', '원단의 쓰임에 맞춰 실의 꼬임 수를 정합니다.'],
  ['짜기', '느린 속도로 짜 올이 상하지 않게 합니다.'],
  ['물들이기', '소량씩 염색해 색의 깊이를 맞춥니다.'],
]

const QUALITY = [
  ['Lustre', '광택', '실크의 윤기는 표면이 아니라 섬유 안에서 나옵니다. 각도에 따라 색이 달라 보이면 좋은 실크입니다.'],
  ['Drape', '드레이프', '손에서 놓았을 때 꺾이지 않고 물처럼 떨어지는지 봅니다.'],
  ['Hand', '감촉', '쥐었다 놓으면 서늘하다가 곧 체온을 닮아 갑니다.'],
  ['Weave', '조직', '빛에 비췄을 때 올 간격이 고르고 끊긴 곳이 없어야 합니다.'],
]

const CARE = [
  ['Wash', '세탁', '찬물에 중성세제를 풀어 가볍게 눌러 빱니다. 비비거나 비틀지 않습니다.'],
  ['Dry', '건조', '수건으로 물기를 눌러 낸 뒤 그늘에 뉘어 말립니다. 햇빛은 색을 바래게 합니다.'],
  ['Press', '다림질', '덜 마른 상태에서 낮은 온도로 안쪽 면을 다립니다.'],
  ['Store', '보관', '통풍이 되는 천 커버에 넣어 빛이 닿지 않는 곳에 둡니다.'],
]

// 시안에는 질문만 있어 답변은 컨셉에 맞춰 채움
const FAQ = [
  ['최소 주문 수량이 있나요?', '기본 원단은 1마부터 주문할 수 있습니다. 주문 염색은 색 하나당 10마부터 받습니다.'],
  ['원하는 색으로 염색할 수 있나요?', '천 조각이나 종이 견본을 보내 주시면 겹쳤을 때의 색을 기준으로 맞춰 염색합니다. 시험 염색 조각을 먼저 보내 드립니다.'],
  ['스와치 키트에는 무엇이 들어 있나요?', '시폰, 오간자, 조젯, 샤르뫼즈 네 가지 원단을 손바닥 크기로 자른 조각과 기본 색 여덟 가지 컬러 카드가 들어 있습니다.'],
  ['주문부터 받기까지 얼마나 걸리나요?', '기본 색은 주문 후 2주, 주문 염색은 시험 염색 확인 후 3~4주 정도 걸립니다.'],
]

export function SiteJ() {
  const [menu, setMenu] = useState(false)
  const [sent, setSent] = useState(false)
  const submit = (e: FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div className="sera" id="top">
      <header className="nav">
        <div className="nav__in">
          <a className="brand" href="#top" aria-label="SERA ATELIER 홈">
            <img src={logo} alt="" width={32} height={28} />
            <b>SERA</b>
            <span>ATELIER</span>
          </a>
          <nav className="nav__links" aria-label="주요 메뉴">
            {NAV.map(([t, h]) => (
              <a key={t} href={h}>
                {t}
              </a>
            ))}
          </nav>
          <a className="pill pill--line nav__cta" href="#swatch">
            스와치 신청
          </a>
          <button className="burger" type="button" aria-label={menu ? '메뉴 닫기' : '메뉴 열기'} aria-expanded={menu} onClick={() => setMenu((v) => !v)}>
            <i />
            <i />
          </button>
        </div>
        <nav className="sheet" aria-label="모바일 메뉴" hidden={!menu}>
          {[...NAV, ['스와치 신청', '#swatch']].map(([t, h]) => (
            <a key={t} href={h} onClick={() => setMenu(false)}>
              {t}
            </a>
          ))}
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="hero__txt">
            <p className="eyebrow">PURE MULBERRY SILK</p>
            <h1>
              Woven
              <br />
              from light
            </h1>
            <p className="hero__sub">빛으로 짠 듯 가볍고, 물처럼 흐르는 실크.</p>
            <p className="body hero__lead">세라는 한 올의 생사에서 한 필의 원단까지, 직접 짜고 염색한 실크를 디자이너와 아틀리에에 공급합니다.</p>
            <div className="btns">
              <a className="pill pill--fill" href="#fabric">
                원단 살펴보기
              </a>
              <a className="pill pill--line" href="#swatch">
                스와치 받아보기
              </a>
            </div>
          </div>
          <div className="hero__img">
            <img src={hero} alt="빛을 받으며 흩날리는 자주빛 실크 원단" />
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

        <section className="material wrap">
          <p className="eyebrow">THE MATERIAL</p>
          <p className="material__txt">실크는 겹칠수록 깊어집니다. 한 겹은 빛을 통과시키고, 두 겹은 색을 만들고, 세 겹은 그림자를 남깁니다.</p>
        </section>

        <section className="fabric wrap" id="fabric">
          <div className="head">
            <div>
              <p className="eyebrow">FABRIC</p>
              <h2 className="h2-en">네 가지 결, 네 가지 빛</h2>
            </div>
            <a className="more" href="#colour">
              전체 컬러 차트 보기
            </a>
          </div>
          <ul className="fabrics">
            {FABRICS.map((f) => (
              <li key={f.en}>
                <a className="fab" href="#swatch">
                  <span className="fab__img">
                    <img src={f.img} alt={`${f.kr} 실크 원단`} loading="lazy" />
                  </span>
                  <span className="fab__name">
                    <b>{f.en}</b>
                    <i>{f.kr}</i>
                  </span>
                  <span className="fab__desc">{f.desc}</span>
                  <span className="fab__use">{f.use}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="colour" id="colour">
          <div className="wrap colour__in">
            <div className="colour__img">
              <img src={olive} alt="겹쳐 흐르는 올리브색 오간자" loading="lazy" />
            </div>
            <div>
              <p className="eyebrow">COLOUR</p>
              <h2>
                한 겹과 세 겹이
                <br />
                다른 색이 됩니다
              </h2>
              <p className="body">세라의 색은 겹쳤을 때를 기준으로 조색합니다. 여덟 가지 기본 색 외에, 보내 주신 견본에 맞춘 주문 염색도 합니다.</p>
              <ul className="chips">
                {COLOURS.map(([en, kr, c]) => (
                  <li key={en}>
                    <span style={{ background: c }} />
                    <b>{en}</b>
                    <i>{kr}</i>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="whom wrap">
          <p className="eyebrow">FOR WHOM</p>
          <h2>
            옷이 되고, 예복이 되고,
            <br />
            공간이 됩니다
          </h2>
          <ol className="whom__list">
            {FOR_WHOM.map(([t, d, u], i) => (
              <li key={t}>
                <i>{String(i + 1).padStart(2, '0')}</i>
                <b>{t}</b>
                <p>{d}</p>
                <span>{u}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="atelier dark" id="atelier">
          <div className="wrap atelier__in">
            <div>
              <p className="eyebrow">ATELIER</p>
              <h2>
                실을 고르는 일부터
                <br />
                색을 입히는 일까지
              </h2>
              <p className="body">원사를 들여와 남이 짠 원단을 파는 대신, 세라는 실을 꼬고 짜고 물들이는 모든 과정을 한 공방 안에서 합니다.</p>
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
            <div className="atelier__img">
              <img src={loom} alt="베틀 위에서 짜이고 있는 자주빛 실크" loading="lazy" />
            </div>
          </div>
        </section>

        <section className="split wrap">
          <div>
            <p className="eyebrow">QUALITY</p>
            <h2>
              좋은 실크를
              <br />
              알아보는 법
            </h2>
          </div>
          <dl className="quality">
            {QUALITY.map(([en, kr, d]) => (
              <div key={en}>
                <dt>{en}</dt>
                <dd>
                  <b>{kr}</b>
                  <span>{d}</span>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="care dark" id="care">
          <div className="wrap">
            <div className="care__head">
              <div>
                <p className="eyebrow">CARE</p>
                <h2>오래 곁에 두는 법</h2>
              </div>
              <p className="body">실크는 까다롭기보다 섬세한 소재입니다. 네 가지만 지키면 십 년을 입습니다.</p>
            </div>
            <ul className="care__list">
              {CARE.map(([en, kr, d]) => (
                <li key={en}>
                  <i>{en}</i>
                  <b>{kr}</b>
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="split wrap">
          <div>
            <p className="eyebrow">QUESTIONS</p>
            <h2>
              주문 전에
              <br />
              자주 묻는 것들
            </h2>
          </div>
          <div className="faq">
            {FAQ.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="swatch" id="swatch">
          <div className="wrap swatch__in">
            <div>
              <p className="eyebrow">SWATCH</p>
              <h2>
                화면으로는 전해지지 않는
                <br />
                감촉이 있습니다
              </h2>
              <p className="body">네 가지 원단을 손바닥 크기로 잘라 보내 드립니다. 빛에 비춰 보고, 손으로 쥐어 보고 결정하세요.</p>
            </div>
            <form className="swatch__form" onSubmit={submit}>
              <label>
                이름 또는 브랜드명
                <input type="text" required autoComplete="organization" disabled={sent} />
              </label>
              <label>
                받으실 이메일
                <input type="email" required autoComplete="email" disabled={sent} />
              </label>
              <button className="pill pill--fill" type="submit" disabled={sent}>
                {sent ? '신청이 접수되었습니다' : '스와치 키트 신청하기'}
              </button>
              <p>[배송 기간 · 비용 안내]</p>
            </form>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap">
          <div className="foot__top">
            <div className="foot__logo" aria-label="SERA ATELIER — PURE SILK">
              <p>
                <span>PURE</span>
                <img src={logoFooter} alt="" width={64} height={56} />
                <span>SILK</span>
              </p>
              <b>SERA</b>
              <span>ATELIER</span>
            </div>
            <nav aria-label="푸터 메뉴">
              {NAV.map(([t, h]) => (
                <a key={t} href={h}>
                  {t}
                </a>
              ))}
            </nav>
          </div>
          <p className="foot__copy">© SERA Silk Atelier. Concept design by Lim Jihye. [주소 · 연락처]</p>
        </div>
      </footer>
    </div>
  )
}
