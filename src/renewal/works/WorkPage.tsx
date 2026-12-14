// WORKS 카테고리 상세 페이지 공통 틀. 각 카테고리 폴더(works/<slug>/main.tsx)가 이걸 불러 렌더한다.
// 카테고리마다 내용을 따로 만들 때는 해당 폴더의 main.tsx에서 이 틀 대신 전용 컴포넌트를 렌더하면 된다.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@/styles/global.scss'
import { TAB_DEFS } from '../data'
import s from './WorkPage.module.scss'

export function WorkPage({ slug }: { slug: string }) {
  const def = TAB_DEFS.find((t) => t.slug === slug)!
  return (
    <div className={s.page}>
      <header className={s.header}>
        <a href="../../" className={s.logo}>
          Lim Jihye<span className={s.dot}>.</span>
        </a>
        <a href={`../../?tab=${slug}#works`} className={s.back}>
          ← WORKS
        </a>
      </header>
      <main className={s.main}>
        <p className={s.eyebrow}>WORKS · {def.id}</p>
        <h1 className={s.title}>{def.label}</h1>
      </main>
    </div>
  )
}

export function renderWorkPage(slug: string) {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <WorkPage slug={slug} />
    </StrictMode>,
  )
}
