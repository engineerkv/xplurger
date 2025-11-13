import React from 'react'

/**
 * Renders rich text content with hashtags, mentions, and links
 * @param text - The text content to render
 * @returns Array of React elements with formatted text
 */
export const renderRichText = (text: string): React.ReactNode[] => {
  if (!text) return []

  // Regex patterns
  const hashtagPattern = /#[\w]+/g
  const mentionPattern = /@[\w]+/g
  const urlPattern = /(https?:\/\/[^\s]+)/g

  const parts: React.ReactNode[] = []
  let lastIndex = 0
  let key = 0

  // Find all matches with their positions
  const matches: Array<{ start: number; end: number; type: 'hashtag' | 'mention' | 'url'; text: string }> = []

  // Find hashtags
  let match
  while ((match = hashtagPattern.exec(text)) !== null) {
    matches.push({
      start: match.index,
      end: match.index + match[0].length,
      type: 'hashtag',
      text: match[0],
    })
  }

  // Find mentions
  hashtagPattern.lastIndex = 0
  while ((match = mentionPattern.exec(text)) !== null) {
    matches.push({
      start: match.index,
      end: match.index + match[0].length,
      type: 'mention',
      text: match[0],
    })
  }

  // Find URLs
  hashtagPattern.lastIndex = 0
  while ((match = urlPattern.exec(text)) !== null) {
    matches.push({
      start: match.index,
      end: match.index + match[0].length,
      type: 'url',
      text: match[0],
    })
  }

  // Sort matches by position
  matches.sort((a, b) => a.start - b.start)

  // Remove overlapping matches (prioritize: url > mention > hashtag)
  const filteredMatches: typeof matches = []
  for (const currentMatch of matches) {
    const overlaps = filteredMatches.some(
      existing =>
        (currentMatch.start >= existing.start && currentMatch.start < existing.end) ||
        (currentMatch.end > existing.start && currentMatch.end <= existing.end) ||
        (currentMatch.start <= existing.start && currentMatch.end >= existing.end)
    )

    if (!overlaps) {
      filteredMatches.push(currentMatch)
    }
  }

  // Build parts array
  filteredMatches.forEach(match => {
    // Add text before match
    if (match.start > lastIndex) {
      parts.push(
        <span key={key++}>{text.substring(lastIndex, match.start)}</span>
      )
    }

    // Add formatted match
    if (match.type === 'hashtag') {
      parts.push(
        <span key={key++} className="caption-hashtag">
          {match.text}
        </span>
      )
    } else if (match.type === 'mention') {
      parts.push(
        <span key={key++} className="caption-mention">
          {match.text}
        </span>
      )
    } else if (match.type === 'url') {
      parts.push(
        <a
          key={key++}
          href={match.text}
          target="_blank"
          rel="noopener noreferrer"
          className="caption-link"
          onClick={e => e.stopPropagation()}
        >
          {match.text}
        </a>
      )
    }

    lastIndex = match.end
  })

  // Add remaining text
  if (lastIndex < text.length) {
    parts.push(<span key={key++}>{text.substring(lastIndex)}</span>)
  }

  return parts.length > 0 ? parts : [<span key={0}>{text}</span>]
}

