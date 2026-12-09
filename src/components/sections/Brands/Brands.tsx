import { Reveal } from '@/components/ui/Reveal/Reveal'
import s from './Brands.module.scss'

// 메인(/)과 브랜딩(/branding/) 페이지가 함께 쓰는 '함께한 브랜드' 제목 + 로고 그리드
const brandLogos = import.meta.glob<string>('../../../assets/portfolio/brands/*', { eager: true, import: 'default' })
const logo = (file: string) => brandLogos[`../../../assets/portfolio/brands/${file}`]

// Figma Brands: 190×104 타일, 로고는 시안 크기 그대로 가운데 배치. crop = 원본 이미지에서 로고 부분만 잘라 보여주는 위치(%)
const BRANDS: { name: string; file: string; w: number; h: number; crop?: [w: number, h: number, left: number, top: number]; dark?: boolean; multiply?: boolean }[] = [
  { name: 'LG U+', file: 'lguplus.svg', w: 118, h: 32.5 },
  { name: 'SK브로드밴드', file: '', w: 122, h: 40 },
  { name: '외교부', file: 'mofa.png', w: 140, h: 40.1 },
  { name: '국방부', file: 'mnd.png', w: 140, h: 35.5 },
  { name: '한국도로공사서비스', file: 'exs.png', w: 140, h: 18.4 },
  { name: 'S&I Corp.', file: 'sni.png', w: 99.7, h: 40 },
  { name: '외교부 행정전자서명 인증관리센터', file: 'mofa-gpki.png', w: 140, h: 38.1 },
  { name: 'NH선물', file: 'nhfutures.png', w: 140, h: 33.3 },
  { name: 'Banimani', file: 'banimani.jpg', w: 125.6, h: 40, crop: [221.24, 903.38, -99.7, -30.29] },
  { name: 'Dfinite', file: 'dfinite.png', w: 118, h: 32.9 },
  { name: '케이사인', file: 'ksign.png', w: 140, h: 21.3 },
  { name: '엠랩', file: 'mlab.png', w: 52, h: 52 },
  { name: 'Joseon Global', file: 'joseon.png', w: 83.2, h: 52, multiply: true },
  { name: '그라운드케이', file: 'groundk.png', w: 84, h: 24.4 },
  { name: '아이엔소프트', file: 'insoft.png', w: 117, h: 44 },
  // 흰색 로고라 어두운 타일
  { name: '딥에이전시', file: 'deepagency.png', w: 133, h: 28, dark: true },
]

// SK브로드밴드 로고는 시안에서 벡터 3조각으로 나뉘어 있어 위치(inset %)대로 겹쳐 놓는다
const SKB_PARTS: [file: string, left: number, top: number, w: number, h: number][] = [
  ['skb-union.svg', 0, 56.24, 23, 43.6],
  ['skb-wing.svg', 14.72, 0.63, 26.33, 65.35],
  ['skb-union2.svg', 30.23, 64.37, 69.77, 35.13],
]

function BrandLogo({ b }: { b: (typeof BRANDS)[number] }) {
  const size = { width: b.w, height: b.h }
  if (!b.file)
    return (
      <span role="img" aria-label={b.name} className={s.crop} style={size}>
        {SKB_PARTS.map(([f, left, top, w, h]) => (
          <img key={f} src={logo(f)} alt="" style={{ left: `${left}%`, top: `${top}%`, width: `${w}%`, height: `${h}%` }} />
        ))}
      </span>
    )
  if (b.crop) {
    const [w, h, left, top] = b.crop
    return (
      <span className={s.crop} style={size}>
        <img src={logo(b.file)} alt={b.name} style={{ width: `${w}%`, height: `${h}%`, left: `${left}%`, top: `${top}%` }} />
      </span>
    )
  }
  return <img src={logo(b.file)} alt={b.name} {...size} className={b.multiply ? s.multiply : undefined} />
}

export function BrandGrid() {
  return (
    <>
      <Reveal as="h2" className={s.title}>
        함께한 브랜드 <span>Brands I’ve worked with</span>
      </Reveal>
      <ul className={s.grid}>
        {BRANDS.map((b, i) => (
          <Reveal as="li" variant="fade" key={b.name} delay={(i % 6) * 50} className={b.dark ? `${s.tile} ${s.tileDark}` : s.tile}>
            <BrandLogo b={b} />
          </Reveal>
        ))}
      </ul>
    </>
  )
}
