export const SOCIAL_CHANNELS = Object.freeze([
  'instagram',
  'facebook',
  'youtube',
  'tiktok',
])

const VALID_STATUSES = new Set(['draft', 'scheduled'])

/**
 * Validates and normalizes a social post before it enters the local queue.
 * This is domain validation only; it does not publish to a social network.
 */
export function validateSocialPost(input, now = new Date()) {
  const errors = []
  const content = typeof input?.content === 'string' ? input.content.trim() : ''
  const status = input?.status
  const channels = Array.isArray(input?.channels) ? [...new Set(input.channels)] : []
  const scheduledAt = input?.scheduledAt ?? input?.date ?? null

  if (!content) errors.push({ field: 'content', code: 'required', message: 'Le texte de la publication est obligatoire.' })
  if (!VALID_STATUSES.has(status)) errors.push({ field: 'status', code: 'invalid_status', message: 'Le statut de la publication est invalide.' })

  const unknownChannels = channels.filter(channel => !SOCIAL_CHANNELS.includes(channel))
  if (unknownChannels.length) {
    errors.push({ field: 'channels', code: 'invalid_channel', message: 'Un ou plusieurs réseaux sociaux ne sont pas pris en charge.' })
  }

  if (status === 'scheduled') {
    if (channels.length === 0) {
      errors.push({ field: 'channels', code: 'required', message: 'Choisissez au moins un réseau social.' })
    }
    const date = scheduledAt ? new Date(scheduledAt) : null
    if (!date || Number.isNaN(date.getTime())) {
      errors.push({ field: 'scheduledAt', code: 'invalid_date', message: 'Choisissez une date et une heure valides.' })
    } else if (date.getTime() <= now.getTime()) {
      errors.push({ field: 'scheduledAt', code: 'date_not_future', message: 'La date de programmation doit être dans le futur.' })
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    value: errors.length === 0 ? {
      content,
      status,
      channels: status === 'scheduled' ? channels : [],
      scheduledAt: status === 'scheduled' ? new Date(scheduledAt).toISOString() : null,
    } : null,
  }
}

export function createSocialPost(input, { now = new Date(), id = globalThis.crypto?.randomUUID?.() ?? String(Date.now()) } = {}) {
  const result = validateSocialPost(input, now)
  if (!result.valid) {
    const error = new Error('La publication contient des informations invalides.')
    error.name = 'SocialPostValidationError'
    error.details = result.errors
    throw error
  }

  return {
    id,
    content: result.value.content,
    status: result.value.status,
    channels: result.value.channels,
    date: result.value.scheduledAt ?? now.toISOString(),
    createdAt: now.toISOString(),
    updatedAt: now.toISOString(),
  }
}
