import Link from "next/link"
import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-sm">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-xl font-bold tracking-tight">Seelyn</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <Link
            href="#features"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            核心功能
          </Link>
          <Link
            href="#workflow"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            使用流程
          </Link>
          <Link
            href="#why"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            为什么选择
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button size="default" render={<Link href="#cta" />}>
            开始使用
          </Button>
        </div>
      </nav>
    </header>
  )
}
