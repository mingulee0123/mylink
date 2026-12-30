import Image from "next/image";
import type { ReactNode } from "react";

const profileUrl = "https://github.com/mingulee0123";
const repoUrl = `${profileUrl}/mylink`;

const sections = [
  { href: "#about", label: "소개" },
  { href: "#news", label: "소식" },
  { href: "#tools", label: "도구" },
  { href: "#project", label: "프로젝트" },
];

const utilityLinks = [
  { href: `${repoUrl}/commits/main`, label: "커밋 기록" },
  { href: `${repoUrl}/blob/main/README.md`, label: "README" },
  { href: `${repoUrl}/blob/main/LICENSE`, label: "라이선스" },
];

const docs = [
  { href: "https://nextjs.org/docs", label: "Next.js" },
  { href: "https://www.typescriptlang.org/docs/", label: "TypeScript" },
  { href: "https://tailwindcss.com/docs", label: "Tailwind" },
];

const news = [
  { hash: "3caa18e", date: "12.29", title: "프로필 소개글을 개발자 소개글로 변경" },
  { hash: "2398d84", date: "12.29", title: "MIT 라이선스 추가" },
  { hash: "dd8949b", date: "12.29", title: "프로필 페이지 추가" },
  { hash: "d2cd81a", date: "12.29", title: "마이링크 프로젝트 시작" },
];

const tools = [
  { name: "Next.js", role: "웹 프레임워크" },
  { name: "TypeScript", role: "프로그래밍 언어" },
  { name: "Tailwind", role: "화면 스타일" },
  { name: "AI 코딩", role: "말로 요청해 만들기" },
];

