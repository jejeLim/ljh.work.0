// 리뉴얼 포트폴리오 데이터 (Figma: PF-Re-Design 시안 2)
// 작업 목록은 기존 PROJECTS 데이터를 그대로 쓰고, 웹 카드만 시안의 썸네일·문구를 쓴다.
import { PROJECTS, WEBSITES, type Category, type ProjectInfo } from '@/data/portfolio'
import type { CaseId } from '@/data/cases'

const thumbs = import.meta.glob<string>('../assets/renewal/thumbs/*.{png,jpg}', { eager: true, import: 'default' })
const toolImgs = import.meta.glob<string>('../assets/renewal/tools/*.png', { eager: true, import: 'default' })
const brandImgs = import.meta.glob<string>('../assets/renewal/brands/*.png', { eager: true, import: 'default' })
const byName = (files: Record<string, string>) =>
  Object.fromEntries(Object.entries(files).map(([path, src]) => [path.split('/').pop()!.replace(/\.(png|jpg)$/, ''), src]))
const thumb = byName(thumbs)
const tool = byName(toolImgs)

export interface WorkCard {
  title: string
  tags: string[]
  image: string
  /** 누르면 이동할 상세 페이지 (renewal/ 기준 상대 주소). 상세가 아직 없으면 분야 페이지 */
  href: string
  /** 모바일 미리보기(가로로 잘림)에서 이미지 위쪽을 기준으로 자른다 */
  top?: boolean
}

export interface WorkTab {
  id: Category | 'All'
  label: string
  cards: WorkCard[]
}

const project = (id: string) => PROJECTS.find((p) => p.id === id) as ProjectInfo
// 작업별 상세 페이지가 생기면 여기에 추가 (renewal/works/<분야>/<작업>/index.html)
const DETAIL: Record<string, string> = {
  아이엔소프트: 'works/web/insoft/',
  'LG U+': 'works/web/lgu/',
  SK브로드밴드: 'works/web/skb/',
  한국도로공사: 'works/web/ex/',
  '공공 조달': 'works/web/dapa/',
  외교부: 'works/web/mofa/',
  OpenManager: 'works/web/om/',
  바니마니: 'works/web/banimani/',
  딥에이전시: 'works/web/deep/',
  케이사인: 'works/web/corp/',
}
// 웹 외 분야는 작업 순서대로 (없으면 분야 페이지)
const DETAIL_BY_SLUG: Record<string, string[]> = {
  app: ['works/app/banimani/', 'works/app/groundk/', 'works/app/d2b/'],
  branding: ['works/branding/banimani/', 'works/branding/modeny/'],
  print: ['works/pop/nh/', 'works/pop/print/'],
  ppt: ['works/ppt/joseon/', 'works/ppt/definite/', 'works/ppt/npo/', 'works/ppt/harness/', 'works/ppt/om/'],
}

const WEB_CARDS: WorkCard[] = [
  { title: '(주)아이엔소프트 반응형 홈페이지 리뉴얼', tags: ['반응형웹', '리뉴얼', '디자인', '퍼블리싱'], key: '아이엔소프트' },
  { title: 'LG U+ Sales All 상담 페이지', tags: ['반응형', '퍼블리싱'], key: 'LG U+' },
  { title: 'SK브로드밴드 Cloud X User Portal', tags: ['반응형웹앱', '퍼블리싱'], key: 'SK브로드밴드' },
  { title: '한국도로공사 중소기업기술마켓', tags: ['공공', '반응형', '퍼블리싱'], key: '한국도로공사' },
  { title: '방위사업청 공공 조달 모바일 웹앱 퍼블리싱', tags: ['모바일웹앱', '퍼블리싱'], key: '공공 조달' },
  { title: '외교부 행정전자서명인증센터', tags: ['공공기관', '반응형', '퍼블리싱'], key: '외교부' },
  { title: 'OpenManager 7.0 모니터링 솔루션', tags: ['대시보드', '다크UI', '디자인', '퍼블리싱'], key: 'OpenManager' },
  { title: '바니마니 반응형 웹앱 홈페이지', tags: ['반응형웹앱', '홈페이지'], key: '바니마니' },
  { title: '(주)딥에이전시 홈페이지', tags: ['반응형', '퍼블리싱'], key: '딥에이전시' },
  { title: '기업 반응형 홈페이지 디자인 · 퍼블리싱', tags: ['기업홈페이지', '반응형', '디자인', '퍼블리싱'], key: '케이사인' },
].map(({ key, ...card }, i) => ({
  ...card,
  image: thumb[`web-${String(i + 1).padStart(2, '0')}`],
  href: DETAIL[key] ?? 'works/web/',
}))

// 랜딩페이지 상세 폴더 (renewal/works/web/<slug>/)
export const LANDING_SLUG: Partial<Record<CaseId, string>> = {
  a: 'corazon',
  d: 'ondo',
  e: 'olea',
  f: 'mova',
  g: 'lumen',
  h: 'lithe',
  i: 'noru',
}

