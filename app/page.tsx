export default function Home() {
  return (
    <main className="flex flex-1 items-center justify-center bg-zinc-50 px-6 py-16 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50">
      <section className="flex w-full max-w-md flex-col items-center gap-5 rounded-2xl border border-zinc-200 bg-white px-8 py-12 text-center shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <div
          aria-hidden="true"
          className="flex h-20 w-20 items-center justify-center rounded-full bg-zinc-900 text-2xl font-semibold text-white dark:bg-zinc-100 dark:text-zinc-900"
        >
          이
        </div>
        <div className="flex flex-col items-center gap-2">
          <h1 className="text-2xl font-bold tracking-tight">이민구</h1>
          <p className="break-keep text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            안녕하세요! AI와 함께 아이디어를 웹 서비스로 만드는 개발자입니다.
          </p>
        </div>
      </section>
    </main>
  );
}