function External({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}

function Chevron() {
  return (
    <svg aria-hidden="true" viewBox="0 0 12 12" className="size-3">
      <path d="M4 1.5 L8.5 6 L4 10.5" fill="none" stroke="#fff" strokeWidth="2.5" />
    </svg>
  );
}

function LogoPill() {
  return (
    <a
      href="#top"
      className="shrink-0 rounded-full border-2 border-brand bg-white px-3 py-1 text-sm leading-none font-black tracking-tight text-brand outline-2 outline-white"
    >
      MyLink
    </a>
  );
}

function PanelHeader({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2
      id={id}
      className="ui-label brushed flex items-center gap-2 border-b border-chrome-indigo bg-canvas p-2 text-white [text-shadow:1px_1px_0_#21242e]"
    >
      <svg aria-hidden="true" viewBox="0 0 10 10" className="size-2.5" fill="#fff">
        <path d="M0 0h10v2H0zM0 4h10v2H0zM0 8h10v2H0z" />
      </svg>
      {children}
    </h2>
  );
}

export default function Home() {
  return (
    <div id="top" className="mx-auto flex w-full max-w-[830px] flex-1 items-start px-2 py-3 desk:py-6">
      {/* 왼쪽 세로 탭 */}
      <nav aria-label="도구 공식 문서" className="mt-36 hidden flex-col gap-1 desk:flex">
        {docs.map((doc) => (
          <External
            key={doc.href}
            href={doc.href}
            className="slab ui-label rotate-180 px-1.5 py-3 text-sky [writing-mode:vertical-rl]"
          >
            {doc.label}
          </External>
        ))}
      </nav>

      <div className="chamfer min-w-0 flex-1 bg-chrome-indigo p-0.5">
        <div className="chamfer brushed bg-canvas p-2 desk:p-3">
          {/* 마스코트와 말풍선 */}
          <header>
            <div className="flex items-end justify-between gap-3 px-2 pt-1">
              <div className="flex items-center gap-4">
                <Image
                  src="/avatar.svg"
                  alt="웃는 얼굴의 노트북 캐릭터"
                  width={84}
                  height={70}
                  loading="eager"
                  className="relative z-10 -mb-2"
                />
                <p className="relative rounded-[10px] border border-carbon bg-white p-2 text-xs before:absolute before:top-1/2 before:-left-[7px] before:size-3 before:-translate-y-1/2 before:rotate-45 before:border-b before:border-l before:border-carbon before:bg-white">
                  마이링크에 오신 걸 환영해요!
                </p>
              </div>
              <p className="hidden pb-2 font-pixel text-[10px] text-white desk:block">
                Since 2026.12
              </p>
            </div>

            {/* PC: 이중 내비게이션 */}
            <div className="hidden desk:block">
              <div className="slab flex items-center gap-6 p-2">
                <LogoPill />
                <nav aria-label="주요 메뉴" className="flex gap-5">
                  {sections.map((s) => (
                    <a
                      key={s.href}
                      href={s.href}
                      className="py-1 text-[13px] leading-none font-bold tracking-[0.5px] text-nav-gold"
                    >
                      {s.label}
                    </a>
                  ))}
                </nav>
                <External
                  href={repoUrl}
                  className="chip ui-label ml-auto rounded-xs bg-amber px-3 py-1.5 text-carbon"
                >
                  코드 보기
                </External>
              </div>
              <nav
                aria-label="보조 메뉴"
                className="flex divide-x divide-chrome-indigo border-b border-chrome-indigo bg-sky py-1"
              >
                {utilityLinks.map((l) => (
                  <External key={l.href} href={l.href} className="ui-label px-4 py-1">
                    {l.label}
                  </External>
                ))}
              </nav>
            </div>

            {/* 휴대폰: 접었다 펴는 메뉴 */}
            <details className="slab group relative desk:hidden">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between p-2 [&::-webkit-details-marker]:hidden">
                <span className="rounded-full border-2 border-brand bg-white px-3 py-1 text-sm leading-none font-black tracking-tight text-brand">
                  MyLink
                </span>
                <span className="chip rounded-xs bg-amber px-3 py-2 text-xs font-bold">
                  <span className="group-open:hidden">메뉴</span>
                  <span className="hidden group-open:inline">닫기</span>
                </span>
              </summary>
              <nav aria-label="메뉴" className="grid grid-cols-2 border-t border-muted-indigo">
                {sections.map((s) => (
                  <a key={s.href} href={s.href} className="flex min-h-11 items-center px-3 text-sm font-bold text-nav-gold">
                    {s.label}
                  </a>
                ))}
                {utilityLinks.map((l) => (
                  <External key={l.href} href={l.href} className="flex min-h-11 items-center bg-sky px-3 text-xs font-bold text-carbon">
                    {l.label}
                  </External>
                ))}
                <External href={repoUrl} className="flex min-h-11 items-center bg-sky px-3 text-xs font-bold text-carbon">
                  코드 보기
                </External>
              </nav>
            </details>
          </header>

          <main className="mt-3">
            {/* 히어로 */}
            <section
              id="about"
              className="plate relative overflow-hidden rounded-md bg-lavender"
            >
              <div className="relative flex flex-col items-start p-4 desk:p-6">
                <h1 className="box-art text-[44px] leading-none tracking-wide">이민구</h1>
                <p className="mt-3 text-[15px] leading-[1.35] font-bold break-keep">
                  안녕하세요! AI와 함께 아이디어를 웹 서비스로 만드는 개발자입니다.
                </p>
                <a href="#project" className="mt-2 flex min-h-11 items-center gap-2 text-xs font-bold desk:min-h-8">
                  <span className="flex size-[22px] items-center justify-center rounded-full border border-carbon bg-signal shadow-[inset_1px_1px_0_#ffffff99]">
                    <Chevron />
                  </span>
                  프로젝트 보러 가기
                </a>
              </div>
              <div aria-hidden="true" className="plate pointer-events-none absolute inset-0 rounded-md" />
            </section>

            <div className="mt-3 grid gap-3 desk:grid-cols-[2fr_1fr]">
              <div className="grid content-start gap-3">
                <section aria-labelledby="news" className="plate overflow-hidden rounded-md bg-periwinkle">
                  <PanelHeader id="news">업데이트 소식</PanelHeader>
                  <ul className="grid gap-1 p-2">
                    {news.map((item) => (
                      <li key={item.hash}>
                        <External
                          href={`${repoUrl}/commit/${item.hash}`}
                          className="inset-plate flex min-h-11 items-center gap-3 rounded-sm bg-platinum p-2 desk:min-h-0"
                        >
                          <span className="font-pixel text-[10px] text-carbon">{item.date}</span>
                          <span className="flex-1 text-sm leading-[1.4] font-bold break-keep text-chrome-indigo desk:text-xs">
                            {item.title}
                          </span>
                          <span className="flex size-[18px] shrink-0 items-center justify-center rounded-xs border border-carbon bg-signal shadow-[inset_1px_1px_0_#ffffff99]">
                            <Chevron />
                          </span>
                        </External>
                      </li>
                    ))}
                  </ul>
                </section>

                <section aria-labelledby="tools" className="plate overflow-hidden rounded-md bg-periwinkle">
                  <PanelHeader id="tools">쓰는 도구</PanelHeader>
                  <ul className="grid grid-cols-2 gap-2 p-2">
                    {tools.map((tool) => (
                      <li
                        key={tool.name}
                        className="plate rounded-sm bg-systems-teal bg-[linear-gradient(90deg,#7fe0ee22_1px,transparent_1px),linear-gradient(#7fe0ee22_1px,transparent_1px)] bg-size-[12px_12px] px-3 py-4"
                      >
                        <p className="box-art text-lg leading-none [--outline:4px] [text-shadow:2px_2px_0_#21242e] desk:text-xl">
                          {tool.name}
                        </p>
                        <p className="mt-2 text-xs break-keep text-white">{tool.role}</p>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              {/* 오른쪽 버튼과 안내 */}
              <aside id="project" className="grid content-start gap-3">
                <div className="grid gap-1">
                  <External
                    href={profileUrl}
                    className="slab flex min-h-11 items-center gap-3 p-3 text-xs font-bold text-white desk:min-h-9 desk:py-2"
                  >
                    <svg aria-hidden="true" viewBox="0 0 14 14" className="size-3.5" fill="#9fbee7">
                      <path d="M4 1h6v6H4zM1 9h12v4H1z" />
                    </svg>
                    GitHub 프로필
                  </External>
                  <External
                    href={repoUrl}
                    className="slab flex min-h-11 items-center gap-3 p-3 text-xs font-bold text-white desk:min-h-9 desk:py-2"
                  >
                    <svg aria-hidden="true" viewBox="0 0 14 14" className="size-3.5" fill="#9fbee7">
                      <path d="M1 2h5l1 2h6v8H1z" />
                    </svg>
                    마이링크 저장소
                  </External>
                </div>

                <section className="plate overflow-hidden rounded-sm bg-white">
                  <h2 className="ui-label inline-block rounded-br-sm border-r border-b border-carbon bg-amber px-3 py-2">
                    마이링크란?
                  </h2>
                  <p className="p-3 text-sm leading-[1.5] break-keep desk:text-xs">
                    여러 링크를 한곳에 모아 두는 나만의 프로필 페이지예요. 바이브 코딩
                    수업에서 AI와 함께 만들고 있어요.
                  </p>
                </section>

                <section className="plate rounded-sm bg-lavender p-3 text-center">
                  <p className="box-art text-2xl leading-none [--outline:5px] [text-shadow:3px_3px_0_#3d4f97]">
                    마이링크
                  </p>
                  <Image src="/avatar.svg" alt="" width={120} height={100} className="mx-auto mt-3" />
                </section>
              </aside>
            </div>
          </main>

          <footer className="slab mt-3 flex flex-wrap items-center justify-between gap-3 p-4 text-[10px] leading-[1.3] text-sky">
            <p>© 2026 mingulee0123</p>
            <External
              href={`${repoUrl}/blob/main/LICENSE`}
              className="chip rounded-xs bg-amber px-2 py-1.5 font-pixel text-carbon"
            >
              MIT License
            </External>
          </footer>
        </div>
      </div>
    </div>
  );
}
