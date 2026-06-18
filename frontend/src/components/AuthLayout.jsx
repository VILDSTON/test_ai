import { DatabaseZap } from 'lucide-react';

const AuthLayout = ({ title, subtitle, children }) => (
  <main className="min-h-screen bg-wheat px-4 py-8 text-ink dark:bg-ink dark:text-slate-100">
    <div className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-6xl items-center justify-center">
      <section className="grid w-full overflow-hidden rounded-lg border border-stone-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-950 md:grid-cols-[0.9fr_1.1fr]">
        <div className="hidden bg-ink p-10 text-white dark:bg-slate-900 md:flex md:flex-col md:justify-between">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-mint text-ink">
            <DatabaseZap size={26} />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Resource Manager</h1>
            <p className="mt-4 max-w-sm text-sm leading-6 text-slate-300">
              A focused workspace for managing protected resource records with a clean REST API behind it.
            </p>
          </div>
        </div>
        <div className="p-6 sm:p-10">
          <div className="mb-8">
            <h2 className="text-2xl font-bold">{title}</h2>
            <p className="mt-2 text-sm text-stone-600 dark:text-slate-400">{subtitle}</p>
          </div>
          {children}
        </div>
      </section>
    </div>
  </main>
);

export default AuthLayout;
