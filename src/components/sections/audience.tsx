import { Video, Scissors, Users, Film, HardDrive } from "lucide-react"

const audiences = [
  { icon: Video, label: "视频创作者" },
  { icon: Scissors, label: "剪辑师" },
  { icon: Users, label: "内容团队" },
  { icon: Film, label: "影视制作人员" },
  { icon: HardDrive, label: "拥有大量本地素材的个人用户" },
]

export function Audience() {
  return (
    <section className="border-b border-border/40 bg-muted/20 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            适合谁？
          </h2>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-center gap-4">
          {audiences.map((audience, index) => (
            <div
              key={index}
              className="flex items-center gap-3 rounded-full border border-border/60 bg-background px-6 py-3"
            >
              <audience.icon className="size-5 text-muted-foreground" />
              <span className="text-base font-medium">{audience.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
