import { ImagePlaceholder } from "@/components/image-placeholder"

const features = [
  {
    title: "本地素材管理",
    description:
      "与电脑文件系统保持同步，直接管理本地视频素材。文件夹、文件和素材卡片始终保持一致，清晰可靠。",
    imageLabel: "本地素材管理界面",
  },
  {
    title: "视频内容分析",
    description:
      "自动理解视频中的画面、人物、物体与场景，帮助你建立更清晰的素材认知。",
    imageLabel: "视频内容分析界面",
  },
  {
    title: "人声识别与字幕检索",
    description:
      "识别视频中的语音内容，将说过的话转化为可搜索的信息。输入一句台词，就能找到对应视频片段。",
    imageLabel: "人声识别与字幕检索界面",
  },
  {
    title: "自然语言搜索",
    description:
      "不用记文件名，也不用记复杂标签。直接用自然语言描述你想找的内容，Seelyn 会帮你找到相关素材。",
    imageLabel: "自然语言搜索界面",
    examples: [
      "会议现场有人发言的片段",
      "包含城市夜景的视频",
      "某人提到产品发布的部分",
    ],
  },
]

export function Features() {
  return (
    <section id="features" className="border-b border-border/40 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            核心功能
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            从素材管理到内容搜索，Seelyn 覆盖视频工作流的关键环节
          </p>
        </div>

        <div className="mt-20 flex flex-col gap-24">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`grid grid-cols-1 items-center gap-12 lg:grid-cols-2 ${
                index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              <div className="flex flex-col gap-4">
                <span className="text-sm font-medium text-muted-foreground">
                  0{index + 1}
                </span>
                <h3 className="text-2xl font-bold tracking-tight md:text-3xl">
                  {feature.title}
                </h3>
                <p className="text-base text-muted-foreground text-pretty md:text-lg">
                  {feature.description}
                </p>
                {feature.examples && (
                  <ul className="mt-2 flex flex-col gap-2">
                    {feature.examples.map((example, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-2 text-sm text-muted-foreground"
                      >
                        <span className="inline-block size-1.5 rounded-full bg-foreground" />
                        "{example}"
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <ImagePlaceholder
                label={feature.imageLabel}
                ratio="4/3"
                className="w-full"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
