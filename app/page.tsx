import Image from "next/image";

const tools = ["Next.js", "TypeScript", "Tailwind CSS", "AI 코딩"];

export default function Home() {
  return (
    <main className="flex flex-1 items-center justify-center bg-[#eef4ef] px-4 py-8 text-[#17332c] sm:px-8 sm:py-12 dark:bg-[#0c1512] dark:text-[#e8f2ec]">
      <article className="w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-xl shadow-[#17463d]/10 md:grid md:max-w-4xl md:grid-cols-2 dark:bg-[#14211d] dark:shadow-black/40">
        <div className="relative h-44 sm:h-56 md:h-auto md:min-h-[30rem]">
          <Image
            src="/cover.svg"
            alt=""
            fill
            loading="eager"
            sizes="(min-width: 768px) 448px, 100vw"
            className="object-cover"
          />
        </div>

        <div className="relative flex flex-col items-center px-6 pb-10 text-center sm:px-10 md:items-start md:justify-center md:py-12 md:text-left">
          <Image
            src="/avatar.svg"
            alt="웃는 얼굴의 노트북 일러스트"
            width={128}
            height={128}
            loading="eager"
            className="-mt-14 size-28 rounded-full border-4 border-white md:mt-0 md:size-32 md:border-0 dark:border-[#14211d]"
          />

          <h1 className="mt-5 text-3xl font-bold tracking-tight md:text-4xl">
            이민구
          </h1>
          <p className="mt-3 max-w-sm text-base leading-relaxed break-keep text-[#4a655c] md:text-lg dark:text-[#a9c2b8]">
            안녕하세요! AI와 함께 아이디어를 웹 서비스로 만드는 개발자입니다.
          </p>

          <ul
            aria-label="사용하는 도구"
            className="mt-6 flex flex-wrap justify-center gap-2 md:justify-start"
          >
            {tools.map((tool) => (
              <li
                key={tool}
                className="rounded-full bg-[#e3efe8] px-3 py-1 text-sm font-medium text-[#235548] dark:bg-[#21362f] dark:text-[#b9dccd]"
              >
                {tool}
              </li>
            ))}
          </ul>

          <a
            href="https://github.com/mingulee0123"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 flex h-12 w-full items-center justify-center rounded-xl bg-[#17463d] px-6 font-semibold text-white transition-colors hover:bg-[#2c6a5b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2c6a5b] md:w-auto dark:bg-[#ffd9b8] dark:text-[#17332c] dark:hover:bg-[#ffe9d3] dark:focus-visible:outline-[#ffd9b8]"
          >
            GitHub 보기
          </a>
        </div>
      </article>
    </main>
  );
}
