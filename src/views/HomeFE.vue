<template>
  <div class="portfolio-wrap fe-portfolio">
    <header class="header" :class="scroll ? 'scroll' : ''">
      <div class="header__inner">
        <router-link class="logo" to="/#intro">zyekim</router-link>
        <nav class="nav" aria-label="주요 메뉴">
          <router-link v-for="page in ['project', 'skill', 'work']" :key="page" :to="`/#${page}`">
            {{ page }}
          </router-link>
        </nav>
      </div>
    </header>
    <main>
      <section id="intro" class="home" aria-labelledby="intro-title">
        <div class="home__inner">
          <div class="home__left">
            <div class="home__text-wrap">
              <p class="home__eyebrow">FRONTEND ENGINEER · VUE & TYPESCRIPT</p>
              <h1 id="intro-title">
                복잡한 업무 흐름을<br /><span class="highlight">일관된 사용 경험으로.</span>
              </h1>
              <p class="job">프론트엔드 개발자 김지혜입니다.</p>
              <p class="home__summary">
                ERP·SCM·물류 서비스에서 공통 UI와 권한·상태 흐름을 개발합니다.<br
                  class="desktop-break"
                />동시에 들어오는 요청과 실패 상황까지 살피며, 업무가 이어지는 화면을 만듭니다.
              </p>
              <div class="home__actions">
                <router-link class="action-link action-link--primary" to="/#project"
                  >대표 프로젝트 보기 ↓</router-link
                >
                <a class="action-link" :href="resumeUrl" target="_blank" rel="noopener noreferrer"
                  >이력서 보기 ↗</a
                >
              </div>
              <ul class="links">
                <li class="links__item" v-for="item in links" :key="item.name">
                  <a :href="item.href" target="_blank" rel="noopener noreferrer">
                    <img :src="item.src" alt="" />
                    <span>{{ item.name }}</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section class="strengths" aria-label="핵심 역량">
        <article>
          <h2>공통 기반 설계</h2>
          <p>그리드·입력·팝업의 반복 정책을 정리하고, 화면과 업무 로직의 경계를 나눕니다.</p>
        </article>
        <article>
          <h2>비동기 상태 제어</h2>
          <p>탭 간 인증 갱신과 늦은 응답을 다루며, 중복 처리와 상태 덮어쓰기를 방지합니다.</p>
        </article>
        <article>
          <h2>업무 도메인 구현</h2>
          <p>주문·재고·결재·문서 출력의 데이터 흐름과 예외 상황을 화면에 연결합니다.</p>
        </article>
      </section>
      <section id="project" class="project" aria-label="content">
        <h2 class="section-title">
          프로젝트와 문제 해결
          <span class="section-refer">
            업무 시스템은 공개 가능한 범위에서 담당 역할과 해결 과정을 중심으로 소개합니다.</span
          >
        </h2>
        <article
          class="desc-wrap project-card"
          :class="{ 'project-card--featured': project.featured }"
          v-for="project in projectList"
          :key="project.id"
        >
          <div class="desc-wrap__content">
            <p v-if="project.featured" class="project-label">SELECTED PROJECT</p>
            <h3 class="section-subtitle">
              {{ project.title }}
              <a
                v-if="project.link"
                :href="project.link"
                target="_blank"
                rel="noopener noreferrer"
                :aria-label="`${project.title} 서비스 사이트 열기 (새 창)`"
                style="display: inline-block; vertical-align: middle"
                ><img style="width: 20px; margin-left: 4px" src="@/assets/images/link.png" alt=""
              /></a>
            </h3>
            <p class="section-caption">{{ project.period }}</p>
            <p v-if="project.summary" class="project-summary">{{ project.summary }}</p>
            <p v-if="project.role" class="project-role"><strong>담당</strong> {{ project.role }}</p>
            <ul class="skill-chips" aria-label="사용 기술">
              <li class="skill-chips__item" v-for="skill in project.skills" :key="skill">
                {{ skill }}
              </li>
            </ul>
            <ul class="details">
              <li v-for="(item, i) in project.desc" :key="i" class="details__item" v-html="item" />
            </ul>
            <details v-if="project.caseStudy" class="case-study">
              <summary>문제 해결 과정 보기</summary>
              <dl>
                <dt>문제</dt>
                <dd>{{ project.caseStudy.problem }}</dd>
                <dt>해결</dt>
                <dd>{{ project.caseStudy.solution }}</dd>
                <dt>결과</dt>
                <dd>{{ project.caseStudy.result }}</dd>
              </dl>
            </details>
          </div>
          <div class="desc-wrap__right-content" v-if="project.imgsrc">
            <img :src="projectImg(project.imgsrc)" :alt="project.title" loading="lazy" />
          </div>
        </article>
      </section>
      <section id="skill" class="skill" aria-label="content">
        <hr class="section-divider" />
        <h2 class="section-title">보유 기술</h2>

        <p class="section-subtitle2">Vue3 / TypeScript</p>
        <ul class="details">
          <li class="details__item">
            Vue3 Composition API 기반 컴포넌트 설계 및 공통 라이브러리 구축 경험
          </li>
          <li class="details__item">TypeScript 기반 도메인·API 응답·컴포넌트 props 타입 설계</li>
          <li class="details__item">
            Pinia 상태관리 — 복잡한 전역 상태(조직코드, 권한메뉴 등) 스토어 구조 설계 경험
          </li>
          <li class="details__item">
            권한 기반 동적 라우팅 설계 (beforeEach 가드 + addRoute() 런타임 주입)
          </li>
          <li class="details__item">Vuetify 커스터마이징을 통한 프로젝트 전용 UI Kit 제작 경험</li>
        </ul>

        <p class="section-subtitle2">아키텍처 설계</p>
        <ul class="details">
          <li class="details__item">
            서비스·업무 기능·공통 UI의 책임을 나누는 프론트엔드 구조 설계 참여
          </li>
          <li class="details__item">
            Vite 기반 개발 환경 구성 및 ESLint/Prettier 프로젝트 규칙 정리
          </li>
          <li class="details__item">
            Figma 분석 → 컴포넌트 단위 구조 설계 협업 (기획·디자인·개발 간 조율)
          </li>
        </ul>

        <p class="section-subtitle2">JavaScript</p>
        <ul class="details">
          <li class="details__item">
            공유 Promise·Web Locks를 활용한 인증 갱신 조율, 캐시 세대 검사로 늦은 응답 무효화
          </li>
          <li class="details__item">
            Socket.IO 확인 응답 기반 피드 처리, 파일 업로드·다운로드·PDF 출력 흐름 연동
          </li>
          <li class="details__item">
            계층형 메뉴·권한 데이터 처리, 검색·필터·서버 페이지네이션 구현
          </li>
        </ul>

        <p class="section-subtitle2">SCSS</p>
        <ul class="details">
          <li class="details__item">BEM 방법론 기반 클래스 설계, Mixin·변수 활용 능숙</li>
          <li class="details__item">반응형/모바일 최적화 레이아웃 구현 경험 다수</li>
        </ul>

        <p class="section-subtitle2">Git</p>
        <ul class="details">
          <li class="details__item">GitHub · GitLab 기반 브랜치 전략 및 PR 리뷰 경험</li>
          <li class="details__item">Git 커밋 컨벤션(.gitmessage) 설정 및 팀 표준화 경험</li>
        </ul>

        <p class="section-subtitle2">Others</p>
        <ul class="details">
          <li class="details__item">디자인툴: Figma, Zeplin, XD</li>
          <li class="details__item">협업툴: Slack, Notion, Confluence, Teams</li>
          <li class="details__item">
            Antigravity, Claude, Codex 등 AI 도구를 코드 작성·리팩토링·학습에 활용
          </li>
        </ul>
        <p class="section-subtitle2">Languages</p>
        <ul class="details">
          <li class="details__item">영어 — 비즈니스 문서 독해 가능 (TOEIC 860)</li>
          <li class="details__item">중국어 — HSK 6급</li>
        </ul>
      </section>
      <section id="work" class="work" aria-label="content">
        <hr class="section-divider" />
        <h2 class="section-title">개인 작업물</h2>
        <div class="desc-wrap">
          <div class="desc-wrap__content">
            <h3 class="section-subtitle">
              B-day Archive · 생일 추억 보드
              <a
                href="https://b-day-archive.vercel.app/sample"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="B-day Archive 공개 샘플 열기 (새 창)"
                style="display: inline-block; vertical-align: middle"
                ><img style="width: 20px; margin-left: 4px" src="@/assets/images/link.png" alt=""
              /></a>
            </h3>
            <p class="project-summary">
              친구 이름으로 추억 보드를 열고, 함께 찍은 사진과 생일 축하 쪽지를 남기는 스크랩북
              웹앱입니다. 공개 샘플에서 개인 사진 없이 주요 기능을 체험할 수 있습니다.
            </p>
            <ul class="skill-chips" aria-label="사용 기술">
              <li
                class="skill-chips__item"
                v-for="skill in [
                  'Next.js',
                  'React',
                  'TypeScript',
                  'Tailwind CSS',
                  'Supabase',
                  'Vercel',
                ]"
                :key="skill"
              >
                {{ skill }}
              </li>
            </ul>
            <ul class="details">
              <li class="details__item">
                <b>추억을 담는 UI:</b> 코르크보드·폴라로이드·네컷 사진 구성을 반응형 화면으로 구현
              </li>
              <li class="details__item">
                <b>사진·방명록 연동:</b> Supabase Postgres·Storage로 이름별 보드, 사진 업로드,
                좋아요, 쪽지 기능 구성
              </li>
              <li class="details__item">
                <b>관리자 기능:</b> 서버 액션으로 보드·사진·태그를 관리하고 서버 전용 권한과 공개
                클라이언트 역할 분리
              </li>
              <li class="details__item">
                <b>저장 후 화면 갱신:</b> 새 사진·쪽지가 반영될 때까지 제출 상태를 유지하고 서버
                조회 캐시 재사용을 방지
              </li>
            </ul>
            <a
              class="action-link"
              href="https://github.com/zyekim/B-day-archive"
              target="_blank"
              rel="noopener noreferrer"
              >GitHub 코드 보기 ↗</a
            >
          </div>
        </div>
        <div class="desc-wrap">
          <div class="desc-wrap__content">
            <router-link to="/work"
              ><h4 class="section-subtitle">
                Others
                <img
                  style="margin-left: 4px; display: inline; width: 20px"
                  src="@/assets/images/link.png"
                  alt="링크아이콘"
                /></h4
            ></router-link>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

