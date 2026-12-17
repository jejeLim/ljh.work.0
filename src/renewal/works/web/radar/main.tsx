// 나라장터 입찰레이더 · 기획부터 개발까지 — 작업 상세 (Figma: Detail — web/13)
// 단계 머리글(번호·제목·설명)은 web/12와 같은 스타일, 회색 밴드 안의 문서·브라우저 화면은 이 폴더 스타일
import type { ReactNode } from 'react'
import { imagesOf, renderDetail, toolIcons } from '../../../detail/ProjectDetail'
import p from '../portfolio/Portfolio.module.scss'
import s from './Radar.module.scss'
import dot from '@/assets/renewal/detail/web-radar/dot.svg'
import dotDark from '@/assets/renewal/detail/web-radar/dot-dark.svg'
import arrowRight from '@/assets/renewal/detail/web-radar/arrow-right.svg'
import arrowRightGray from '@/assets/renewal/detail/web-radar/arrow-right-gray.svg'
import arrowDown from '@/assets/renewal/detail/web-radar/arrow-down.svg'
import arrowQuery from '@/assets/renewal/detail/web-radar/arrow-query.svg'

const img = imagesOf('web-radar')
const HOST = 'g2b-monitor.jhlim-703.workers.dev'

function Step(q: { num: string; title: string; sub: string; text: string; points: string[]; tone?: 'blue'; children: ReactNode; after?: ReactNode }) {
  return (
    <section className={`${p.step} ${s.step}`}>
      <div className={`${p.head} ${s.head}`}>
        <div>
          <p className={p.num}>{q.num}</p>
          <h2 className={p.title}>{q.title}</h2>
          <p className={p.sub}>{q.sub}</p>
        </div>
        <div className={p.headBody}>
          <p className={p.text}>{q.text}</p>
          <ul className={p.points}>
            {q.points.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className={`${s.band} ${q.tone ? s[q.tone] : ''}`}>{q.children}</div>
      {q.after}
    </section>
  )
}

// 브라우저 창 모양 캡처 (주소창 + 화면). path가 없으면 주소창 없이 점만
function Browser({ path, name, alt, dark }: { path?: string; name: string; alt: string; dark?: boolean }) {
  const d = dark ? dotDark : dot
  return (
    <div className={`${s.browser} ${dark ? s.browserDark : ''}`}>
      <div className={`${s.bar} ${path ? '' : s.barPlain}`}>
        <span className={s.dots}>
          <img src={d} alt="" width={11} height={11} />
          <img src={d} alt="" width={11} height={11} />
          <img src={d} alt="" width={11} height={11} />
        </span>
        {path && <span className={s.url}>{HOST + path}</span>}
      </div>
      <img src={img(name)} alt={alt} loading="lazy" />
    </div>
  )
}

// 기획·설계 문서 캡처 + 캡션
const Doc = ({ name, caption }: { name: string; caption: string }) => (
  <figure className={s.doc}>
    <img src={img(name)} alt={caption} loading="lazy" />
    <figcaption>{caption}</figcaption>
  </figure>
)

const STATS = [
  ['54', '개', '커밋 · 페이지와 기능 단위'],
  ['10', '분', '공고 자동 수집 주기'],
  ['18', '개', 'DB 스키마 마이그레이션'],
  ['6', '개', '런타임 라이브러리'],
]

const STACK = [
  ['프론트엔드', 'React 19 · TypeScript · Vite · React Router 7 · TanStack Query 5 · CSS Modules'],
  ['서버 · 배포', 'Cloudflare Workers (Assets · Cron · Secrets) · GitHub main push 자동 배포'],
  ['DB · 인증', 'Supabase — PostgreSQL · Auth · RLS · 트리거 · pg_net'],
  ['알림 · 품질', 'Web Push (VAPID) · Service Worker · oxlint · tsc · RLS 테스트'],
]

const DEV_POINTS = [
  ['API 한도 안에서 안정적으로', '나라장터 API는 하루 1,000건까지만 호출할 수 있어, 10분 주기 수집기만 API를 부르고 화면은 저장된 데이터만 봅니다. 사용자가 늘어도 호출 수는 그대로입니다.'],
  ['디자인을 그대로 코드로', 'Figma 화면 ID(SC-xx)를 코드의 화면 ID로 그대로 쓰고, 색 · 글자 · 모서리는 디자인 토큰과 공통 컴포넌트로 옮겼습니다. 색은 하드코딩하지 않았습니다.'],
  ['3단계 반응형', 'PC는 사이드바, 태블릿은 레일, 모바일은 앱바와 탭바. 세 가지 내비게이션이 메뉴 정의 하나를 함께 씁니다.'],
]

// 서비스 구조도 — 시안 1100×700 좌표 그대로, 컨테이너 폭에 맞춰 줄어든다
const architecture = (
  <div className={s.archScroll}>
    <div className={s.arch}>
      <p className={s.eyebrow}>SYSTEM ARCHITECTURE</p>
      <h3 className={s.archTitle}>서비스 구조</h3>
      <p className={s.archDesc}>화면은 API를 직접 부르지 않고, 수집기가 저장한 데이터만 조회합니다.</p>

      <img className={s.aQuery} src={arrowQuery} alt="" width={812} height={110} />
      <p className={`${s.aLabel} ${s.aQueryLabel}`}>로그인 · 데이터 조회 (공개 키 + 권한 규칙)</p>

      <div className={`${s.node} ${s.nBrowser}`}>
        <strong>브라우저</strong>
        <p>React 화면<br />PC · 태블릿 · 모바일</p>
      </div>
      <img className={s.aReq} src={arrowRightGray} alt="" width={146} height={16} />
      <p className={`${s.aLabel} ${s.aReqLabel}`}>화면 · 관리 요청</p>

      <div className={s.worker}>
        <strong>Cloudflare Worker</strong>
        <p>하나의 Worker가 화면 · API · 수집을 모두 맡습니다</p>
        <ul>
          <li>정적 화면 서빙</li>
          <li>/api/admin&nbsp;&nbsp;관리 API</li>
          <li>/api/push&nbsp;&nbsp;웹 푸시 발송</li>
          <li>Cron&nbsp;&nbsp;10분 수집기</li>
        </ul>
      </div>

      <img className={s.aSave} src={arrowRight} alt="" width={146} height={16} />
      <p className={`${s.aLabel} ${s.point} ${s.aSaveLabel}`}>저장</p>
      <div className={`${s.node} ${s.nDb}`}>
        <strong>Supabase</strong>
        <p>PostgreSQL · 로그인<br />행 단위 권한(RLS)</p>
      </div>

      <img className={s.aCollect} src={arrowRight} alt="" width={146} height={16} />
      <p className={`${s.aLabel} ${s.point} ${s.aCollectLabel}`}>10분마다 수집</p>
      <div className={`${s.node} ${s.nApi}`}>
        <strong>나라장터 API</strong>
        <p>공공데이터포털<br />입찰공고 · 낙찰정보</p>
      </div>

      <img className={s.aPush} src={arrowDown} alt="" width={16} height={46} />
      <p className={`${s.aLabel} ${s.point} ${s.aPushLabel}`}>Web Push</p>
      <p className={s.pushPill}>스마트폰 · PC 푸시 알림</p>
    </div>
  </div>
)

const steps: ReactNode = (
  <>
    <div className={s.kv}>
      <div className={`${s.kvShot} ${s.kvDash}`}>
        <Browser path="/" name="dash" alt="입찰레이더 대시보드" />
      </div>
      <div className={`${s.kvShot} ${s.kvDetail}`}>
        <Browser path="/bids/64251" name="kv-detail-dark" alt="공고 상세 (다크 모드)" dark />
      </div>
      <div className={`${s.kvShot} ${s.kvNoti}`}>
        <Browser path="/notifications" name="notifications" alt="알림 센터" />
      </div>
    </div>

    <Step
      num="00"
      title="Overview"
      sub="왜 만들었나"
      text="나라장터에서 회사 관련 공고를 사람이 직접 찾다 보니 정정 공고나 재공고를 놓치기 쉬웠고, 담당자 · 검토 여부 · 입찰 결과가 여러 곳에 흩어져 진행상태를 보기 어려웠습니다. 그래서 '빠르게 파악하고, 진행상태는 한눈에'를 모든 화면과 기능의 기준으로 삼았습니다."
      points={['10분마다 공고를 자동 수집하고, 키워드로 회사 관련 공고만 골라내기', '정정 · 재공고 변동 감지, 알림 센터와 스마트폰 푸시 알림']}
    >
      <div className={s.two}>
        <Doc name="plan-problem" caption="프로젝트 개요 — 주요 문제점" />
        <Doc name="plan-solution" caption="프로젝트 개요 — 해결 방향" />
      </div>
    </Step>

    <Step
      num="01"
      title="Planning"
      sub="기획 문서"
      text="개요 슬라이드로 배경과 문제, 해결 방향을 정리한 뒤 WBS로 일정을 나눴습니다. API 실데이터를 직접 확인하고 기능 정의와 역할별 권한, 기본 설정까지 문서로 확정했습니다."
      points={['개요 14장 + 기획 문서 5장 (WBS · API 확인 · 기능 정의 · 권한)', '삭제 대신 보관, 수정 이력 보존 등 운영 규칙까지 정의']}
    >
      <div className={s.two}>
        <Doc name="plan-feature" caption="기획 04 — 기능 정의" />
        <Doc name="plan-wbs" caption="기획 01 — 개발 일정 (WBS)" />
      </div>
    </Step>

    <Step
      num="02"
      title="Wireframe"
      sub="화면설계 · ERD"
      text="IA로 메뉴 구조를 잡고 로그인부터 관리자 설정까지 화면별 와이어프레임을 그렸습니다. 검색 조건, 상세 탭, 공통 상태 화면까지 나눠 설계하고 데이터 구조는 ERD로 정리했습니다."
      points={['SC-00 ~ SC-11 화면설계와 세부 상태 화면', 'ERD — 사용자 · 공고 · 설정 / 공고 관리 · 입찰 · 알림']}
    >
      <div className={s.two}>
        <Doc name="wf-ia" caption="IA — 메뉴 구조도" />
        <Doc name="wf-dashboard" caption="SC-02 — 대시보드 와이어프레임" />
        <Doc name="wf-bids" caption="SC-03 — 공고 목록 와이어프레임" />
        <Doc name="erd" caption="ERD-01 — 테이블 관계도" />
      </div>
    </Step>

    <Step
      num="03"
      title="Design System"
      sub="디자인 컴포넌트"
      text="회사 톤에 맞춰 밝은 배경에 포인트 컬러 #0072B1 하나만 쓰고, 장식용 그림자와 그라데이션은 뺐습니다. 색 · 글자 · 간격을 토큰으로 정리해 라이트 모드와 다크 모드를 모두 설계했습니다."
      points={['그림자는 드롭다운처럼 떠 있는 요소에만 사용', '라이트 · 다크 모드 지원 — 같은 토큰 이름에 색 값만 바꿔 전체 화면에 적용']}
      after={
        <div className={s.darkBand}>
          <p className={s.darkLabel}>DARK MODE</p>
          <h3 className={s.darkTitle}>다크 모드</h3>
          <p className={s.darkDesc}>모든 화면을 다크 모드로도 만들었습니다. 사용자가 설정한 시스템 테마에 맞춰 자동으로 바뀝니다.</p>
          <div className={`${s.two} ${s.top}`}>
            <Browser name="dark-dash" alt="대시보드 (다크 모드)" dark />
            <Browser name="dark-bids" alt="공고 목록 (다크 모드)" dark />
          </div>
        </div>
      }
    >
      <div className={s.one}>
        <Doc name="ds-foundations" caption="디자인 컴포넌트 — 00 · Foundations (라이트 · 다크 컬러, 타이포그래피, 간격 · 모서리)" />
      </div>
    </Step>

    <Step
      num="04"
      title="Dashboard"
      sub="대시보드"
      text="로그인하면 오늘 올라온 회사 관련 신규 공고, 마감 임박, 검토 중, 이번 달 참여 현황부터 봅니다. 아래에서 신규 · 마감 임박 · 변동 공고와 담당자별 진행 상황을 한 번에 확인합니다."
      points={['KPI 카드에서 해당 조건의 공고 목록으로 바로 이동', '상단에 수집 상태와 마지막 수집 시각 표시']}
    >
      <Browser path="/" name="dash" alt="대시보드 화면" />
    </Step>

    <Step
      num="05"
      title="Bids"
      sub="공고 목록 · 상세"
      text="회사 관련 공고와 전체 공고를 나눠 보고 기관 · 금액 · 상태 · 기간으로 좁히거나 열별로 정렬합니다. IITP, NIPA 같은 기관 약칭으로도 검색됩니다. 상세에서는 공고 정보와 선별 근거를 보고 검토 상태와 담당자를 바로 정합니다."
      points={['변경 이력 · 메모 · 확인 이력 · 입찰 내용 · 개찰 결과 탭', '스크랩 · PDF 보고서 · 공유 메일 · 나라장터 원문 바로가기']}
    >
      <div className={`${s.two} ${s.top}`}>
        <Browser path="/bids" name="bids" alt="공고 목록 화면" />
        <Browser path="/bids/64251" name="detail" alt="공고 상세 화면" />
      </div>
    </Step>

    <Step
      num="06"
      title="Schedule"
      sub="공고 일정"
      text="입찰 마감 · 개찰 · 설명회 일정을 월간 달력과 연간 보기로 보여줍니다. 전체 공고, 내 관심 공고, 내 담당 공고로 바꿔 볼 수 있습니다."
      points={['날짜별 대표 공고 2건 + 더보기로 많은 공고도 정리', '이번 달 입찰 마감 · 개찰 · 설명회 건수 요약']}
    >
      <Browser path="/schedule" name="schedule" alt="공고 일정 달력 화면" />
    </Step>

    <Step
      num="07"
      title="Workflow"
      sub="관심 · 담당 · 알림"
      text="내가 관심 표시하거나 맡은 공고만 따로 모아 봅니다. 신규 · 변동 · 마감 D-1 · 메모 알림은 알림 센터와 화면 토스트, 스마트폰 · PC 푸시로 받습니다."
      points={['마감이 지난 공고는 30일 뒤 목록에서 빠지고 스크랩 기록은 유지', '브라우저 알림 예시와 내 알림 설정 요약을 함께 표시']}
    >
      <div className={`${s.side} ${s.side07}`}>
        <Browser path="/notifications" name="notifications" alt="알림 센터 화면" />
        <div className={s.stack}>
          <Browser path="/favorites" name="favorites" alt="관심 공고 화면" />
          <Browser path="/assigned" name="assigned" alt="내 담당 공고 화면" />
        </div>
      </div>
    </Step>

    <Step
      num="08"
      title="Admin"
      sub="계정 · 키워드 설정"
      text="최고 관리자는 계정을 초대하고 역할을 정하며, 회사 공통 선별 기준과 사업 키워드, 제외 키워드, 수집 주기, 메일 발송 방식을 설정합니다. 받을 알림과 구독 키워드는 각자 따로 고릅니다."
      points={['계정 초대 · 권한 · 수집 현황 · 활동 기록 관리', '내 정보에서 프로필 · 비밀번호 · 내 활동 관리']}
    >
      <div className={`${s.side} ${s.side08}`}>
        <Browser path="/admin/settings" name="settings" alt="관리자 설정 화면" />
        <div className={s.stack}>
          <Browser path="/admin/accounts" name="accounts" alt="계정 관리 화면" />
          <Browser path="/me" name="me" alt="내 정보 화면" />
        </div>
      </div>
    </Step>

    <Step
      tone="blue"
      num="09"
      title="Develop"
      sub="직접 개발과 배포"
      text="Figma에서 설계한 화면과 데이터 구조를 그대로 코드로 옮겨 직접 개발했습니다. 화면, DB 설계, 서버, 배포까지 혼자 맡았고 main에 올리면 자동으로 배포됩니다."
      points={['2026.10.29 ~ 2026.12 · 커밋 54개 · 페이지와 기능 단위로 커밋', '반응형 웹앱 — PC · 태블릿 · 모바일, 스마트폰 푸시 알림까지']}
    >
      <div className={s.devRow}>
        {architecture}
        <div className={s.devPoints}>
          <p className={s.eyebrow}>DEVELOPMENT POINT</p>
          <ol>
            {DEV_POINTS.map(([t, d], i) => (
              <li key={t}>
                <span className={s.devNum}>{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <strong>{t}</strong>
                  <p>{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <ul className={s.stats}>
        {STATS.map(([n, unit, label]) => (
          <li key={label}>
            <p>
              <span className={s.statNum}>{n}</span>
              <span className={s.statUnit}>{unit}</span>
            </p>
            <p className={s.statLabel}>{label}</p>
          </li>
        ))}
      </ul>

      <div className={s.tech}>
        <p className={s.eyebrow}>TECH STACK</p>
        <dl>
          {STACK.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Step>
  </>
)

renderDetail({
  href: 'works/web/radar/',
  category: 'WEB DESIGN & PUBLISHING',
  title: ['나라장터 입찰레이더', '기획부터 개발까지'],
  summary:
    '조달청 나라장터 입찰공고를 자동으로 모아 회사 관련 공고를 빠르게 찾고, 진행상태를 한눈에 보는 사내 웹 서비스. 기획 · 디자인부터 DB 설계, 서버, 배포까지 혼자 만들었습니다. (2026.10 ~ 2026.12)',
  tags: ['서비스기획', 'UI디자인', '디자인시스템', '다크모드', '반응형웹앱', 'React'],
  info: {
    client: '아이엔소프트 · 사내 서비스',
    role: '기획 · UX/UI 디자인 · 개발',
    scope: 'PC · Tablet · MO',
    contribution: 100,
    tools: toolIcons('html5', 'css3', 'javascript', 'vscode', 'supabase'),
  },
  sections: [{ kind: 'custom', node: steps }],
})
