import { useLayoutEffect, useRef, useState } from 'react'

interface AudioBlobPlayerProps {
  blob: Blob
  className?: string
}

export function AudioBlobPlayer({ blob, className = '' }: AudioBlobPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [failedBlob, setFailedBlob] = useState<Blob>()

  useLayoutEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    const url = URL.createObjectURL(blob)
    audio.src = url
    return () => {
      audio.removeAttribute('src')
      audio.load()
      URL.revokeObjectURL(url)
    }
  }, [blob])

  if (!blob.size) {
    return <p className="text-xs text-danger">Esta grabación está vacía. Vuelve a grabarla.</p>
  }

  return (
    <>
      <audio
        ref={audioRef}
        controls
        preload="metadata"
        onError={() => setFailedBlob(blob)}
        hidden={failedBlob === blob}
        className={`h-10 w-full max-w-md accent-primary ${className}`}
      />
      {failedBlob === blob && (
        <p role="alert" className="text-xs text-danger">
          No se pudo reproducir esta grabación. Prueba a grabarla de nuevo.
        </p>
      )}
    </>
  )
}
