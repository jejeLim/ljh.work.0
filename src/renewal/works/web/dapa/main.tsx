// 방위사업청 공공 조달 모바일 웹앱 퍼블리싱 — 작업 상세 (Figma: Detail — web/05 방위사업청 공공 조달 모바일 웹앱 퍼블리싱)
import { imagesOf, renderDetail, toolIcons } from '../../../detail/ProjectDetail'

const img = imagesOf('web-dapa')

renderDetail({
  href: 'works/web/dapa/',
  category: 'WEB DESIGN & PUBLISHING',
  title: ['방위사업청 공공 조달', '모바일 웹앱 퍼블리싱'],
  summary: '앱 접근권한 안내부터 로그인, 메인, 전체메뉴, 통합검색, 설정까지 업무공통 화면을 컴포넌트 기반으로 퍼블리싱한 방위사업청 공공 조달 모바일 웹앱.',
  tags: ['모바일웹앱', '퍼블리싱', '컴포넌트'],
  info: { client: '방위사업청', role: '모바일 웹앱 퍼블리싱', scope: 'Mobile · 360', contribution: 100, tools: toolIcons('html5', 'css3', 'javascript', 'vscode') },
  keyVisual: img('key-visual'),
  overview: {
    text: '앱 접근권한 안내, 로그인 방식 선택, 메인, 전체메뉴, 통합검색 결과, 설정까지 업무공통 화면을 컴포넌트 기반으로 퍼블리싱했습니다. 보안상 실제 데이터는 흐리게 처리했습니다.',
    points: [
      { title: '컴포넌트 기반 퍼블리싱', desc: '업무공통 화면을 재사용 가능한 컴포넌트로 구성' },
      { title: '6개 화면', desc: '접근권한 안내 · 로그인 · 메인 · 전체메뉴 · 통합검색 · 설정' },
      { title: '모바일 360 기준', desc: '모바일 웹앱 화면 폭에 맞춘 구현' },
    ],
  },
  sections: [
    {
      kind: 'block',
      title: 'Screens',
      desc: '접근권한 안내, 로그인, 메인, 전체메뉴, 통합검색, 설정 6개 화면. 보안상 실제 데이터는 흐리게 처리했습니다.',
      cols: 6,
      shots: [
        { label: '01 앱 접근권한 안내', image: img('screen-1') },
        { label: '02 로그인 방식 선택', image: img('screen-2') },
        { label: '03 메인 (로그인 후)', image: img('screen-3') },
        { label: '04 전체메뉴', image: img('screen-4') },
        { label: '05 통합검색 결과', image: img('screen-5') },
        { label: '06 설정', image: img('screen-6') },
      ],
      tone: '#BFCBD9',
    },
  ],
  colors: [
    { name: 'Point', hex: '#0050E8' },
    { name: 'Light blue', hex: '#E8F0F8' },
    { name: 'Base', hex: '#F8F8F8' },
    { name: 'Surface', hex: '#FFFFFF' },
    { name: 'Text', hex: '#111111' },
  ],
})
