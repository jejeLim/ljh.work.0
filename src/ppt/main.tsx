// PPT 의뢰자에게 보내는 페이지 (Figma: 3차 · PPT 페이지 — PC 1920 · Tablet 768 · Mobile 390)
// Hero · Skill & Tools · 푸터는 리뉴얼 메인과 같은 섹션을 내용만 바꿔 쓴다.
import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import '@/styles/global.scss'
import { PROJECTS, type ProjectItem } from '@/data/portfolio'
import { Lightbox, type LightboxImage } from '@/components/ui/Lightbox/Lightbox'
import { CursorDot, Footer } from '@/renewal/shared'
import { Gallery, Hero, Menu, Skills, cx, type NavItem } from '@/renewal/sections'
import { toolIcons } from '@/renewal/detail/ProjectDetail'
import type { WorkCard } from '@/renewal/data'
import stepDraft from '@/assets/renewal/icons/step-draft.svg'
import stepSystem from '@/assets/renewal/icons/step-system.svg'
import stepMass from '@/assets/renewal/icons/step-mass.svg'
import stepDeliver from '@/assets/renewal/icons/step-deliver.svg'
import r from '@/renewal/Renewal.module.scss'
import s from './Ppt.module.scss'

const NAV: NavItem[] = [
  { label: '← MAIN', menu: 'Main', href: '../' },
  { label: 'PROCESS', menu: 'Process', href: '#process' },
  { label: 'DECKS', menu: 'Decks', href: '#decks' },
]

// 하네스 엔지니어링 보고서는 메인 데이터에 2장뿐이라, 리뉴얼 상세의 23장 전체를 쓴다
const harnessPages = Object.entries(import.meta.glob<string>('../assets/renewal/detail/ppt-harness/slide-*.jpg', { eager: true, import: 'default' }))
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, src]) => src)

const TAGS = [
  ['회사소개서', '브랜드', '세리프'],
  ['회사소개서', '산업AI', '3D키비주얼'],
  ['제안발표', 'AX', '다크커버'],
  ['기획보고서', '체크리스트', '구조화'],
  ['전략보고서', 'AIOps', '여백'],
]

const decks = PROJECTS.find((p) => p.id === 'ppt')!
  .items.filter((it) => it.pages)
  .map((it, i) => ({ ...it, pages: i === 3 ? harnessPages : it.pages!, tags: TAGS[i] }))
type Deck = ProjectItem & { pages: string[]; tags: string[] }

const totalPages = decks.reduce((n, d) => n + d.pages.length, 0)
const pad = (n: number) => String(n).padStart(2, '0')
// PC 오른쪽 썸네일은 표지를 뺀 2~9쪽(2열 × 4줄), 나머지는 '+ N pages'. 태블릿·모바일은 전체를 가로로 넘긴다
const THUMBS_PC = 8

type View = { images: LightboxImage[]; index: number }

function DeckSection({ deck, n, onZoom }: { deck: Deck; n: number; onZoom: (v: View) => void }) {
  const [cur, setCur] = useState(0)
  const images = deck.pages.map((src, i) => ({ src, alt: `${deck.title} ${i + 1}`, caption: deck.title }))
  const total = images.length
  const go = (dir: 1 | -1) => setCur((i) => (i + dir + total) % total)
  const [meta, desc] = (deck.sub ?? '').split(' — ')
  const counter = `${pad(cur + 1)} / ${pad(total)}`

  return (
    <section id={n === 0 ? 'decks' : undefined} className={cx(s.deck, n % 2 === 1 && s.dark)}>
      <div id={`deck-${pad(n + 1)}`} className={s.head}>
        <div>
          <p className={s.num}>{pad(n + 1)}</p>
          <h2 className={s.title}>{deck.title}</h2>
          <p className={s.meta}>{meta}</p>
        </div>
        <div>
          <p className={s.desc}>{desc}</p>
          <p className={s.tags}>{deck.tags.map((t) => `#${t}`).join('  ')}</p>
        </div>
      </div>

      <div className={s.body}>
        <div className={s.viewer}>
          <button type="button" className={s.slide} onClick={() => onZoom({ images, index: cur })} aria-label={`${deck.title} ${cur + 1}페이지 크게 보기`}>
            <img src={images[cur].src} alt={images[cur].alt} loading={n === 0 ? 'eager' : 'lazy'} />
            <span className={s.zoom} aria-hidden>
              ⤢
            </span>
            <span className={s.badge}>
              {cur + 1} / {total}
            </span>
          </button>
          {/* 태블릿·모바일: 화면 위 동그란 화살표 */}
          <button type="button" className={cx(s.overlayArrow, s.overlayPrev)} onClick={() => go(-1)} aria-label="이전 페이지">
            ‹
          </button>
          <button type="button" className={s.overlayArrow} onClick={() => go(1)} aria-label="다음 페이지">
            ›
          </button>
          <div className={s.controls}>
            <span>{counter}</span>
            <span className={s.arrows}>
              <button type="button" onClick={() => go(-1)} aria-label="이전 페이지">
                ‹
              </button>
              <button type="button" onClick={() => go(1)} aria-label="다음 페이지">
                ›
              </button>
            </span>
          </div>
        </div>

        <div className={s.side}>
          <ul className={s.thumbs}>
            {images.map((img, i) => (
              <li key={img.src} className={i > THUMBS_PC ? s.thumbExtra : undefined}>
                <button type="button" className={cx(s.thumb, cur === i && s.thumbOn)} onClick={() => setCur(i)} aria-label={`${i + 1}페이지`} aria-current={cur === i}>
                  <img src={img.src} alt="" loading="lazy" />
                </button>
              </li>
            ))}
          </ul>
          {total - 1 > THUMBS_PC && (
            <button type="button" className={s.morePages} onClick={() => onZoom({ images, index: THUMBS_PC + 1 })}>
              + {total - 1 - THUMBS_PC} pages
            </button>
          )}
        </div>
      </div>
    </section>
  )
}

