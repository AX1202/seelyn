import { Shield, Layers, FolderSync, Video } from "lucide-react"

const reasons = [
  {
    icon: Shield,
    title: "本地运行",
    description:
      "素材和分析过程保留在本地，适合重视隐私与数据控制的用户。",
  },
  {
    icon: Layers,
    title: "内容驱动",
    description:
      "不再依赖文件名和手动标签，通过视频真正表达的内容进行搜索。",
  },
  {
    icon: FolderSync,
    title: "直接操作文件",
    description:
      "素材不是虚拟索引，而是与你电脑中的真实文件保持同步。",
  },
  {
    icon: Video,
    title: "为视频工作而生",
    description:
      "从素材整理、内容查找，到片段定位，减少重复操作，让创作更专注。",
  },
]

export function WhySeelyn() {
  return (
    <section id="why" className="border-b border-border/40 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            为什么选择 Seelyn？
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="flex flex-col gap-4 rounded-xl border border-border/60 p-8 transition-colors hover:bg-muted/30"
            >
              <div className="flex size-12 items-center justify-center rounded-xl bg-foreground text-background">
                <reason.icon className="size-6" />
              </div>
              <h3 className="text-xl font-bold tracking-tight">
                {reason.title}
              </h3>
              <p className="text-base text-muted-foreground text-pretty">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
