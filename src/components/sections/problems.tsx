import { FolderSearch, FileQuestion, Eye, FolderTree } from "lucide-react"

const problems = [
  {
    icon: FolderSearch,
    title: "视频素材越来越多，难以整理",
  },
  {
    icon: FileQuestion,
    title: "记得画面内容，却想不起文件名称",
  },
  {
    icon: Eye,
    title: "找一个片段，需要反复打开、拖动和确认",
  },
  {
    icon: FolderTree,
    title: "素材散落在不同文件夹，查找效率很低",
  },
]

export function Problems() {
  return (
    <section className="border-b border-border/40 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            你是否遇到过这些问题？
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="flex items-start gap-4 rounded-xl border border-border/60 bg-muted/30 p-6"
            >
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-foreground text-background">
                <problem.icon className="size-5" />
              </div>
              <p className="pt-1.5 text-base text-foreground">
                {problem.title}
              </p>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-16 max-w-3xl text-center">
          <p className="text-xl font-medium text-foreground md:text-2xl">
            Seelyn，让视频素材从"堆积的文件"变成"可以直接搜索的内容"。
          </p>
        </div>
      </div>
    </section>
  )
}
