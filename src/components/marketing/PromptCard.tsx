import { Link } from 'react-router-dom'

import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { buttonClassName } from '@/components/ui/buttonStyles'
import { CopyIcon, SparkIcon } from '@/components/ui/Icons'
import { SafeImage } from '@/components/ui/SafeImage'
import { useToast } from '@/components/ui/toastContext'
import type { PromptTemplate } from '@/data/prompts'

export function PromptCard({ prompt }: { prompt: PromptTemplate }) {
  const { showToast } = useToast()

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(prompt.prompt)
      showToast('Prompt copied', 'success')
    } catch {
      showToast('Could not copy the prompt. Select it and copy manually.', 'danger')
    }
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-line bg-surface/80 transition-[border-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-float">
      <div className="relative aspect-[4/3] overflow-hidden">
        <SafeImage
          src={prompt.image}
          alt={prompt.prompt}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        />
        <Badge tone="neutral" className="absolute left-3 top-3 backdrop-blur-sm">
          {prompt.category}
        </Badge>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex flex-col gap-1">
          <h3 className="font-display text-lg font-semibold leading-snug text-paper">
            {prompt.title}
          </h3>
          <p className="font-mono text-xs text-subtle">
            {prompt.style} · {prompt.ratio}
          </p>
        </div>
        <p className="line-clamp-2 text-sm leading-relaxed text-muted">{prompt.prompt}</p>
        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          <Button variant="secondary" size="sm" onClick={() => void copyPrompt()}>
            <CopyIcon className="size-3.5" />
            Copy
          </Button>
          <Link
            to={`/generate?prompt=${encodeURIComponent(prompt.prompt)}`}
            className={buttonClassName({ size: 'sm' })}
          >
            <SparkIcon className="size-3.5" />
            Use in studio
          </Link>
        </div>
      </div>
    </article>
  )
}
