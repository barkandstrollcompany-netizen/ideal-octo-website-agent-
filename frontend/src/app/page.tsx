export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <div className="text-center space-y-6 max-w-2xl">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Instant Website Agency
        </h1>
        <p className="text-lg text-[var(--color-secondary)]">
          Find local businesses with poor websites, build personalized demos, and
          book sales calls — all on autopilot.
        </p>
        <div className="flex gap-4 justify-center">
          <a
            href="/dashboard"
            className="rounded-lg bg-[var(--color-primary)] px-6 py-3 font-medium text-white transition-opacity hover:opacity-90"
          >
            Go to Dashboard
          </a>
        </div>
      </div>
    </main>
  );
}