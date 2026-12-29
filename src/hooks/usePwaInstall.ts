import { useCallback, useEffect, useState } from 'react'

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

function isStandalone() {
  if (typeof window === 'undefined') return false
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  )
}

function isIosSafari() {
  if (typeof navigator === 'undefined') return false
  const ua = navigator.userAgent
  const ios = /iPad|iPhone|iPod/.test(ua)
  const webkit = /WebKit/i.test(ua)
  const other = /CriOS|FxiOS|OPiOS|EdgiOS/i.test(ua)
  return ios && webkit && !other
}

export function usePwaInstall() {
  const [installed, setInstalled] = useState(isStandalone)
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null)
  const [iosHint, setIosHint] = useState(false)
  const ios = isIosSafari()

  useEffect(() => {
    const media = window.matchMedia('(display-mode: standalone)')
    const onMode = (e: MediaQueryListEvent) => {
      if (e.matches) {
        setInstalled(true)
        setDeferred(null)
      }
    }
    const onPrompt = (e: Event) => {
      e.preventDefault()
      setDeferred(e as BeforeInstallPromptEvent)
    }
    const onInstalled = () => {
      setInstalled(true)
      setDeferred(null)
      setIosHint(false)
    }
    media.addEventListener('change', onMode)
    window.addEventListener('beforeinstallprompt', onPrompt)
    window.addEventListener('appinstalled', onInstalled)
    return () => {
      media.removeEventListener('change', onMode)
      window.removeEventListener('beforeinstallprompt', onPrompt)
      window.removeEventListener('appinstalled', onInstalled)
    }
  }, [])

  const install = useCallback(async () => {
    if (deferred) {
      setDeferred(null)
      await deferred.prompt()
      const choice = await deferred.userChoice
      if (choice.outcome === 'accepted') {
        setInstalled(true)
      }
      return
    }
    if (ios) setIosHint(true)
  }, [deferred, ios])

  return {
    canInstall: !installed && (!!deferred || ios),
    iosHint,
    closeIosHint: () => setIosHint(false),
    install,
  }
}
