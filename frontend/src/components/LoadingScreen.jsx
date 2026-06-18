const LoadingScreen = () => (
  <main className="flex min-h-screen items-center justify-center bg-wheat text-ink dark:bg-ink dark:text-slate-100">
    <div className="flex items-center gap-3 text-sm font-semibold">
      <span className="h-4 w-4 animate-spin rounded-full border-2 border-mint border-t-transparent" />
      Loading
    </div>
  </main>
);

export default LoadingScreen;
