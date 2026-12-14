// 모드니코퍼레이션 로고 & 브랜드 디자인 — 작업 상세 (Figma: 상세페이지 — 브랜딩 02 모드니코퍼레이션)
import { imagesOf, renderDetail, toolIcons } from '../../../detail/ProjectDetail'

const img = imagesOf('brand-modeny')

renderDetail({
  href: 'works/branding/modeny/',
  category: 'BRANDING & LOGO',
  title: ['모드니코퍼레이션', '로고 & 브랜드 디자인'],
  summary:
    '(주)모드니코퍼레이션의 BI 디자인. 이니셜 M 심볼과 포인트 도트, 영문 워드마크 MODENY를 설계하고 컬러 · 그리드 · 적용 규정을 브랜드 가이드라인으로 정리했습니다.',
  tags: ['BI', '로고디자인', '브랜드가이드', '워드마크'],
  info: { client: '(주)모드니코퍼레이션', role: 'BI · 로고 디자인', scope: '로고 · 브랜드 가이드라인', contribution: 100, tools: toolIcons('illustrator', 'photoshop', 'figma') },
  keyVisual: img('key-visual'),
  overview: {
    text: '모드니코퍼레이션의 이니셜 M을 같은 각도의 두 사선 획이 하나의 골짜기에서 만나는 형태로 단순화하고, 오른쪽 어깨에 원형 컷과 함께 포인트 도트를 더해 방향성과 집중을 표현했습니다. 같은 도트를 워드마크 MODENY의 O 안에 반복해 심볼과 로고타입이 하나의 언어로 읽히도록 했고, 차콜과 틸 두 가지 컬러로 인쇄물 · 사인 · 디지털에 일관되게 적용할 수 있도록 정리했습니다.',
    points: [
      { title: '이니셜 M 심볼', desc: '같은 각도의 사선 획 구조' },
      { title: '포인트 도트', desc: '심볼 · 워드마크 공통 요소' },
      { title: '워드마크 MODENY', desc: '스텐실 디테일의 E · 열린 O' },
    ],
  },
  sections: [
    {
      kind: 'block',
      title: 'Logo System',
      desc: '심볼과 워드마크, 컬러 · 화이트 버전.',
      shots: [{ image: img('logo-system') }],
      tone: '#FFFFFF',
    },
    // Applications: 아이덴티티 시트 / 로고 · 명함 / 레터헤드 · 폴더 / 북 커버 · 그리드
    {
      kind: 'mock',
      rows: [[img('identity')], [img('app-1'), img('app-2')], [img('app-3'), img('app-4')], [img('app-5'), img('app-6')]],
    },
  ],
  colors: [
    { name: 'Teal', hex: '#3E8C75' },
    { name: 'Charcoal', hex: '#3A3533' },
    { name: 'Deep Teal', hex: '#1B3D35' },
    { name: 'Light', hex: '#F2F2F0' },
    { name: 'Gray', hex: '#8A8582' },
  ],
  typeface: ['MODENY Wordmark (Custom)', 'Pretendard 프리텐다드'],
})
