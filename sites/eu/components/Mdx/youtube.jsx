import React from 'react'

export const YouTube = ({ id, playlist, params }) => (
  <iframe
    style={{ width: '100%', aspectRatio: '16/9' }}
    src={
      playlist
        ? `https://www.youtube.com/embed/videoseries?list=${id}`
        : `https://www.youtube.com/embed/${id}?${params || ''}`
    }
    frameBorder="0"
    allowFullScreen
    loading="lazy"
  />
)
