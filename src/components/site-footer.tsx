export function SiteFooter() {
  return (
    <footer className="border-t bg-background">
      <div className="mx-auto max-w-6xl px-6 py-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p>© {new Date().getFullYear()} Zero-Call System. All rights reserved.</p>
          <nav className="flex items-center gap-6">
            <a href="#" className="text-muted-foreground hover:underline">Terms</a>
            <a href="#" className="text-muted-foreground hover:underline">Privacy</a>
            <a href="#" className="text-muted-foreground hover:underline">Contact</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}