import projectdb from '@/json/fe_project.json'
import type { Project } from '@/types/project'
import githubImg from '@/assets/images/github.png'
import velogImg from '@/assets/images/velog.jpeg'

interface LinkItem {
  name: string
  src: string
  href: string
}

const resumeUrl =
  'https://dark-coneflower-275.notion.site/ZYEKIM-CODE-e4b2c4cd4dbf4280b4cffee22669a8cf'
const links: LinkItem[] = [
  { name: 'GitHub', src: githubImg, href: 'https://github.com/zyekim' },
  { name: 'Blog', src: velogImg, href: 'https://velog.io/@k_jihye92/posts' },
]

const projects: Project[] = projectdb
const projectList = [...projects].sort(
  (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)) || b.id - a.id,
)

const projectImages = import.meta.glob<string>('../assets/images/project/*', {
  eager: true,
  import: 'default',
})
const projectImg = (name: string) => projectImages[`../assets/images/project/${name}`]

const scroll = ref(false)

const detectScroll = () => {
  const scrollPosition = window.scrollY || document.documentElement.scrollTop
  scroll.value = scrollPosition > 0
}

onMounted(() => {
  document.addEventListener('scroll', detectScroll)
})

onUnmounted(() => {
  document.removeEventListener('scroll', detectScroll)
})
</script>

