// (주)아이엔소프트 반응형 홈페이지 리뉴얼 — 작업 상세 (Figma: Detail — web/01)
import { renderDetail } from '../../../detail/ProjectDetail'
import keyVisual from '@/assets/renewal/detail/web-insoft/key-visual.jpg'
import main1 from '@/assets/renewal/detail/web-insoft/main-1.jpg'
import main2 from '@/assets/renewal/detail/web-insoft/main-2.jpg'
import mockLaptop from '@/assets/renewal/detail/web-insoft/mock-laptop.jpg'
import mockPhone from '@/assets/renewal/detail/web-insoft/mock-phone.jpg'
import mockTablet from '@/assets/renewal/detail/web-insoft/mock-tablet.jpg'
import subAxos from '@/assets/renewal/detail/web-insoft/sub-axos.jpg'
import subService from '@/assets/renewal/detail/web-insoft/sub-service.jpg'
import subExperiences from '@/assets/renewal/detail/web-insoft/sub-experiences.jpg'
import subReference from '@/assets/renewal/detail/web-insoft/sub-reference.jpg'
import subAbout from '@/assets/renewal/detail/web-insoft/sub-about.jpg'
import figma from '@/assets/renewal/detail/web-insoft/tool-1.png'
import photoshop from '@/assets/renewal/detail/web-insoft/tool-2.png'
import html5 from '@/assets/renewal/detail/web-insoft/tool-3.png'
import css3 from '@/assets/renewal/detail/web-insoft/tool-4.png'
import js from '@/assets/renewal/detail/web-insoft/tool-5.png'
import claude from '@/assets/renewal/detail/web-insoft/tool-6.png'

renderDetail({
  href: 'works/web/insoft/',
  category: 'WEB DESIGN & PUBLISHING',
  title: ['(주)아이엔소프트', '반응형 홈페이지 리뉴얼'],
  summary: 'AI 인프라 기업의 브랜드 방향에 맞춰 다크 블루 톤으로 다시 설계하고, PC · 태블릿 · 모바일 반응형으로 퍼블리싱한 기업 홈페이지 리뉴얼.',
  tags: ['반응형웹', '리뉴얼', '디자인', '퍼블리싱'],
  site: 'https://in-soft.co.kr/',
  info: {
    client: '(주)아이엔소프트',
    role: '반응형 웹 디자인 · 퍼블리싱',
    scope: 'PC · Tablet · MO',
    contribution: 100,
    tools: [
      { name: 'Figma', icon: figma },
      { name: 'Photoshop', icon: photoshop },
      { name: 'HTML5', icon: html5 },
      { name: 'CSS3', icon: css3 },
      { name: 'JavaScript', icon: js },
      { name: 'Claude', icon: claude },
    ],
  },
  keyVisual,
  overview: {
    text: '메인, 솔루션(AX OS), 서비스, 사업 실적, 연혁, 회사소개까지 AI 인프라 기업의 브랜드 방향에 맞춰 다크 블루 톤으로 리뉴얼하고 반응형으로 퍼블리싱했습니다.',
    points: [
      { title: '다크 블루 톤 리뉴얼', desc: 'AI 인프라 기업의 브랜드 방향에 맞춘 색과 분위기' },
      { title: '6개 메뉴 전체 설계', desc: '메인 · 솔루션 · 서비스 · 사업 실적 · 연혁 · 회사소개' },
      { title: '반응형 퍼블리싱', desc: 'PC · Tablet · MO 세 해상도에 맞춘 구현' },
    ],
  },
  sections: [
    {
      kind: 'block',
      title: 'Main',
      desc: '메인 화면 전체. 히어로부터 서비스, 솔루션, 회사 소개, 고객사까지.',
      shots: [{ image: main1 }, { image: main2 }],
      width: 1440,
      tone: '#061023',
      dark: true,
      stack: true,
    },
    { kind: 'mock', rows: [[mockLaptop], [mockPhone, mockTablet]] },
    {
      kind: 'block',
      title: 'Sub pages',
      desc: '솔루션(AX OS), 서비스, 사업 실적, 연혁, 회사소개 서브 화면.',
      cols: 3,
      crop: true,
      shots: [
        { label: 'AX OS', image: subAxos },
        { label: 'Service', image: subService },
        { label: 'Experiences', image: subExperiences },
        { label: 'Reference', image: subReference },
        { label: 'About us', image: subAbout },
      ],
    },
  ],
  colors: [
    { name: 'Base', hex: '#070C17' },
    { name: 'Navy', hex: '#031428' },
    { name: 'Surface', hex: '#0E1726' },
    { name: 'Point', hex: '#2F8FEF' },
    { name: 'Light', hex: '#F6F7FA' },
  ],
})
