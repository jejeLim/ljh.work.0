// 포트폴리오 사이트 리뉴얼 · 기획부터 개발까지 — 작업 상세 (Figma: Detail — web/12)
// 상단(타이틀·정보·대표 이미지)과 하단(이전/다음)은 공통 템플릿, 00~08 과정 단계는 이 폴더의 Step으로 그린다.
import type { ReactNode } from 'react'
import { imagesOf, renderDetail, toolIcons } from '../../../detail/ProjectDetail'
import s from './Portfolio.module.scss'

const img = imagesOf('web-portfolio')

const PHASE = { 기획: '#6c5ba6', 디자인: '#3e8c75', 개발: '#2f5fd0', 운영: '#c46a2b' } as const
type Phase = keyof typeof PHASE

function Step(p: { num: string; title: string; sub: string; text: string; points: string[]; tone?: 'gray' | 'dark'; children: ReactNode }) {
  return (
    <section className={`${s.step} ${p.tone ? s[p.tone] : ''}`}>
      <div className={s.head}>
        <div>
          <p className={s.num}>{p.num}</p>
          <h2 className={s.title}>{p.title}</h2>
          <p className={s.sub}>{p.sub}</p>
        </div>
        <div className={s.headBody}>
          <p className={s.text}>{p.text}</p>
          <ul className={s.points}>
            {p.points.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>
      {p.children}
    </section>
  )
}

// 피그마 캔버스처럼 꾸민 회색 영역 — 시안 캡처 한 장을 화면 끝까지
const Canvas = ({ src, alt }: { src: string; alt: string }) => <img className={s.canvas} src={src} alt={alt} loading="lazy" />

const DIAGRAMS = [
  { label: 'PROBLEM', title: '찾기 어려운 포트폴리오', desc: '작업이 한 줄로 길게 나열되어 원하는 분야를 찾으려면 계속 스크롤해야 했습니다.' },
  { label: 'GOAL', title: '빠르게 찾고, 바로 이해', desc: '분야별로 바로 골라 보고, 프로젝트마다 역할·범위·기여도를 한눈에 보이게 합니다.' },
  { label: 'DIRECTION', title: 'Works 중심 · 반응형', desc: 'Works 섹션을 가장 크게 두고 PC·태블릿·모바일 모두에서 보기 쉬운 레이아웃으로 구성합니다.' },
]

const STAGES: { en: string; ko: string; phase: Phase }[] = [
  { en: 'Sketch', ko: '노트 스케치', phase: '기획' },
  { en: 'Wireframe', ko: '와이어프레임', phase: '기획' },
  { en: 'Feedback', ko: '피드백 반영', phase: '운영' },
  { en: 'Design', ko: '디자인 시안', phase: '디자인' },
  { en: 'Responsive', ko: '반응형 시안', phase: '디자인' },
  { en: 'Assets', ko: '썸네일 · 상세페이지', phase: '디자인' },
  { en: 'Develop', ko: 'React 개발', phase: '개발' },
  { en: 'Launch', ko: '배포 · 운영', phase: '운영' },
]

const SECTION_MAP = [
  ['Hero', '메인 소개'],
  ['Works', '분야별 목록 · 상세 연동'],
  ['Skill & Tools', '역량 + 툴 아이콘'],
  ['Career', '이력 · 협업 개발자'],
  ['Brands', '함께한 브랜드 로고'],
  ['Footer', '문의 · 연락처'],
]

const FEEDBACK = [
  ['Works 아래에 프로젝트 상세 섹션을 따로 둠', 'Works 안에서 분야 탭을 누르면 프로젝트 카드가 바로 바뀜', '휠을 계속 내려야 하는 불편 제거'],
  ['인트로에 작업 보기 · 문의 버튼', '버튼을 빼고 서브 소개 문구로 대체', '첫 화면에서 누구인지 먼저 전달'],
  ['Skill & Tools를 텍스트로만 나열', '기획 UX → UI 디자인 → 브랜딩 → 웹 퍼블리싱 4단계 + 툴 로고 아이콘', '기획부터 퍼블리싱까지 가능하다는 인상'],
  ['이력과 협업 개발자를 한 섹션에', '본인 이력만 남기고 협업 개발자는 아래에 간단히', '내 경력이 먼저 읽히도록'],
  ['프로젝트 문의만 있는 상단 메뉴', '문의 옆에 인스타그램 바로가기 추가', '작업 피드를 바로 볼 수 있게'],
  ['푸터에 카카오톡 ID · 전화걸기', '카카오톡 ID를 누르면 친구추가, 전화걸기 삭제', '문의 단계를 한 번으로 줄임'],
  ['상세페이지 정보에 기간 표시', '기간 삭제, 기여도(%) 추가, Tools는 아이콘만', '클라이언트가 궁금한 정보만 남김'],
]

const STACK = [
  ['Build', 'Vite · React · TypeScript'],
  ['Style', 'SCSS Modules · 반응형 4단계'],
  ['Data', '프로젝트별 데이터 파일 → 공통 상세 템플릿'],
  ['Deploy', 'GitHub Pages'],
  ['Output', '웹 사이트 + PDF 포트폴리오'],
]

const steps: ReactNode = (
  <>
    <Step
      tone="gray"
      num="00"
      title="Overview"
      sub="왜 다시 만들었나"
      text="기존 포트폴리오는 작업을 보려면 스크롤을 길게 내려야 했고, 프로젝트 정보가 흩어져 있었습니다. 방문한 클라이언트가 원하는 작업을 빠르게 찾고 바로 이해하도록, 사이트 구조부터 다시 설계했습니다."
      points={['사이트 분석부터 기획, 디자인, 개발, 배포, 운영까지 한 사람이 끝까지 맡은 프로젝트', 'UX 문제를 먼저 정의하고, 그 답을 UI와 코드로 옮기는 흐름']}
    >
      <ul className={s.diagrams}>
        {DIAGRAMS.map((d, i) => (
          <li key={d.label}>
            <img src={img(`diagram-${i + 1}`)} alt="" loading="lazy" />
            {i < 2 && <img className={s.diagramArrow} src={img('arrow')} alt="" width={28} height={14} />}
            <p className={s.label}>{d.label}</p>
            <strong>{d.title}</strong>
            <p>{d.desc}</p>
          </li>
        ))}
      </ul>

      <div className={s.processHead}>
        <p className={s.label}>PROCESS</p>
        <ul className={s.legend}>
          {(Object.keys(PHASE) as Phase[]).map((k) => (
            <li key={k} style={{ color: PHASE[k] }}>
              {k}
            </li>
          ))}
        </ul>
      </div>
      <ol className={s.stages}>
        {STAGES.map((st, i) => (
          <li key={st.en} style={{ color: PHASE[st.phase] }}>
            <span className={s.stageShot}>
              <img src={img(`stage-${i + 1}`)} alt="" loading="lazy" />
              {i < 7 && <img className={s.stageArrow} src={img('stage-arrow')} alt="" width={12} height={14} />}
            </span>
            <span className={s.stageNum}>{String(i + 1).padStart(2, '0')}</span>
            <span className={s.stageEn}>{st.en}</span>
            <strong>{st.ko}</strong>
            <span className={s.stagePhase}>{st.phase}</span>
          </li>
        ))}
      </ol>
    </Step>

    <Step
      num="01"
      title="Sketch"
      sub="노트 스케치"
      text="와이어프레임을 그리기 전에 노트에 섹션 순서부터 적었습니다. 처음에는 Works만 구체적으로 그리고 나머지는 칸만 나눴고, 다시 그리면서 섹션마다 들어갈 내용을 정리했습니다."
      points={['[0] 히어로(메인)  [1] Works List — 상세페이지 연동  [2] Skill & Tools — 텍스트 + 이미지', '[3] Career — 이력, 협업 개발자  [4] Brands — 로고 이미지  [5] Footer — 연락처']}
    >
      <div className={s.sketch}>
        <figure>
          <img src={img('sketch-1')} alt="첫 메모 스케치" loading="lazy" />
          <figcaption>첫 메모 — 섹션 순서만 나누고 Works 목록부터 그리기</figcaption>
        </figure>
        <figure>
          <img src={img('sketch-2')} alt="다시 그린 메모 스케치" loading="lazy" />
          <figcaption>다시 그린 메모 — 섹션별 구성과 들어갈 내용 정리</figcaption>
        </figure>
        <div className={s.list}>
          <p className={s.label}>SECTION MAP</p>
          <ol>
            {SECTION_MAP.map(([en, ko], i) => (
              <li key={en}>
                <span className={s.listNum}>{i}</span>
                <span>
                  <b>{en}</b>
                  <span>{ko}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Step>

    <Step
      num="02"
      title="Wireframe"
      sub="와이어프레임"
      text="메모를 바탕으로 메인과 프로젝트 상세페이지를 PC(1440)와 모바일(390)로 나눠 그렸습니다. 상세페이지는 소이정 · Plus X 상세페이지의 구조를 참고해 정보와 이미지의 순서를 잡았습니다."
      points={['메인: Works → Skill & Tools → 이력 → 함께한 브랜드 → 푸터', '상세: 타이틀 · 프로젝트 정보(역할 · 범위 · 기여도 · Tools) → 대표 이미지 → 내용 이미지']}
    >
      <Canvas src={img('wireframe')} alt="메인 · 상세 와이어프레임 (PC 1440 · 모바일 390)" />
    </Step>

    <Step
      num="03"
      title="Feedback"
      sub="와이어프레임 변경"
      text="클라이언트가 사이트에 들어와서 작업을 찾고 문의하기까지의 동선을 직접 따라가 보며 와이어프레임을 두 차례 고쳤습니다. 운영하는 사람의 시선으로 불편한 지점을 찾아 구조를 바꿨습니다."
      points={['1차 · 2차 와이어프레임 피드백과 상세페이지 피드백을 반영']}
    >
      <table className={s.feedback}>
        <thead>
          <tr>
            <th>PIN</th>
            <th>BEFORE</th>
            <th aria-hidden="true" />
            <th className={s.after}>AFTER</th>
            <th>WHY</th>
          </tr>
        </thead>
        <tbody>
          {FEEDBACK.map(([before, after, why], i) => (
            <tr key={before}>
              <td>
                <span className={s.pin}>{i + 1}</span>
              </td>
              <td className={s.before}>{before}</td>
              <td className={s.to} aria-hidden="true">
                →
              </td>
              <td className={s.afterText}>{after}</td>
              <td className={s.why}>{why}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Step>

    <Step
      num="04"
      title="Design"
      sub="디자인 시안"
      text="참고 이미지 3장을 합쳐 하나의 시안을 만들고, 다른 참고 이미지로 다시 디자인한 뒤 피드백을 반영해 1920 시안으로 확정했습니다."
      points={[
        '히어로 키 이미지를 빼고, 배경에 움직이는 그라데이션 효과',
        '이름과 Skill & Tools 제목은 살짝 기울인 세리프, 숫자는 그래픽적인 폰트',
        '카드의 01 · 02 넘버링을 빼고 키워드는 #해시태그로',
        'Skill 01~04는 두 개씩 나눈 박스와 아이콘으로',
      ]}
    >
      <Canvas src={img('design')} alt="디자인 시안 1 · 시안 2 · 최종 1920 시안" />
    </Step>

    <Step
      num="05"
      title="Responsive"
      sub="반응형 시안"
      text="1920 → 1440 → 태블릿(768) → 모바일(390) 순서로 시안을 만들었습니다. 모바일에서는 화면이 좁은 만큼 Works를 보는 방식을 따로 설계했습니다."
      points={[
        'Works 탭은 한눈에 다 보이게, 목록 대신 전체 폭 이미지 + 아래 썸네일 미리보기',
        '이미지 양옆 옅은 넘김 화살표, 첫 이미지에서는 왼쪽을 비활성처럼',
        '긴 제목은 단어가 잘리지 않게 줄바꿈, "자세히"는 누르기 쉬운 전체 폭 버튼',
        '메뉴는 햄버거 · X 아이콘으로 열고 닫는 화면까지',
      ]}
    >
      <Canvas src={img('responsive')} alt="반응형 시안 (PC 1920 · 태블릿 768 · 모바일 390 · 메뉴 열림)" />
    </Step>

    <Step
      num="06"
      title="Assets"
      sub="썸네일 · 상세페이지 제작"
      text="시안에 들어갈 이미지는 기존 포트폴리오 이미지를 다시 쓰지 않고 새로 만들었습니다. 작업마다 썸네일과 상세페이지를 같은 규칙으로 제작해 사이트 전체의 톤을 맞췄습니다."
      points={[
        '29개 프로젝트의 썸네일과 1920 상세페이지를 직접 제작',
        '목업은 실제 촬영처럼 실사화하고, 실제 홈페이지 화면은 다시 그리지 않고 그대로 사용',
        '보안이 필요한 화면은 블러와 안내 문구로 처리',
        '썸네일 작업본을 시안에 연결해 수정하면 바로 반영되도록 구성',
      ]}
    >
      <Canvas src={img('assets')} alt="썸네일 작업 보드와 상세페이지 시안" />
    </Step>

    <Step
      tone="dark"
      num="07"
      title="Develop"
      sub="React로 직접 개발"
      text="확정한 시안을 Vite + React + TypeScript로 직접 개발했습니다. 프로젝트마다 데이터 파일 하나만 만들면 같은 상세페이지 템플릿으로 화면이 만들어지도록 구조를 잡았습니다."
      points={[
        '상세페이지 템플릿 컴포넌트 하나로 29개 프로젝트 페이지 생성',
        'SCSS Modules로 섹션별 스타일 분리, 1920 · 1440 · 768 · 390 반응형',
        'GitHub Pages로 배포하고, 같은 데이터로 PDF 포트폴리오까지 출력',
      ]}
    >
      <div className={s.develop}>
        <img src={img('code')} alt="프로젝트 데이터 파일 코드 예시" loading="lazy" />
        <div className={`${s.list} ${s.stack}`}>
          <p className={s.label}>STACK</p>
          <dl>
            {STACK.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Step>

    <Step
      num="08"
      title="Launch"
      sub="배포와 운영"
      text="배포한 뒤에도 직접 보면서 고치고 있습니다. 작업이 늘면 데이터 파일과 이미지만 추가하면 되고, 피드백은 피그마에서 고친 뒤 코드에 바로 반영합니다."
      points={[
        'jejelim.github.io/ljh.work.0',
        '새 프로젝트는 썸네일 · 상세 이미지 · 데이터 파일 추가로 바로 반영',
        '인스타그램(@j.mo_od)과 PDF 포트폴리오를 같은 작업물로 함께 관리',
      ]}
    >
      <div className={s.launch}>
        <figure>
          <img src={img('launch-pc')} alt="배포된 메인 화면 (PC)" loading="lazy" />
          <figcaption>PC — 메인</figcaption>
        </figure>
        <figure>
          <img src={img('launch-mo')} alt="배포된 메인 화면 (모바일)" loading="lazy" />
          <figcaption>Mobile — 메인</figcaption>
        </figure>
        <figure>
          <img src={img('launch-menu')} alt="모바일 메뉴 열림 화면" loading="lazy" />
          <figcaption>Mobile — 메뉴</figcaption>
        </figure>
      </div>
    </Step>
  </>
)

renderDetail({
  href: 'works/web/portfolio/',
  category: 'WEB DESIGN & PUBLISHING',
  title: ['포트폴리오 사이트 리뉴얼', '기획부터 개발까지'],
  summary:
    '노트 스케치에서 시작해 와이어프레임, 피드백 반영, 디자인 시안, 반응형, 이미지 제작, React 개발과 배포까지 포트폴리오 사이트 전 과정을 혼자 기획하고 만들었습니다.',
  tags: ['UX기획', '와이어프레임', 'UI디자인', 'React', '반응형', '운영'],
  info: {
    client: '개인 프로젝트 · 운영',
    role: '기획 · UX/UI 디자인 · 개발',
    scope: 'PC · Tablet · MO',
    contribution: 100,
    tools: toolIcons('figma', 'react', 'typescript', 'scss', 'vscode'),
  },
  keyVisual: img('key-visual'),
  sections: [{ kind: 'custom', node: steps }],
})