<style lang="scss" scoped>
.fe-portfolio {
  .nav {
    gap: 20px;
  }
  .nav a {
    padding: 12px 0;
    font-size: 15px;
  }
  a:focus-visible,
  summary:focus-visible {
    outline: 3px solid #356493;
    outline-offset: 5px;
  }
  section[id] {
    scroll-margin-top: 76px;
  }
  .home {
    height: auto;
    background: #f1f6f4;
  }
  .home__inner {
    padding-top: 130px;
    padding-bottom: 60px;
  }
  .home__left {
    flex: 1;
    min-width: 0;
  }
  .home__text-wrap {
    position: static;
    transform: none;
  }
  .home__eyebrow {
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.1em;
    color: #356493;
  }
  h1 {
    margin: 22px 0;
    font-size: clamp(30px, 4.8vw, 56px);
    font-weight: 700;
    line-height: 1.35;
    letter-spacing: -0.045em;
    text-align: left;
  }
  .job {
    font-size: 22px;
  }
  .home__summary {
    margin-top: 16px;
    max-width: 760px;
    font-size: 17px;
    line-height: 1.8;
    font-weight: 400;
    word-break: keep-all;
  }
  .home__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 28px;
  }
  .action-link {
    padding: 12px 18px;
    border: 1px solid #356493;
    border-radius: 6px;
    color: #244e73;
    font-weight: 500;
  }
  .action-link--primary {
    background: #244e73;
    color: white;
  }
  .links {
    margin-top: 24px;
    height: auto;
    gap: 24px;
  }
  .links__item::before {
    display: none;
  }
  .links__item a {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 14px;
  }
  .links__item img {
    width: 22px;
    height: 22px;
    object-fit: contain;
  }
  .strengths {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 32px;
    max-width: 1280px;
    padding: 36px 20px;
    margin: auto;
    text-align: left;
    border-bottom: 1px solid #e1e9e6;
  }
  .strengths h2 {
    font-size: 18px;
    font-weight: 700;
    margin-bottom: 10px;
  }
  .strengths p {
    line-height: 1.8;
    color: #555;
    word-break: keep-all;
  }
  .section-refer {
    display: block;
    margin: 12px 0 24px;
    font-size: 14px;
    line-height: 1.7;
    font-style: normal;
  }
  .section-refer::before {
    content: none;
  }
  .project-card {
    margin: 28px 0;
    padding: 28px 0;
    border-bottom: 1px solid #e5e9ee;
    gap: 32px;
  }
  .project-card--featured {
    padding: 28px;
    background: #f8fafb;
    border: 1px solid #dbe5ee;
    border-radius: 12px;
  }
  .desc-wrap__content {
    flex: 1;
    min-width: 0;
  }
  .desc-wrap__right-content {
    flex: 0 1 38%;
    min-width: 0;
  }
  .desc-wrap__right-content img {
    width: 100%;
  }
  .project-label {
    color: #356493;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.08em;
    margin-bottom: 12px;
  }
  .section-subtitle {
    font-size: 24px;
    font-weight: 700;
    line-height: 1.5;
    word-break: keep-all;
  }
  .section-caption {
    font-size: 14px;
    font-style: normal;
    color: #687785;
  }
  .project-summary {
    margin: 18px 0 12px;
    font-size: 18px;
    line-height: 1.7;
    font-weight: 500;
    word-break: keep-all;
  }
  .project-role {
    font-size: 14px;
    line-height: 1.8;
    color: #555;
  }
  .project-role strong {
    margin-right: 8px;
    color: #244e73;
  }
  .skill-chips {
    margin: 14px 0;
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .skill-chips__item {
    margin: 0;
    padding: 4px 9px;
    background: #eaf0f5;
    border-radius: 4px;
    font-size: 12px;
  }
  .details__item {
    font-weight: 400;
    font-size: 15px;
    line-height: 1.9;
    word-break: keep-all;
    overflow-wrap: anywhere;
  }
  .case-study {
    margin-top: 20px;
    padding-top: 16px;
    border-top: 1px solid #dbe5ee;
  }
  .case-study summary {
    cursor: pointer;
    font-weight: 500;
    color: #244e73;
    padding: 6px 0;
  }
  .case-study dl {
    margin-top: 16px;
    font-size: 15px;
    line-height: 1.9;
  }
  .case-study dt {
    font-weight: 700;
    margin-top: 12px;
  }
  .case-study dd {
    color: #555;
    word-break: keep-all;
  }
  .work {
    padding-bottom: 64px;
  }
}

@media (max-width: 760px) {
  .fe-portfolio {
    .nav {
      gap: 16px;
    }
    .home__inner {
      padding-top: 110px;
      padding-bottom: 40px;
    }
    .home__summary {
      font-size: 16px;
    }
    .job {
      font-size: 19px;
    }
    .desktop-break {
      display: none;
    }
    .strengths {
      grid-template-columns: 1fr;
      gap: 24px;
    }
    .desc-wrap {
      flex-direction: column;
    }
    .desc-wrap__content,
    .desc-wrap__right-content {
      flex-basis: auto;
      width: 100%;
    }
    .desc-wrap__right-content {
      margin-top: 20px;
    }
    .project-card--featured {
      padding: 22px 18px;
    }
    .section-title {
      font-size: 26px;
    }
    .section-subtitle {
      font-size: 22px;
    }
    .project-summary {
      font-size: 17px;
    }
  }
}
</style>