// Corazon만 소개가 영문(Landing Page Sample)이라 업종으로 바꿔 쓴다
export const landingKicker = (id: string, kicker: string) => (id === 'a' ? '부동산 리스팅' : kicker)

// 랜딩페이지는 웹 탭 뒤에 하나씩 이어 붙이고, 각자 상세 페이지(works/web/<slug>/)로 연결. 썸네일은 태블릿 화면 윗부분(thumbs/landing-<id>)
// TREAD9(b) · 느린숲 펜션(c) · SERA(j)는 뺌
const LANDING_CARDS: WorkCard[] = WEBSITES.filter((w) => !['b', 'c', 'j'].includes(w.id)).map((w) => ({
  title: `${w.name} · ${landingKicker(w.id, w.kicker)}`,
  tags: ['랜딩페이지', '디자인', '퍼블리싱'],
  image: thumb[`landing-${w.id}`],
  href: `works/web/${LANDING_SLUG[w.id]}/`,
}))

// 이 포트폴리오 사이트 자체의 제작 과정 (Figma: Detail — web/12). 웹 탭 · 전체 탭 2번째
const PORTFOLIO_CARD: WorkCard = {
  title: '포트폴리오 사이트 리뉴얼 · 기획부터 개발까지',
  tags: ['UX기획', 'UI디자인', 'React', '반응형'],
  image: thumb['web-12'],
  href: 'works/web/portfolio/',
}

// 나라장터 입찰레이더 (Figma: Detail — web/13). 웹 탭 · 전체 탭 모두 맨 앞 (포트폴리오 리뉴얼은 2번째)
const RADAR_CARD: WorkCard = {
  title: '나라장터 입찰레이더 · 기획부터 개발까지',
  tags: ['서비스기획', 'UI디자인', 'React', 'Supabase'],
  image: thumb['web-13'],
  href: 'works/web/radar/',
}

// 모바일 미리보기에서 위쪽 기준으로 자를 썸네일 (중요한 내용이 위에 있는 것)
const TOP_THUMBS = ['branding-02', 'ppt-02', 'ppt-04', 'ppt-05']

// 웹 외 분야: 작업 하나가 카드 하나. 이미지는 시안 썸네일(thumbs/<분야>-NN), 없으면 작업의 첫 화면 → 분야 대표 이미지
const cardsOf = (p: ProjectInfo, slug: string): WorkCard[] => {
  const fallback = [p.image, ...p.thumbs]
  const tags = p.role.split(' · ')
  return p.items.map((it, i) => {
    const name = `${slug}-${String(i + 1).padStart(2, '0')}`
    return { title: it.title, tags, image: thumb[name] ?? it.pages?.[0] ?? fallback[i % fallback.length], href: DETAIL_BY_SLUG[slug]?.[i] ?? `works/${slug}/`, top: TOP_THUMBS.includes(name) }
  })
}

// POP는 시안대로 상세 2개 (기존 인쇄물 9개는 '인쇄물' 한 페이지에 모음)
const POP_CARDS: WorkCard[] = [
  { title: 'NH선물 2027 히스토리 차트북 인포그래픽', tags: ['인포그래픽', '차트북', '브로셔'] },
  { title: '인쇄물', tags: ['리플렛', '브로셔', '배너', '포스터'] },
].map((card, i) => ({ ...card, image: thumb[`print-0${i + 1}`], href: DETAIL_BY_SLUG.print[i] }))

// slug = 카테고리 상세 페이지 폴더 이름 (renewal/works/<slug>/index.html)
export const TAB_DEFS: { id: Category; slug: string; label: string; cards: () => WorkCard[] }[] = [
  { id: 'Web', slug: 'web', label: '웹디자인 & 퍼블리싱', cards: () => [RADAR_CARD, PORTFOLIO_CARD, ...WEB_CARDS, ...LANDING_CARDS] },
  { id: 'App', slug: 'app', label: '앱기획 & 디자인', cards: () => cardsOf(project('app'), 'app') },
  { id: 'PPT', slug: 'ppt', label: 'PPT 디자인', cards: () => cardsOf(project('ppt'), 'ppt').filter((c) => c.href !== 'works/ppt/definite/') }, // 디피니트 회사소개서는 내림
  { id: 'Branding', slug: 'branding', label: '브랜딩 & 로고제작', cards: () => cardsOf(project('branding'), 'branding') },
  { id: 'Detail', slug: 'detail', label: '상세페이지', cards: () => cardsOf(project('detail'), 'detail') },
  { id: 'Content', slug: 'content', label: 'SNS 콘텐츠', cards: () => cardsOf(project('content'), 'content') },
  { id: 'Print', slug: 'print', label: 'POP', cards: () => POP_CARDS },
]

