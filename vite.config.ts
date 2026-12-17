import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: './',
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@use "@/styles/variables" as *;\n@use "@/styles/mixins" as *;\n`,
      },
    },
  },
  // 멀티 페이지: 메인 포트폴리오 + 랜딩페이지 10종 + 케이스 스터디 10종
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        siteA: fileURLToPath(new URL('./sites/a/index.html', import.meta.url)),
        siteB: fileURLToPath(new URL('./sites/b/index.html', import.meta.url)),
        siteC: fileURLToPath(new URL('./sites/c/index.html', import.meta.url)),
        siteD: fileURLToPath(new URL('./sites/d/index.html', import.meta.url)),
        siteE: fileURLToPath(new URL('./sites/e/index.html', import.meta.url)),
        siteF: fileURLToPath(new URL('./sites/f/index.html', import.meta.url)),
        siteG: fileURLToPath(new URL('./sites/g/index.html', import.meta.url)),
        siteH: fileURLToPath(new URL('./sites/h/index.html', import.meta.url)),
        siteI: fileURLToPath(new URL('./sites/i/index.html', import.meta.url)),
        siteJ: fileURLToPath(new URL('./sites/j/index.html', import.meta.url)),
        caseA: fileURLToPath(new URL('./case/a/index.html', import.meta.url)),
        caseB: fileURLToPath(new URL('./case/b/index.html', import.meta.url)),
        caseC: fileURLToPath(new URL('./case/c/index.html', import.meta.url)),
        caseD: fileURLToPath(new URL('./case/d/index.html', import.meta.url)),
        caseE: fileURLToPath(new URL('./case/e/index.html', import.meta.url)),
        caseF: fileURLToPath(new URL('./case/f/index.html', import.meta.url)),
        caseG: fileURLToPath(new URL('./case/g/index.html', import.meta.url)),
        caseH: fileURLToPath(new URL('./case/h/index.html', import.meta.url)),
        caseI: fileURLToPath(new URL('./case/i/index.html', import.meta.url)),
        caseJ: fileURLToPath(new URL('./case/j/index.html', import.meta.url)),
        web: fileURLToPath(new URL('./web/index.html', import.meta.url)),
        ppt: fileURLToPath(new URL('./ppt/index.html', import.meta.url)),
        branding: fileURLToPath(new URL('./branding/index.html', import.meta.url)),
        gongjiyeon: fileURLToPath(new URL('./gongjiyeon/index.html', import.meta.url)),
        // 리뉴얼 이전 메인 포트폴리오
        old: fileURLToPath(new URL('./old/index.html', import.meta.url)),
        // 리뉴얼 WORKS 카테고리 상세 페이지 (works/<slug>/)
        renewalWorks_web: fileURLToPath(new URL('./works/web/index.html', import.meta.url)),
        renewalWorks_app: fileURLToPath(new URL('./works/app/index.html', import.meta.url)),
        renewalWorks_ppt: fileURLToPath(new URL('./works/ppt/index.html', import.meta.url)),
        renewalWorks_branding: fileURLToPath(new URL('./works/branding/index.html', import.meta.url)),
        renewalWorks_detail: fileURLToPath(new URL('./works/detail/index.html', import.meta.url)),
        renewalWorks_content: fileURLToPath(new URL('./works/content/index.html', import.meta.url)),
        renewalWorks_print: fileURLToPath(new URL('./works/print/index.html', import.meta.url)),
        // 작업 상세 페이지 (works/<분야>/<작업>/)
        renewalWeb_insoft: fileURLToPath(new URL('./works/web/insoft/index.html', import.meta.url)),
        renewalWeb_lgu: fileURLToPath(new URL('./works/web/lgu/index.html', import.meta.url)),
        renewalWeb_skb: fileURLToPath(new URL('./works/web/skb/index.html', import.meta.url)),
        renewalWeb_ex: fileURLToPath(new URL('./works/web/ex/index.html', import.meta.url)),
        renewalWeb_dapa: fileURLToPath(new URL('./works/web/dapa/index.html', import.meta.url)),
        renewalWeb_mofa: fileURLToPath(new URL('./works/web/mofa/index.html', import.meta.url)),
        renewalWeb_om: fileURLToPath(new URL('./works/web/om/index.html', import.meta.url)),
        renewalWeb_banimani: fileURLToPath(new URL('./works/web/banimani/index.html', import.meta.url)),
        renewalWeb_deep: fileURLToPath(new URL('./works/web/deep/index.html', import.meta.url)),
        renewalWeb_corp: fileURLToPath(new URL('./works/web/corp/index.html', import.meta.url)),
        renewalApp_banimani: fileURLToPath(new URL('./works/app/banimani/index.html', import.meta.url)),
        renewalApp_groundk: fileURLToPath(new URL('./works/app/groundk/index.html', import.meta.url)),
        renewalApp_d2b: fileURLToPath(new URL('./works/app/d2b/index.html', import.meta.url)),
        renewalPpt_joseon: fileURLToPath(new URL('./works/ppt/joseon/index.html', import.meta.url)),
        renewalPpt_definite: fileURLToPath(new URL('./works/ppt/definite/index.html', import.meta.url)),
        renewalPpt_npo: fileURLToPath(new URL('./works/ppt/npo/index.html', import.meta.url)),
        renewalPpt_harness: fileURLToPath(new URL('./works/ppt/harness/index.html', import.meta.url)),
        renewalPpt_om: fileURLToPath(new URL('./works/ppt/om/index.html', import.meta.url)),
        renewalBranding_banimani: fileURLToPath(new URL('./works/branding/banimani/index.html', import.meta.url)),
        renewalBranding_modeny: fileURLToPath(new URL('./works/branding/modeny/index.html', import.meta.url)),
        renewalWeb_corazon: fileURLToPath(new URL('./works/web/corazon/index.html', import.meta.url)),
        renewalWeb_ondo: fileURLToPath(new URL('./works/web/ondo/index.html', import.meta.url)),
        renewalWeb_olea: fileURLToPath(new URL('./works/web/olea/index.html', import.meta.url)),
        renewalWeb_mova: fileURLToPath(new URL('./works/web/mova/index.html', import.meta.url)),
        renewalWeb_lumen: fileURLToPath(new URL('./works/web/lumen/index.html', import.meta.url)),
        renewalWeb_lithe: fileURLToPath(new URL('./works/web/lithe/index.html', import.meta.url)),
        renewalWeb_noru: fileURLToPath(new URL('./works/web/noru/index.html', import.meta.url)),
        renewalWeb_portfolio: fileURLToPath(new URL('./works/web/portfolio/index.html', import.meta.url)),
        renewalWeb_radar: fileURLToPath(new URL('./works/web/radar/index.html', import.meta.url)),
        renewalPop_nh: fileURLToPath(new URL('./works/pop/nh/index.html', import.meta.url)),
        renewalPop_print: fileURLToPath(new URL('./works/pop/print/index.html', import.meta.url)),
      },
    },
  },
})
