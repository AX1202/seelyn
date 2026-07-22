import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border/40 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 md:flex-row">
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold tracking-tight">Seelyn</span>
          <span className="text-sm text-muted-foreground">
            本地视频语义分析与检索工具
          </span>
        </div>

        <div className="flex items-center gap-6">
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

        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Seelyn. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
