import Generator from '../components/Generator'
import { useTheme } from '../hooks/useTheme'

const fullAppUrl = 'https://daydin14.github.io/password-generator/'

export function PanelApp() {
  const { isDark, toggleTheme } = useTheme()

  return (
    <div className="flex min-h-screen flex-col bg-base-200">
      <header className="sticky top-0 z-10 border-b border-base-300 bg-base-100/95 px-3 py-2 backdrop-blur">
        <div className="flex items-center justify-between gap-2">
          <h1 className="text-sm font-semibold tracking-tight">
            Dave&apos;s <span className="text-primary">Password</span> Generator
          </h1>
          <button
            type="button"
            className="btn btn-ghost btn-sm btn-square"
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            onClick={toggleTheme}
          >
            {isDark ? 'Light' : 'Dark'}
          </button>
        </div>
      </header>
      <main className="flex flex-1 flex-col px-3 py-3">
        <Generator compact />
      </main>
      <footer className="border-t border-base-300 bg-base-100 px-3 py-2">
        <a
          className="btn btn-ghost btn-sm w-full"
          href={fullAppUrl}
          target="_blank"
          rel="noreferrer noopener"
        >
          Open full app
        </a>
      </footer>
    </div>
  )
}
