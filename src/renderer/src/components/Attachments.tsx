/** Files attached to messages: in the composer before sending, and with the messages after. */

import { isDocument, isImage, MAX_ATTACHMENTS } from '@shared/attachments'
import { formatBytes, formatCount, formatTokensShort } from '@shared/format'
import { t } from '@shared/i18n'
import type { Attachment, DocumentAttachment, ImageAttachment } from '@shared/types'
import clsx from 'clsx'
import {
  CircleAlert,
  FileCode,
  FileSpreadsheet,
  FileText,
  FileUp,
  type LucideIcon,
  Presentation,
  X,
} from 'lucide-react'
import { type DragEvent, type ReactNode, useEffect, useRef, useState } from 'react'
import { attachmentTokens, extensionOf } from '../lib/attachments'
import {
  type AttachProblem,
  attachFiles,
  dismissAttachProblems,
  type PendingFile,
  removePendingFile,
} from '../state/store'
import { Dialog, IconButton, Spinner } from './ui'

// --- In the composer ------------------------------------------------------------

/** The files waiting to be sent with the message being written. */
export function PendingFiles({ files, draftKey }: { files: PendingFile[]; draftKey: string }) {
  if (files.length === 0) return null
  return (
    <ul className="flex flex-wrap gap-2 px-3 pt-3">
      {files.map((file) => (
        <li key={file.id} className="group/chip relative">
          {file.attachment && isImage(file.attachment) ? (
            <ImageThumbnail image={file.attachment} className="size-13" />
          ) : (
            <DocumentCard
              name={file.name}
              attachment={file.attachment && isDocument(file.attachment) ? file.attachment : null}
            />
          )}
          <button
            type="button"
            aria-label={t('composer.removeFile', { name: file.name })}
            title={t('composer.removeFile', { name: file.name })}
            onClick={() => removePendingFile(draftKey, file.id)}
            className="-top-1.5 -end-1.5 absolute flex size-5 items-center justify-center rounded-full border border-edge bg-raised text-soft opacity-0 shadow-float transition-opacity duration-150 hover:text-ink focus-visible:opacity-100 group-hover/chip:opacity-100"
          >
            <X size={11} strokeWidth={2.5} />
          </button>
        </li>
      ))}
    </ul>
  )
}

/** Why files could not be attached, and images the loaded model cannot read. */
export function AttachNotes({
  problems,
  imagesNotRead,
}: {
  problems: AttachProblem[]
  imagesNotRead: boolean
}) {
  if (problems.length === 0 && !imagesNotRead) return null
  return (
    <div role="status" className="flex items-start gap-2 px-4 pt-3 text-[13px] text-warn">
      <CircleAlert size={15} className="mt-0.5 shrink-0" />
      <div className="min-w-0 flex-1 space-y-1">
        {imagesNotRead && <p>{t('composer.imagesNotRead')}</p>}
        {problems.map((problem) => (
          <p key={`${problem.problem}:${problem.name}`}>{describeProblem(problem)}</p>
        ))}
      </div>
      {problems.length > 0 && (
        <IconButton
          label={t('composer.dismissProblems')}
          className="-my-1.5 -me-2"
          onClick={dismissAttachProblems}
        >
          <X size={14} />
        </IconButton>
      )}
    </div>
  )
}

function describeProblem({ name, problem }: AttachProblem): string {
  switch (problem) {
    case 'tooMany':
      return t('attachment.problem.tooMany', { count: formatCount(MAX_ATTACHMENTS) })
    case 'unsupported':
      return t('attachment.problem.unsupported', { name })
    case 'convertFirst':
      return t('attachment.problem.convertFirst', { name })
    case 'imageFormat':
      return t('attachment.problem.imageFormat', { name })
    case 'imagesUnsupported':
      return t('attachment.problem.imagesUnsupported', { name })
    case 'tooLarge':
      return t('attachment.problem.tooLarge', { name })
    case 'tooLong':
      return t('attachment.problem.tooLong', { name })
    case 'noText':
      return t('attachment.problem.noText', { name })
    case 'locked':
      return t('attachment.problem.locked', { name })
    case 'unreadable':
      return t('attachment.problem.unreadable', { name })
  }
}

/**
 * Takes files dropped anywhere on the conversation. While files are dragged
 * over it, it says where they will go.
 */
export function DropZone({ enabled, children }: { enabled: boolean; children: ReactNode }) {
  const [over, setOver] = useState(false)
  // dragenter and dragleave fire for every element crossed; count them to know when the drag leaves.
  const depth = useRef(0)
  const carriesFiles = (event: DragEvent) => enabled && event.dataTransfer.types.includes('Files')

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: dropping is a shortcut; the attach button does the same from the keyboard
    <div
      className="relative flex min-w-0 flex-1 flex-col"
      onDragEnter={(event) => {
        if (!carriesFiles(event)) return
        event.preventDefault()
        depth.current += 1
        setOver(true)
      }}
      onDragOver={(event) => {
        if (!carriesFiles(event)) return
        event.preventDefault()
        event.dataTransfer.dropEffect = 'copy'
      }}
      onDragLeave={() => {
        depth.current = Math.max(0, depth.current - 1)
        if (depth.current === 0) setOver(false)
      }}
      onDrop={(event) => {
        if (!carriesFiles(event)) return
        event.preventDefault()
        depth.current = 0
        setOver(false)
        attachFiles([...event.dataTransfer.files])
      }}
    >
      {children}
      {over && (
        <div className="pointer-events-none absolute inset-3 z-20 flex animate-fade-in flex-col items-center justify-center gap-3 rounded-[20px] border-2 border-edge border-dashed bg-ground/85 text-soft backdrop-blur-[2px]">
          <FileUp size={26} strokeWidth={1.75} />
          <p className="font-medium text-[15px] text-ink">{t('composer.dropFiles')}</p>
        </div>
      )}
    </div>
  )
}

