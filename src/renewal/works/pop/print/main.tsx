// 인쇄물 디자인 — 작업 상세 (Figma: 상세페이지 — POP 02 인쇄물)
import { imagesOf, renderDetail, toolIcons } from '../../../detail/ProjectDetail'

const img = imagesOf('pop-print')

renderDetail({
  href: 'works/pop/print/',
  category: 'PRINT · POP',
  title: ['인쇄물 디자인'],
  summary: '리플렛 · 브로셔 · 배너 · 포스터 등 인쇄물 디자인.',
  tags: ['리플렛', '브로셔', '배너', '포스터'],
  info: { client: 'MBC 외 다수', role: '인쇄물 디자인', scope: '리플렛 · 브로셔 · 배너 · 포스터', contribution: 100, tools: toolIcons('illustrator', 'photoshop') },
  overview: {
    text: '리플렛 · 브로셔 · 배너 · 포스터 등 다양한 인쇄물을 작업했습니다.',
    points: [
      { title: '리플렛 · 브로셔', desc: '접지 · 정보 구성' },
      { title: '포스터', desc: '행사 · 매장 홍보' },
      { title: '배너', desc: '스탠드 · X배너' },
    ],
  },
  sections: [{ kind: 'mock', rows: [[img('pages-1')], [img('pages-2')]], tone: '#F2F2F0' }],
})