// SNS 콘텐츠 · 상세페이지는 메인 탭에서 뺌 (분야 페이지 works/content/ · works/detail/은 유지)
const categoryTabs: WorkTab[] = TAB_DEFS.filter((t) => t.id !== 'Content' && t.id !== 'Detail').map((t) => ({ id: t.id, label: t.label, cards: t.cards() }))
// 전체 탭: 분야별 목록을 골고루 섞는다. 각 카드를 자기 분야 안의 상대 위치((i + 0.5) / 개수)로 줄 세워서
// 개수가 많은 웹은 촘촘히, 적은 분야는 띄엄띄엄 끼어든다. 같은 위치면 탭 순서(웹 → 앱 → PPT …)
const mixEvenly = (lists: WorkCard[][]) =>
  lists
    .flatMap((cards, k) => cards.map((card, i) => ({ card, at: (i + 0.5) / cards.length, k })))
    .sort((a, b) => a.at - b.at || a.k - b.k)
    .map((x) => x.card)

// 전체 탭에서 특정 카드만 원하는 자리로 옮긴다 (index: 0부터, olea는 12번째 → 11)
const pinAt = (cards: WorkCard[], href: string, index: number) => {
  const card = cards.find((c) => c.href === href)
  if (!card) return cards
  const rest = cards.filter((c) => c !== card)
  return [...rest.slice(0, index), card, ...rest.slice(index)]
}

// 전체 탭에서 두 카드 자리를 맞바꾼다
const swap = (cards: WorkCard[], a: string, b: string) => {
  const i = cards.findIndex((c) => c.href === a)
  const j = cards.findIndex((c) => c.href === b)
  if (i < 0 || j < 0) return cards
  const out = [...cards]
  ;[out[i], out[j]] = [out[j], out[i]]
  return out
}

export const WORK_TABS: WorkTab[] = [
  { id: 'All', label: '전체', cards: [RADAR_CARD, PORTFOLIO_CARD, ...swap(swap(swap(pinAt(mixEvenly(categoryTabs.map((t) => t.cards.filter((c) => c !== PORTFOLIO_CARD && c !== RADAR_CARD))), 'works/web/olea/', 11), 'works/app/d2b/', 'works/branding/banimani/'), 'works/web/olea/', 'works/web/mofa/'), 'works/web/dapa/', 'works/branding/modeny/')] },
  ...categoryTabs,
]
export const TOTAL_WORKS = WORK_TABS[0].cards.length

export const STEPS = [
  { icon: 'plan', title: '기획 UX', desc: '요구사항 · IA · 와이어프레임 · 스토리보드' },
  { icon: 'uiux', title: 'UX/UI 디자인', desc: '웹·앱 UI · 반응형 · 디자인 시스템' },
  { icon: 'brand', title: '브랜딩', desc: '로고 · SNS · 상세페이지 · PPT · 인쇄물' },
  { icon: 'web', title: '웹 퍼블리싱', desc: 'HTML · CSS · 반응형 웹앱 · JS 인터랙션' },
] as const

export const TOOLS = [
  ['figma', 'Figma'],
  ['photoshop', 'Photoshop'],
  ['illustrator', 'Illustrator'],
  ['xd', 'Adobe XD'],
  ['html5', 'HTML5'],
  ['css3', 'CSS3'],
  ['javascript', 'JavaScript'],
  ['react', 'React'],
  ['vscode', 'VS Code'],
  ['sourcetree', 'Sourcetree'],
  ['cafe24', 'Cafe24'],
  ['gnuboard', '그누보드'],
  ['notion', 'Notion'],
  ['miro', 'Miro'],
  ['slack', 'Slack'],
  ['claude', 'Claude'],
  ['chatgpt', 'ChatGPT'],
].map(([id, name]) => ({ name, icon: tool[id] }))

export const CAREER = [
  { company: '아이엔소프트', period: '2025 —', current: true },
  { company: '바니마니', period: '2023 — 2024' },
  { company: '㈜모드니코퍼레이션', period: '2023' },
  { company: '그라운드케이', period: '2021 — 2022' },
  { company: '엠랩(주)', period: '2019 — 2021' },
  { company: '케이사인', period: '2018 — 2019' },
  { company: '인트소프트', period: '2017 — 2018' },
  { company: '샤이닝', period: '2014 — 2017' },
]

// 시안 순서: LG U+, SK브로드밴드, 외교부, 국방부, 한국도로공사서비스, S&I, 인증관리센터, NH선물,
// 바니마니, 디피니트, 케이사인, 엠랩, 조선글로벌, 그라운드케이, 아이엔소프트, 딥에이전시(어두운 칸)
const BRAND_NAMES = [
  'LG U+', 'SK broadband', '외교부', '대한민국 국방부', '한국도로공사서비스', 'S&I Corp.', '행정전자서명 인증관리센터', 'NH선물',
  'Banimani', 'Dfinite', '케이사인', '엠랩', 'Joseon Global', 'GroundK', '아이엔소프트', 'DEEP AGENCY',
]
export const BRANDS = Object.entries(brandImgs)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, src], i) => ({ src, name: BRAND_NAMES[i], dark: i === BRAND_NAMES.length - 1 }))
  .filter((b) => b.name !== 'Dfinite') // 디피니트는 내림