// --- With a sent message ------------------------------------------------------------

/** The files a message was sent with; each opens to show what the model was given. */
export function MessageAttachments({ attachments }: { attachments: Attachment[] }) {
  const [open, setOpen] = useState<Attachment | null>(null)
  return (
    <>
      <ul className="flex max-w-[85%] flex-wrap justify-end gap-2">
        {attachments.map((attachment, index) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: a sent message's files never change
          <li key={index}>
            <button
              type="button"
              className="block rounded-xl text-start transition-opacity hover:opacity-90"
              aria-label={
                isImage(attachment)
                  ? t('attachment.viewImage', { name: attachment.name })
                  : t('attachment.viewText', { name: attachment.name })
              }
              title={attachment.name}
              onClick={() => setOpen(attachment)}
            >
              {isImage(attachment) ? (
                <ImageThumbnail image={attachment} className="max-h-56 max-w-60" fit="contain" />
              ) : (
                <DocumentCard name={attachment.name} attachment={attachment} />
              )}
            </button>
          </li>
        ))}
      </ul>
      {open && isImage(open) && <ImageViewer image={open} onClose={() => setOpen(null)} />}
      {open && isDocument(open) && <TextViewer document={open} onClose={() => setOpen(null)} />}
    </>
  )
}

// --- Pieces -----------------------------------------------------------------------

function ImageThumbnail({
  image,
  className,
  fit = 'cover',
}: {
  image: ImageAttachment
  className?: string
  fit?: 'cover' | 'contain'
}) {
  return (
    <img
      src={image.dataUrl}
      alt={image.name}
      title={image.name}
      width={image.width}
      height={image.height}
      draggable={false}
      className={clsx(
        'block rounded-xl border border-edge bg-surface',
        fit === 'cover' ? 'object-cover' : 'h-auto w-auto object-contain',
        className,
      )}
    />
  )
}

const DOCUMENT_ICONS: Record<string, LucideIcon> = {
  xlsx: FileSpreadsheet,
  ods: FileSpreadsheet,
  csv: FileSpreadsheet,
  tsv: FileSpreadsheet,
  pptx: Presentation,
  odp: Presentation,
}
const CODE =
  /^(c|cc|cpp|cs|css|go|h|hpp|html|java|js|json|jsx|kt|lua|m|php|py|rb|rs|sh|sql|swift|ts|tsx|vue|xml|ya?ml|zsh)$/

/** A document as a small card: its kind, name and size. `attachment` is null while it is read. */
function DocumentCard({
  name,
  attachment,
}: {
  name: string
  attachment: DocumentAttachment | null
}) {
  const extension = extensionOf(name)
  const Icon = DOCUMENT_ICONS[extension] ?? (CODE.test(extension) ? FileCode : FileText)
  const details = attachment
    ? [extension.toUpperCase(), formatBytes(attachment.sizeBytes)].filter(Boolean).join(' · ')
    : t('composer.readingFile')
  return (
    <div
      className="flex h-13 w-56 items-center gap-2.5 rounded-xl border border-edge bg-surface ps-2.5 pe-3"
      title={
        attachment
          ? `${name}\n${t('attachment.tokens', { count: formatTokensShort(attachmentTokens(attachment)) })}`
          : name
      }
    >
      <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-hover text-soft">
        {attachment ? <Icon size={16} /> : <Spinner size={14} />}
      </div>
      <div className="min-w-0">
        <p dir="auto" className="truncate text-[13px] text-ink leading-tight">
          {name}
        </p>
        <p className="mt-0.5 truncate text-[12px] text-faint leading-tight">{details}</p>
      </div>
    </div>
  )
}

/** A picture at the size of the window, over everything else. */
function ImageViewer({ image, onClose }: { image: ImageAttachment; onClose: () => void }) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={image.name}
      className="fixed inset-0 z-50 flex animate-fade-in flex-col items-center justify-center gap-3 bg-black/75 p-8"
      onPointerDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <img
        src={image.dataUrl}
        alt={image.name}
        className="max-h-[calc(100%-3rem)] max-w-full rounded-lg object-contain shadow-menu"
      />
      <p dir="auto" className="max-w-full truncate text-[13px] text-white/80">
        {image.name}
      </p>
      <IconButton
        label={t('common.close')}
        className="absolute top-4 end-4 text-white/80 hover:bg-white/10 hover:text-white"
        onClick={onClose}
      >
        <X size={18} />
      </IconButton>
    </div>
  )
}

/** Long documents are shown up to this many characters; the model still reads all of them. */
const TEXT_PREVIEW_LENGTH = 100_000

/** The text read from a document: exactly what the model was given. */
function TextViewer({ document, onClose }: { document: DocumentAttachment; onClose: () => void }) {
  const shown =
    document.text.length > TEXT_PREVIEW_LENGTH
      ? `${document.text.slice(0, TEXT_PREVIEW_LENGTH)}\n…`
      : document.text
  return (
    <Dialog title={document.name} onClose={onClose}>
      <div className="px-5 py-4">
        <p className="text-[13px] text-soft">{t('attachment.textNote')}</p>
        <pre
          dir="auto"
          className="selectable mt-3 whitespace-pre-wrap break-words rounded-xl bg-surface p-3.5 font-mono text-[12.5px] leading-relaxed"
        >
          {shown}
        </pre>
      </div>
    </Dialog>
  )
}