function PptPage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [view, setView] = useState<View | null>(null)
  const cards: WorkCard[] = decks.map((d, i) => ({ title: d.title, tags: d.tags, image: d.pages[0], href: `#deck-${pad(i + 1)}` }))

  return (
    <div className={cx(r.page, s.ppt)} id="top">
      <Hero
        classes={{ title: s.heroTitle, desc: s.heroDesc, name: s.bigName }}
        nav={NAV}
        onMenu={() => setMenuOpen(true)}
        title={
          <>
            AI × Figma로 많은 페이지를
            <br />
            일관된 품질로 만듭니다
          </>
        }
        desc={
          <>
            제안서 · 보고서 · 회사소개서 · 이러닝 디자인. <span className={s.pcOnly}>소개한 작업 외에도 다수의 PPT를 디자인했으나, 이러닝·국가 프로젝트 등 </span>
            고객사 보안 정책상 공개가 어려운 작업은 포함하지 않았습니다.
          </>
        }
        name={
          <>
            Presentation
            <br />
            Design
          </>
        }
        role={
          <>
            PPT DESIGN
            <br />& DOCUMENT
          </>
        }
        stats={[
          { label: '공개 작업', sub: 'decks', value: decks.length },
          { label: '공개 페이지', sub: 'pages', value: totalPages },
          { label: '슬라이드 비율', sub: 'ratio', value: '16:9' },
          { label: '문서 유형', sub: 'document types', value: 4 },
        ]}
      />

      <main>
        <section className={cx(r.works, s.works)}>
          <div className={s.worksHead}>
            <h2 className={r.catTitle}>All</h2>
            <p className={s.worksCount}>{decks.length} DECKS</p>
          </div>
          <ul className={cx(r.grid, s.grid)}>
            {cards.map((c) => (
              <li key={c.title}>
                <a href={c.href} className={r.card}>
                  <span className={r.cardImg}>
                    <img src={c.image} alt="" loading="lazy" />
                  </span>
                  <span className={r.cardText}>
                    <span className={r.cardTitle}>{c.title}</span>
                    <span className={r.cardTags}>{c.tags.map((t) => `#${t}`).join('  ')}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <Gallery cards={cards} />
        </section>

        <Skills
          id="process"
          title={
            <>
              AI
              <br />× Figma
            </>
          }
          lead={
            <>
              짧은 시간 안에 많은 페이지를,
              <br />
              일관된 품질로
            </>
          }
          desc="원고를 AI로 분석해 구성을 잡고, Figma 디자인 시스템으로 전 페이지의 톤을 맞춥니다. 페이지가 늘어나도 수정 사항은 한 번에 반영합니다."
          steps={[
            { icon: stepDraft, title: '구성 · 초안', desc: '원고를 AI로 분석해 페이지 구성과 메시지 흐름 정리' },
            { icon: stepSystem, title: '디자인 시스템', desc: '컬러 · 타이포 · 레이아웃을 컴포넌트로 만들어 전 페이지 적용' },
            { icon: stepMass, title: '대량 제작 · 수정', desc: '페이지가 늘어나도 톤 유지, 수정 사항은 한 번에 반영' },
            { icon: stepDeliver, title: '검수 · 납품', desc: '원문 대조 · 렌더링 검수 후 편집 가능한 PPTX로 납품' },
          ]}
          tools={toolIcons('figma', 'photoshop', 'illustrator', 'powerpoint', 'notion', 'claude', 'chatgpt')}
        />

        {decks.map((d, n) => (
          <DeckSection key={d.title} deck={d} n={n} onZoom={setView} />
        ))}
      </main>

      <Footer />
      <CursorDot />
      <Menu nav={NAV} open={menuOpen} onClose={() => setMenuOpen(false)} />
      <Lightbox
        images={view?.images ?? []}
        index={view?.index ?? null}
        onClose={() => setView(null)}
        onChange={(i) => setView((v) => v && { ...v, index: i })}
      />
    </div>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PptPage />
  </StrictMode>,
)
