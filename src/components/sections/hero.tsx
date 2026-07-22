import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ImagePlaceholder } from "@/components/image-placeholder"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border/40">
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <div className="flex flex-col items-center text-center">
          <h1 className="max-w-4xl text-4xl font-bold tracking-tight text-balance md:text-6xl">
            让每一段视频，都能被快速找到
          </h1>

          <p className="mt-6 max-w-2xl text-lg text-muted-foreground text-pretty md:text-xl">
            Seelyn 是一款面向创作者与视频团队的本地素材管理工具。它可以理解视频内容、识别人声，并通过自然语言快速检索你需要的片段。
          </p>

          <p className="mt-4 text-base font-medium text-foreground">
            管理素材，更快找到素材。
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button size="lg" className="h-11 px-8 text-base" render={<Link href="#cta" />}>
              开始使用
              <ArrowRight className="size-4" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="h-11 px-8 text-base"
              render={<Link href="#features" />}
            >
              了解更多
            </Button>
          </div>
        </div>

        <div className="mt-16 md:mt-20">
          <ImagePlaceholder
            label="产品主视觉图"
            ratio="21/9"
            className="w-full"
          />
        </div>
      </div>
    </section>
  )
}
