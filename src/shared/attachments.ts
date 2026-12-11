/** Files sent with a message: which ones a message can carry, and how a model is shown them. */

import type {
  Attachment,
  ContentPart,
  DocumentAttachment,
  ImageAttachment,
  UserMessage,
} from './types'

/** The most files one message can carry. */
export const MAX_ATTACHMENTS = 10

/** Images travel as `data:` URLs in the formats every engine reads. */
export const IMAGE_DATA_URL = /^data:image\/(?:png|jpeg|webp|gif);base64,[A-Za-z0-9+/]+={0,2}$/

export function isDocument(attachment: Attachment): attachment is DocumentAttachment {
  return attachment.kind === 'document'
}

export function isImage(attachment: Attachment): attachment is ImageAttachment {
  return attachment.kind === 'image'
}

/**
 * What a model is sent for a user message. Each document goes first as its
 * text, in a tag with its name so the model can tell files apart and refer to
 * them; the message comes last, so the question is read after what it is
 * about. A model that reads images gets the pictures too; for any other they
 * are left out, which only happens to a chat started with another model.
 */
export function messageContent(message: UserMessage, images: boolean): string | ContentPart[] {
  const attachments = message.attachments ?? []
  if (attachments.length === 0) return message.content
  const text = [...attachments.filter(isDocument).map(documentBlock), message.content]
    .filter((block) => block !== '')
    .join('\n\n')
  const pictures = images ? attachments.filter(isImage) : []
  if (pictures.length === 0) return text
  return [
    ...pictures.map(
      (image): ContentPart => ({ type: 'image_url', image_url: { url: image.dataUrl } }),
    ),
    ...(text ? [{ type: 'text' as const, text }] : []),
  ]
}

function documentBlock({ name, text }: DocumentAttachment): string {
  // The name sits in an attribute, so its quotes are swapped for ones that cannot end it.
  return `<file name="${name.replaceAll('"', "'")}">\n${text.trim()}\n</file>`
}
