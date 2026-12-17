// 작업 상세 페이지 공통 틀 (Figma: Detail — web/01 아이엔소프트, PC 1920 기준 반응형)
// 작업마다 renewal/works/<분야>/<작업>/ 폴더를 만들고, main.tsx에서 데이터만 넘겨 renderDetail을 부른다.
import { Fragment, StrictMode, type CSSProperties, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import '@/styles/global.scss'
import { WORK_TABS } from '../data'
import { ContactButton, CursorDot, Footer } from '../shared'
import r from '../Renewal.module.scss'
import s from './Detail.module.scss'

export interface DetailData {
  /** 메인 WORKS 카드의 href와 같은 값 — 분야 안의 순서·이전/다음 작업을 여기서 찾는다 */
  href: string
  category: string
  title: string[]
  summary: string
  tags: string[]
  site?: string
  /** tools: 아이콘 목록, 또는 시안처럼 글자로만 쓸 때는 문자열 */
  info: {
    client: string
    role: string
    scope: string
    contribution: number
    tools: { name: string; icon: string }[] | string
  }
  /** 없으면 대표 이미지 칸을 뺀다 (예: POP 인쇄물) */
  keyVisual?: string
  /** 보안상 흐리게 처리한 화면 위에 띄우는 안내 — 대표 이미지(secureKeyVisual)와 secure 섹션에 붙는다 */
  notice?: { lines: [string, string]; icon: string }
  secureKeyVisual?: boolean
  /** 없으면 Overview 섹션을 뺀다 (예: 랜딩페이지 모음) */
  overview?: { text: string; points: { title: string; desc: string }[] }
  /** Overview와 Design System 사이 블록들 — 작업마다 시안 구성이 달라서 순서대로 나열한다 */
  sections: DetailSection[]
  /** 없으면 Design System 섹션을 뺀다 */
  colors?: { name: string; hex: string }[]
  /** Design System 타이포 설명 두 줄 (기본: 굵기 / Pretendard) */
  typeface?: [string, string]
}

export interface DetailShot {
  image: string
  label?: string
  /** 시안 px 기준 폭. 없으면 칸을 꽉 채운다 (예: 다른 그룹보다 좁은 모바일 화면 묶음) */
  width?: number
}

export type DetailSection =
  | {
      kind: 'block'
      title: string
      desc: string
      shots: DetailShot[]
      /** PC 열 수 (태블릿·모바일은 자동으로 줄어든다) */
      cols?: number
      // 모바일 열 수 (기본: cols 3 이상이면 2)
      colsMo?: number
      /** 이미지 영역 폭 (시안 px). 1920이면 양옆 여백 없이 화면 끝까지 */
      width?: number
      /** 섹션 배경색 */
      tone?: string
      dark?: boolean
      /** 제목·설명을 가운데 정렬 (Projects · Screens 카드형) */
      center?: boolean
      /** 이미지를 틈 없이 이어 붙인다 (긴 메인 화면을 나눠 저장한 경우) */
      stack?: boolean
      /** 560×1200 창에 화면 윗부분만 보여 준다 */
      crop?: boolean
      secure?: boolean
    }
  /** 화면 폭 꽉 찬 목업 사진. 한 줄에 1~2장, 모바일에서는 한 장씩 */
  | { kind: 'mock'; rows: string[][]; tone?: string; secure?: boolean }
  /** 작업 고유의 섹션 (예: web/12 과정 단계) — 작업 폴더에서 직접 그린다 */
  | { kind: 'custom'; node: ReactNode }

// 작업별 이미지: src/assets/renewal/detail/<폴더>/<이름>.jpg|png
const detailFiles = import.meta.glob<string>('../../assets/renewal/detail/*/*.{jpg,png}', { eager: true, import: 'default' })
export const imagesOf = (folder: string) => (name: string) => {
  const hit = Object.entries(detailFiles).find(([path]) => path.includes(`/detail/${folder}/${name}.`))
  if (!hit) throw new Error(`이미지 없음: ${folder}/${name}`)
  return hit[1]
}

// 메인 Tools 섹션과 같은 아이콘 (src/assets/renewal/tools)
const toolFiles = import.meta.glob<string>('../../assets/renewal/tools/*.png', {
  eager: true,
  import: 'default',
})
const TOOL_NAME: Record<string, string> = {
  html5: 'HTML5',
  css3: 'CSS3',
  javascript: 'JavaScript',
  vscode: 'VS Code',
  figma: 'Figma',
  illustrator: 'Illustrator',
  photoshop: 'Photoshop',
  powerpoint: 'PowerPoint',
  react: 'React',
  typescript: 'TypeScript',
  nextjs: 'Next.js',
  scss: 'SCSS',
  notion: 'Notion',
  claude: 'Claude',
  chatgpt: 'ChatGPT',
  supabase: 'Supabase',
}
export const toolIcons = (...ids: string[]) =>
  ids.map((id) => ({
    name: TOOL_NAME[id] ?? id,
    icon: toolFiles[`../../assets/renewal/tools/${id}.png`],
  }))

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ')

// 스와치 글자색: 밝은 색이면 검정
const isLight = (hex: string) => {
  const n = parseInt(hex.slice(1), 16)
  return ((n >> 16) & 255) * 0.299 + ((n >> 8) & 255) * 0.587 + (n & 255) * 0.114 > 186
}

// 상세 페이지는 renewal/works/<분야>/<작업>/ 에 있으므로 renewal/ 기준 주소 앞에 붙인다
const ROOT = '../../../'

function neighbors(href: string) {
  const tab = WORK_TABS.find((t) => t.id !== 'All' && t.cards.some((c) => c.href === href))!
  const i = tab.cards.findIndex((c) => c.href === href)
  return { prev: tab.cards[i - 1], next: tab.cards[i + 1] }
}

const pad = (n: number) => String(n).padStart(2, '0')

function ProjectDetail({ d }: { d: DetailData }) {
  const { prev, next } = neighbors(d.href)
  const infos = [
    { label: 'Client', value: d.info.client },
    { label: '역할', value: d.info.role },
    { label: '범위', value: d.info.scope, latin: true },
  ]

  return (
    <div className={`${r.page} ${s.detail}`}>
      <header className={s.top}>
        <a href={`${ROOT}?tab=${d.href.split('/')[1]}#works`} className={s.back}>
          ← WORKS
        </a>
        <a href={ROOT} className={s.logo}>
          Lim Jihye<span className={s.dot}>.</span>
        </a>
        <ContactButton className={s.ask} />
      </header>

      <main>
        <section className={s.title}>
          <div className={s.titleRow}>
            <div className={s.titleText}>
              <p className={s.eyebrow}>{d.category}</p>
              <h1 className={s.h1}>
                {d.title.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </h1>
              <p className={s.summary}>{d.summary}</p>
              <ul className={s.tags}>
                {d.tags.map((t) => (
                  <li key={t}>#{t}</li>
                ))}
              </ul>
            </div>
            {d.site && (
              <a href={d.site} className={s.siteBtn} target="_blank" rel="noopener noreferrer">
                사이트 바로가기 ↗
              </a>
            )}
          </div>

          <dl className={s.info}>
            {infos.map((it) => (
              <div key={it.label} className={s.infoCell}>
                <dt>{it.label}</dt>
                <dd className={it.latin ? s.latin : undefined}>{it.value}</dd>
              </div>
            ))}
            <div className={s.infoCell}>
              <dt>기여도</dt>
              <dd className={s.percent}>
                {d.info.contribution}
                <small>%</small>
              </dd>
            </div>
            <div className={`${s.infoCell} ${s.infoTools}`}>
              <dt>Tools</dt>
              {typeof d.info.tools === 'string' ? (
                <dd>{d.info.tools}</dd>
              ) : (
                <dd className={s.tools}>
                  {d.info.tools.map((t) => (
                    <span key={t.name} className={s.tool}>
                      <img src={t.icon} alt={t.name} />
                    </span>
                  ))}
                </dd>
              )}
            </div>
          </dl>
        </section>

        {d.keyVisual && (
          <Secure on={d.secureKeyVisual} notice={d.notice}>
            <img className={s.keyVisual} src={d.keyVisual} alt="" />
          </Secure>
        )}

        {d.overview && (
          <section className={s.split}>
            <h2 className={s.blockTitle}>Overview</h2>
            <div className={s.splitBody}>
              <p className={s.lead}>{d.overview!.text}</p>
              <ol className={s.points}>
                {d.overview!.points.map((p, i) => (
                  <li key={p.title}>
                    <span className={s.pointNum}>POINT {pad(i + 1)}</span>
                    <span>
                      <strong>{p.title}</strong>
                      <span className={s.pointDesc}>{p.desc}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        {d.sections.map((sec, i) =>
          sec.kind === 'custom' ? (
            <Fragment key={i}>{sec.node}</Fragment>
          ) : sec.kind === 'mock' ? (
            <section key={i} className={s.mockups} style={{ background: sec.tone }} aria-label="디바이스 목업">
              <Secure on={sec.secure} notice={d.notice}>
                {sec.rows.map((row) => (
                  <div key={row[0]} className={s.mockRow}>
                    {row.map((src) => (
                      <img key={src} src={src} alt="" loading="lazy" />
                    ))}
                  </div>
                ))}
              </Secure>
            </section>
          ) : (
            <section key={i} className={cx(s.block, sec.dark && s.blockDark, sec.center && s.blockCenter)} style={{ background: sec.tone }}>
              <div className={s.blockHead}>
                <h2 className={s.blockTitle}>{sec.title}</h2>
                <p>{sec.desc}</p>
              </div>
              <Secure on={sec.secure} notice={d.notice}>
                <ul
                  className={cx(s.shots, sec.stack && s.shotsStack, (sec.width ?? 1760) >= 1920 && s.shotsBleed)}
                  style={
                    {
                      '--w': sec.width ?? 1760,
                      '--c': sec.cols ?? 1,
                      '--ct': (sec.cols ?? 1) >= 6 ? 3 : Math.min(sec.cols ?? 1, 2),
                      '--cm': sec.colsMo ?? ((sec.cols ?? 1) >= 3 ? 2 : 1),
                    } as CSSProperties
                  }
                >
                  {sec.shots.map((it) => (
                    <li key={it.image} style={it.width ? ({ '--iw': it.width } as CSSProperties) : undefined}>
                      {sec.crop ? (
                        <span className={s.subShot}>
                          <img src={it.image} alt={it.label ? `${it.label} 화면` : ''} loading="lazy" />
                        </span>
                      ) : (
                        <img src={it.image} alt={it.label ? `${it.label} 화면` : ''} loading="lazy" />
                      )}
                      {it.label && <span className={s.subLabel}>{it.label}</span>}
                    </li>
                  ))}
                </ul>
              </Secure>
            </section>
          ),
        )}

        {d.colors && (
          <section className={s.split}>
            <h2 className={s.blockTitle}>
              Design
              <br />
              System
            </h2>
            <div className={s.splitBody}>
              <div className={s.dsGroup}>
                <p className={s.dsLabel}>COLOR</p>
                <ul className={s.swatches}>
                  {d.colors.map((c) => (
                    <li key={c.hex} style={{ background: c.hex }} className={isLight(c.hex) ? s.swatchLight : undefined}>
                      <span>{c.name}</span>
                      <span className={s.hex}>{c.hex}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className={s.dsGroup}>
                <p className={s.dsLabel}>TYPOGRAPHY</p>
                <div className={s.typo}>
                  <p className={s.typoSample}>Aa 가나다</p>
                  <p className={s.typoDesc}>
                    {(d.typeface ?? ['Bold · Medium · Regular', 'Pretendard 프리텐다드'])[0]}
                    <br />
                    {(d.typeface ?? ['Bold · Medium · Regular', 'Pretendard 프리텐다드'])[1]}
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        <nav className={s.projectNav} aria-label="다른 작업">
          {prev ? (
            <a href={ROOT + prev.href} className={s.navSide}>
              <span>← 이전 프로젝트</span>
              <strong>{prev.title}</strong>
            </a>
          ) : (
            <p className={`${s.navSide} ${s.navNone}`}>
              <span>← 이전 프로젝트</span>
              <strong>첫 번째 프로젝트입니다</strong>
            </p>
          )}
          <a href={`${ROOT}?tab=${d.href.split('/')[1]}#works`} className={s.listBtn}>
            WORKS 목록
          </a>
          {next ? (
            <a href={ROOT + next.href} className={`${s.navSide} ${s.navNext}`}>
              <span>다음 프로젝트 →</span>
              <strong>{next.title}</strong>
            </a>
          ) : (
            <p className={`${s.navSide} ${s.navNext} ${s.navNone}`}>
              <span>다음 프로젝트 →</span>
              <strong>마지막 프로젝트입니다</strong>
            </p>
          )}
        </nav>
      </main>

      <Footer compact />
      <CursorDot />
    </div>
  )
}

export function renderDetail(d: DetailData) {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <ProjectDetail d={d} />
    </StrictMode>,
  )
}

// 보안상 공개할 수 없는 화면: 흐린 이미지 위 가운데에 안내 카드를 띄운다
function Secure({ on, notice, children }: { on?: boolean; notice?: DetailData['notice']; children: ReactNode }) {
  if (!on || !notice) return <>{children}</>
  return (
    <div className={s.secure}>
      {children}
      <div className={s.notice} role="note">
        <img src={notice.icon} alt="" width={64} height={64} />
        <strong>보안상 공개할 수 없는 화면입니다</strong>
        <p>
          <span>{notice.lines[0]}</span> <span>{notice.lines[1]}</span>
        </p>
      </div>
    </div>
  )
}
