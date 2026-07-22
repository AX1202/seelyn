import { ImagePlaceholder } from "@/components/image-placeholder"

const steps = [
  {
    step: "01",
    title: "导入素材",
    description: "选择本地文件夹，开始管理视频素材。",
    imageLabel: "导入素材流程图",
  },
  {
    step: "02",
    title: "自动分析",
    description: "Seelyn 在本地完成视频画面与声音分析。",
    imageLabel: "自动分析流程图",
  },
  {
    step: "03",
    title: "搜索内容",
    description: "使用关键词或自然语言描述你想找的内容。",
    imageLabel: "搜索内容流程图",
  },
  {
    step: "04",
    title: "快速定位",
    description: "查看相关素材，并直接打开原始视频文件。",
    imageLabel: "快速定位流程图",
  },
]

export function Workflow() {
  return (
    <section
      id="workflow"
      className="border-b border-border/40 bg-muted/20 py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            使用流程
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            四个步骤，从导入到定位，简单直接
          </p>
        </div>

        <div className="mt-20 flex flex-col gap-20">
          {steps.map((item, index) => (
            <div
              key={index}
              className={`grid grid-cols-1 items-center gap-12 lg:grid-cols-2 ${
                index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              <div className="flex flex-col gap-4">
                <span className="text-5xl font-bold text-muted-foreground/20">
                  {item.step}
                </span>
                <h3 className="text-2xl font-bold tracking-tight md:text-3xl">
                  {item.title}
                </h3>
                <p className="text-base text-muted-foreground text-pretty md:text-lg">
                  {item.description}
                </p>
              </div>

              <ImagePlaceholder
                label={item.imageLabel}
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
