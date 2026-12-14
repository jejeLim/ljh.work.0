// 랜딩페이지 작업 상세 — 기존 케이스 스터디 데이터(src/data/cases.ts)를 리뉴얼 상세 템플릿에 옮긴다.
// 이미지: detail/landing-<id>/ (full = 피그마에 올린 전체 화면 캡처, key-visual = 그 윗부분)
import { getCase, type CaseId } from '@/data/cases'
import { imagesOf, renderDetail, toolIcons } from '../../detail/ProjectDetail'
import { LANDING_SLUG, landingKicker } from '../../data'

export function renderLanding(id: CaseId) {
  const c = getCase(id)
  const img = imagesOf(`landing-${id}`)
  const [desktop, tablet, mobile] = c.responsive.breakpoints
  renderDetail({
    href: `works/web/${LANDING_SLUG[id]}/`,
    category: 'WEB DESIGN & PUBLISHING',
    title: [c.name, `${landingKicker(id, c.kicker)} 랜딩페이지`],
    summary: c.tagline,
    tags: ['랜딩페이지', ...c.concept.keywords.slice(0, 3)],
    site: `../../../sites/${id}/`,
    info: {
      client: '개인 프로젝트',
      role: '웹 디자인 · 퍼블리싱',
      scope: 'PC · Tablet · MO',
      contribution: 100,
      tools: toolIcons('figma', 'react', 'scss', 'vscode'),
    },
    keyVisual: img('key-visual'),
    overview: {
      text: c.concept.body.join(' '),
      points: [
        { title: c.concept.title, desc: c.concept.keywords.slice(0, 3).join(' · ') },
        { title: `${c.sections.length}개 섹션`, desc: `${c.sections[0]} → ${c.sections[c.sections.length - 1]}` },
        { title: '반응형 퍼블리싱', desc: c.meta.find((m) => m.label === 'Breakpoints')?.value ?? 'PC · Tablet · MO' },
      ],
    },
    sections: [
      { kind: 'block', title: 'Full Page', desc: '랜딩페이지 전체 화면.', center: true, width: 1200, shots: [{ image: img('full') }] },
      {
        kind: 'block',
        title: 'Responsive',
        desc: c.responsive.intro,
        tone: '#FFFFFF',
        cols: 3,
        colsMo: 1,
        shots: [
          { label: `Desktop ${desktop.width}`, image: desktop.image },
          { label: `Tablet ${tablet.width}`, image: tablet.image },
          { label: `Mobile ${mobile.width}`, image: mobile.image },
        ],
      },
    ],
    colors: c.colors.slice(0, 5).map((k) => ({ name: k.name, hex: k.value })),
    typeface: [c.fonts[0], c.fonts[1] ?? 'Pretendard 프리텐다드'],
  })
}
