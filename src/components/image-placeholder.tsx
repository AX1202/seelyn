import { cn } from "@/lib/utils"
import { ImageIcon } from "lucide-react"

interface ImagePlaceholderProps {
  className?: string
  label?: string
  ratio?: string
}

/**
 * 图片占位组件
 * 后续替换为实际图片时，直接替换此组件为 <img> 或 Next.js <Image> 即可
 */
export function ImagePlaceholder({
  className,
  label = "图片占位",
  ratio = "16/9",
}: ImagePlaceholderProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-xl border border-dashed border-muted-foreground/30 bg-muted/40",
        className
      )}
      style={{ aspectRatio: ratio }}
    >
      <div className="flex flex-col items-center gap-2 text-muted-foreground/50">
        <ImageIcon className="size-8" />
        <span className="text-xs font-medium">{label}</span>
      </div>
    </div>
  )
}
