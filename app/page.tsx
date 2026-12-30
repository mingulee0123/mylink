import Image from "next/image";

const tools = ["Next.js", "TypeScript", "Tailwind CSS", "AI 코딩"];

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6 py-10 sm:px-8">
      <div className="grid grid-cols-2 gap-5 sm:gap-7 md:grid-cols-6">
        <section className="brutal col-span-2 flex flex-col justify-between gap-6 bg-sun p-5 sm:gap-10 sm:p-9 md:col-span-4">
          <p className="w-fit -rotate-2 border-3 border-black bg-white px-3 py-1 text-sm font-bold sm:border-4 sm:px-4 sm:py-1.5 sm:text-lg">
            안녕하세요!
          </p>
          <div>
            <h1 className="font-display text-[clamp(3.5rem,18vw,8rem)] leading-[0.95] md:text-[clamp(8rem,17vw,12rem)]">
              이민구
            </h1>
            <p className="mt-3 max-w-lg text-base leading-snug font-bold break-keep sm:mt-5 sm:text-2xl">
              AI와 함께 아이디어를 웹 서비스로 만드는 개발자입니다.
            </p>
          </div>
        </section>

        <div className="brutal flex items-center justify-center bg-tomato p-4 sm:p-8 md:col-span-2">
          <Image
            src="/avatar.svg"
            alt="웃는 얼굴의 노트북 일러스트"
            width={240}
            height={200}
            loading="eager"
            className="h-auto w-full max-w-60"
          />
        </div>

        <section className="brutal bg-white p-4 sm:p-6 md:col-span-2">
          <h2 className="font-display text-xl sm:text-3xl">쓰는 도구</h2>
          <ul className="mt-2 divide-y-2 divide-black border-t-2 border-black sm:mt-4 sm:divide-y-4 sm:border-y-4">
            {tools.map((tool) => (
              <li key={tool} className="py-1.5 text-sm font-bold last:pb-0 sm:py-2.5 sm:text-lg sm:last:pb-2.5">
                {tool}
              </li>
            ))}
          </ul>
        </section>

        <div className="col-span-2 grid gap-5 sm:gap-7 md:col-span-4">
          <a
            href="https://github.com/mingulee0123/mylink"
            target="_blank"
            rel="noopener noreferrer"
            className="brutal brutal-press grid grid-cols-[1fr_7rem] items-center gap-4 bg-mint p-4 sm:grid-cols-2 sm:gap-5 sm:p-6"
          >
            <span>
              <span className="block font-display text-2xl sm:text-4xl">마이링크</span>
              <span className="mt-1 block text-sm leading-snug sm:mt-2 sm:text-lg font-bold break-keep">
                지금 보고 있는 이 페이지예요.
              </span>
              <span className="mt-1 block text-sm font-bold underline decoration-2 sm:text-lg sm:decoration-4 underline-offset-4">
                코드 보기
              </span>
            </span>
            <Image
              src="/cover.svg"
              alt=""
              width={400}
              height={240}
              className="h-auto w-full"
            />
          </a>

          <a
            href="https://github.com/mingulee0123"
            target="_blank"
            rel="noopener noreferrer"
            className="brutal brutal-press flex items-center justify-between gap-4 bg-white p-4 sm:p-6"
          >
            <span className="min-w-0">
              <span className="block font-display text-2xl sm:text-4xl">GitHub</span>
              <span className="mt-1 block text-sm font-bold break-words sm:text-lg">
                @mingulee0123
              </span>
            </span>
            <svg
              aria-hidden="true"
              viewBox="0 0 48 48"
              className="size-8 shrink-0 sm:size-12"
              fill="none"
              stroke="currentColor"
              strokeWidth="7"
            >
              <path d="M10 38 L37 11 M15 11 H37 V33" />
            </svg>
          </a>
        </div>
      </div>
    </main>
  );
}
