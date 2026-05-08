export function Footer() {
  return (
    <footer className="border-t border-white/10 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 text-sm text-zinc-500 md:flex-row md:items-center">
        <p>© 2026 TelOnyx. Premium frontend concept.</p>
        <div className="flex flex-wrap gap-4">
          <a className="hover:text-white" href="#">Privacy</a>
          <a className="hover:text-white" href="#">Terms</a>
          <a className="hover:text-white" href="#">Telegram</a>
        </div>
      </div>
    </footer>
  );
}
