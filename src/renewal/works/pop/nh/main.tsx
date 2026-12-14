// NH선물 2027 히스토리 차트북 인포그래픽 — 작업 상세 (Figma: 상세페이지 — POP 01)
import { imagesOf, renderDetail, toolIcons } from '../../../detail/ProjectDetail'
import lock from '@/assets/renewal/icons/lock-blue.svg'

const img = imagesOf('pop-nh')

renderDetail({
  href: 'works/pop/nh/',
  category: 'PRINT · POP',
  title: ['NH선물 2027 히스토리', '차트북 인포그래픽'],
  summary:
    'NH선물 2027 히스토리 차트북. 지수 · 금리 · 환율 · 원자재의 수십 년 흐름을 시대별 이벤트와 함께 한 장의 인포그래픽 차트로 정리했습니다.',
  tags: ['인포그래픽', '차트북', '브로셔', 'A3'],
  info: {
    client: 'NH선물',
    role: '인포그래픽 디자인',
    scope: 'A3 브로셔 · 27개 지표',
    contribution: 100,
    tools: toolIcons('figma', 'photoshop'),
  },
  keyVisual: img('key-visual'),
  overview: {
    text: 'A3 판형의 브로셔 인포그래픽으로, 표지 · 목차와 27개 지표 페이지로 구성했습니다. 지수 · 금리 · 환율 · 원자재의 수십 년 흐름을 시대별 이벤트와 함께 한 장의 차트로 읽을 수 있도록 정리했습니다.',
    points: [
      { title: 'A3 브로셔', desc: '표지 · 목차 + 27개 지표' },
      { title: '장기 흐름 차트', desc: '지수 · 금리 · 환율 · 원자재' },
      { title: '시대별 이벤트', desc: '수십 년 흐름 + 주요 사건' },
    ],
  },
  // 브로셔 목업 / 페이지(보안상 흐리게 처리, 긴 이미지를 둘로 나눠 이어 붙임)
  notice: {
    lines: ['NH선물 내부 자료로, 지표 데이터와 출처 정보가 포함되어 있어', '실제 화면 대신 흐리게 처리한 구성만 보여드립니다.'],
    icon: lock,
  },
  sections: [
    { kind: 'mock', rows: [[img('brochure')]], tone: '#121214' },
    { kind: 'mock', rows: [[img('pages-1')], [img('pages-2')]], tone: '#121214', secure: true },
  ],
})
