// 그라운드케이 출퇴근 셔틀버스 앱 디자인 — 작업 상세 (Figma: Detail — app/02 그라운드케이 출퇴근 셔틀버스 앱)
import { imagesOf, renderDetail, toolIcons } from '../../../detail/ProjectDetail'

const img = imagesOf('app-groundk')

renderDetail({
  href: 'works/app/groundk/',
  category: 'APP PLANNING & DESIGN',
  title: ['그라운드케이', '출퇴근 셔틀버스 앱 디자인'],
  summary: '임직원 출퇴근을 위한 그라운드케이 셔틀버스 앱의 UX/UI 디자인. 사번 로그인부터 노선 · 정차 장소 조회, 실시간 차량 위치, QR 탑승권 발급까지 출퇴근길에 꼭 필요한 기능을 모바일 화면으로 설계했습니다.',
  tags: ['앱디자인', 'UXUI', '셔틀버스', '모바일앱'],
  info: { client: '(주)그라운드케이', role: '앱 기획 · UX/UI 디자인', scope: '모바일 앱', contribution: 100, tools: toolIcons('figma', 'photoshop', 'illustrator') },
  keyVisual: img('key-visual'),
  overview: {
    text: '그라운드케이 임직원이 매일 타는 출퇴근 셔틀버스를 앱 하나로 이용할 수 있도록 노선 조회부터 탑승까지 이어지는 흐름을 디자인했습니다. 메인 첫 화면에 QR 탑승권 발급과 노선 목록을 배치하고, 노선별 정차 장소와 실시간 차량 위치를 지도로 바로 확인할 수 있게 구성했습니다.',
    points: [
      { title: 'QR 탑승권', desc: '메인에서 바로 발급 · 탑승 인증' },
      { title: '노선 · 정차 장소', desc: '노선별 정차 순서를 한눈에 확인' },
      { title: '실시간 차량 위치', desc: '지도에서 셔틀버스 위치 확인' },
    ],
  },
  sections: [
    {
      kind: 'block',
      title: 'Main',
      desc: '앱 주요 화면 전체. 로그인부터 노선 · 정차 장소, 실시간 차량 위치, QR 탑승권까지.',
      shots: [{ image: img('main') }],
      width: 1000,
      tone: '#FFFFFF',
    },
    {
      kind: 'block',
      title: 'Screens',
      desc: '앱 메인과 주요 기능 화면.',
      center: true,
      cols: 2,
      width: 1680,
      shots: [
        { label: '메인 · 로그인', image: img('card-1') },
        { label: '노선 상세 · 실시간 차량 위치 · 404', image: img('card-2') },
      ],
    },
  ],
  colors: [
    { name: 'Primary', hex: '#1E64F0' },
    { name: 'Point', hex: '#E9443E' },
    { name: 'Light', hex: '#EEF3FE' },
    { name: 'Gray', hex: '#5F6271' },
    { name: 'Text', hex: '#111111' },
  ],
})
