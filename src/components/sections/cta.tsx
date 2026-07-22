import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function CTA() {
  return (
    <section id="cta" className="py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <h2 className="text-3xl font-bold tracking-tight md:text-5xl">
          找素材，不必再靠记忆
        </h2>

        <p className="mt-6 text-lg text-muted-foreground text-pretty md:text-xl">
          用更自然的方式管理和检索你的本地视频库。
        </p>

        <p className="mt-4 text-base font-medium text-foreground">
          Seelyn，让视频素材真正"可理解、可搜索、可使用"。
        </p>

        <div className="mt-10 flex justify-center">
          <Button size="lg" className="h-12 px-10 text-base" render={<Link href="#" />}>
            开始使用 Seelyn
            <ArrowRight className="size-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}
