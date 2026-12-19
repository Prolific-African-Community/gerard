import { useCallback, useEffect, useRef, useState } from 'react'

type Item = { id: string; authorKind: 'DISPATCH' | 'DRIVER'; body: string; imageMime: string | null; createdAt: string }
const maxPhotoSize = 3 * 1024 * 1024
const errorMessage = 'Messagerie indisponible. Vérifiez la connexion ou l’affectation.'

function readPhoto(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => typeof reader.result === 'string' ? resolve(reader.result) : reject()
    reader.onerror = () => reject()
    reader.readAsDataURL(file)
  })
}

export function MissionChat({ missionId, canSend = true }: { missionId: string; canSend?: boolean }) {
  const url = '/api/mission-chat/' + encodeURIComponent(missionId)
  const [items, setItems] = useState<Item[]>([])
  const [body, setBody] = useState('')
  const [photo, setPhoto] = useState<File | null>(null)
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)
  const fileInput = useRef<HTMLInputElement>(null)
  const requestNumber = useRef(0)
  const load = useCallback(async () => {
    const request = ++requestNumber.current
    try {
      const response = await fetch(url, { cache: 'no-store' })
      if (request !== requestNumber.current) return
      if (!response.ok) {
        if (response.status === 401 || response.status === 403 || response.status === 404) setItems([])
        throw new Error()
      }
      const result: {items: Item[]} = await response.json()
      if (request === requestNumber.current) setItems(result.items)
    } catch {
      if (request === requestNumber.current) setError(errorMessage)
    }
  }, [url])
  useEffect(() => {
    void load()
    const timer = window.setInterval(() => { if (!document.hidden) void load() }, 12000)
    return () => { window.clearInterval(timer); ++requestNumber.current }
  }, [load])
  async function send() {
    if (sending || (!body.trim() && !photo)) return
    setSending(true)
    setError('')
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ body, photo: photo ? await readPhoto(photo) : null }),
      })
      if (!response.ok) throw new Error()
      setBody('')
      setPhoto(null)
      if (fileInput.current) fileInput.current.value = ''
      await load()
    } catch { setError('Envoi impossible. Le message n’a pas été confirmé.') }
    finally { setSending(false) }
  }
  return (
    <section aria-label="Messagerie de mission" className="mt-4 space-y-3 rounded-2xl border border-black/10 bg-white p-4 text-sm text-[#11130f]">
      <div className="flex items-center justify-between">
        <h3 className="font-bold">Messages de la mission</h3>
        <button type="button" className="underline" onClick={() => { setError(''); void load() }}>Actualiser</button>
      </div>
      {error ? <p role="status" className="text-red-700">{error}</p> : null}
      <ul className="max-h-64 space-y-2 overflow-y-auto">
        {items.length === 0 ? <li className="text-gray-600">Aucun message.</li> : items.map(item => (
          <li key={item.id} className="rounded-xl bg-gray-100 p-3">
            <span className="mr-2 font-semibold">{item.authorKind === 'DRIVER' ? 'Chauffeur' : 'Dispatch'}</span>
            <time dateTime={item.createdAt} className="text-xs text-gray-600">{new Date(item.createdAt).toLocaleString('fr-FR')}</time>
            {item.body ? <p className="mt-1 whitespace-pre-wrap break-words">{item.body}</p> : null}
            {item.imageMime ? (
              <details className="mt-2">
                <summary className="cursor-pointer underline">Afficher la photo / le QR code</summary>
                <img
                  alt="Photo ou QR code joint à la mission"
                  loading="lazy"
                  src={url + '?image=' + encodeURIComponent(item.id)}
                  className="mt-2 h-auto max-w-full rounded-lg bg-white"
                />
                <a className="mt-2 inline-block underline" href={url + '?image=' + encodeURIComponent(item.id)} target="_blank" rel="noopener noreferrer">Ouvrir en taille réelle</a>
              </details>
            ) : null}
          </li>
        ))}
      </ul>
      {canSend ? <div className="space-y-2">
        <textarea aria-label="Message" placeholder="Écrire un message…" rows={2} maxLength={2000} value={body} disabled={sending} onChange={event => setBody(event.target.value)} className="w-full rounded-xl border border-gray-300 p-2" />
        <label className="block text-xs">Photo / QR code (PNG, JPEG ou WebP, 3 Mo max.)
          <input ref={fileInput} type="file" accept="image/png,image/jpeg,image/webp" disabled={sending} className="mt-1 block max-w-full" onChange={event => {
            const file = event.target.files?.[0] ?? null
            if (file && (file.size > maxPhotoSize || !['image/png', 'image/jpeg', 'image/webp'].includes(file.type))) {
              event.target.value = ''
              setPhoto(null)
              setError('Choisissez une image PNG, JPEG ou WebP de 3 Mo maximum.')
              return
            }
            setError('')
            setPhoto(file)
          }} />
        </label>
        <button type="button" disabled={sending || (!body.trim() && !photo)} onClick={() => void send()} className="rounded-xl bg-[#11130f] px-4 py-2 text-white disabled:opacity-50">{sending ? 'Envoi…' : 'Envoyer'}</button>
      </div> : null}
    </section>
  )
}
