import { Button } from "./ui/button";

type HeaderProps = { onCTAClick: () => void };

export function SiteHeader({ onCTAClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <a href="#" className="flex items-center gap-2">
          <div className="size-8 rounded bg-primary" />
          <span>Zero-Call System</span>
        </a>
        <Button onClick={onCTAClick} className="bg-orange-600 hover:bg-orange-700">
          Book Free Strategy Call
        </Button>
      </div>
    </header>
  );
}