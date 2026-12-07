import { useRef, useState } from 'react'
import { Camera, Image as ImageIcon, Link2, X } from 'lucide-react'

/**
 * Reusable editorial product header banner.
 * - Shows the product image with aspect-ratio framing
 * - Supports local file upload (FileReader -> data URL, persisted via onImageChange)
 * - Supports image URL input
 * - Clean tan/crimson placeholder when no image is set
 */
export default function ProductHeaderBanner({ image, alt, productName, category, onImageChange, editable = true }) {
  const fileRef = useRef(null)
  const [showUrlInput, setShowUrlInput] = useState(false)
  const [urlDraft, setUrlDraft] = useState('')
  const [dragOver, setDragOver] = useState(false)

  const handleFile = (file) => {
    if (!file || !file.type.startsWith('image/')) return
    const reader = new FileReader()
    reader.onload = (e) => {
      const result = e.target?.result
      if (typeof result === 'string') onImageChange(result)
    }
    reader.readAsDataURL(file)
  }

  const onFileChange = (e) => {
    const file = e.target.files?.[0]
    handleFile(file)
    // reset so same file can be re-picked
    e.target.value = ''
  }

  const onDrop = (e) => {
    e.preventDefault()
    setDragOver(false)
    const file = e.dataTransfer.files?.[0]
    handleFile(file)
  }

  const onDragOver = (e) => {
    e.preventDefault()
    setDragOver(true)
  }

  const onDragLeave = () => setDragOver(false)

  const applyUrl = () => {
    const trimmed = urlDraft.trim()
    if (!trimmed) return
    onImageChange(trimmed)
    setUrlDraft('')
    setShowUrlInput(false)
  }

  return (
    <div className="relative w-full overflow-hidden border-b border-hairline bg-parchment">
      {/* Image area */}
      <div
        className={`relative w-full ${dragOver ? 'ring-2 ring-inset ring-crimson/40' : ''}`}
        style={{ aspectRatio: '21 / 9', minHeight: '260px' }}
        onDrop={editable ? onDrop : undefined}
        onDragOver={editable ? onDragOver : undefined}
        onDragLeave={editable ? onDragLeave : undefined}
      >
        {image ? (
          <img
            src={image}
            alt={alt || productName || 'Product image'}
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#EDE4D7] paper-grain">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-hairline bg-ivory/80 text-clay mb-4">
              <ImageIcon size={28} strokeWidth={1.5} />
            </div>
            <p className="font-serif text-2xl text-espresso/80">Add a product photo</p>
            <p className="mt-2 text-sm text-umber max-w-sm text-center px-4">
              Drop an image here, upload from your device, or paste a URL. A strong photo helps your campaign feel real.
            </p>
          </div>
        )}

        {/* Soft editorial overlay for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1F1A17]/55 via-[#1F1A17]/10 to-transparent pointer-events-none" />

        {/* Product title overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 md:p-10">
          <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#F6F1EA]/80 mb-2">
            {category || 'Product'}
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#FAF7F2] leading-tight max-w-3xl">
            {productName || 'Untitled product'}
          </h1>
        </div>

        {/* Drag hint */}
        {editable && dragOver && (
          <div className="absolute inset-0 bg-linen/70 border-2 border-dashed border-crimson/50 flex items-center justify-center z-10">
            <p className="font-serif text-xl text-crimson">Drop to set product photo</p>
          </div>
        )}
      </div>

      {/* Controls */}
      {editable && (
        <div className="flex flex-wrap items-center gap-2 px-6 sm:px-8 md:px-10 py-3 bg-ivory/70 border-t border-hairline/70">
          <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-umber mr-2">Product photo</span>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-semibold text-espresso bg-linen border border-hairline hover:border-crimson/40 hover:text-crimson transition-colors"
          >
            <Camera size={14} />
            Upload photo
          </button>
          <button
            type="button"
            onClick={() => setShowUrlInput((v) => !v)}
            className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-semibold text-espresso bg-linen border border-hairline hover:border-crimson/40 hover:text-crimson transition-colors"
          >
            <Link2 size={14} />
            Use image URL
          </button>
          {image && (
            <button
              type="button"
              onClick={() => onImageChange('')}
              className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-semibold text-umber hover:text-crimson transition-colors ml-auto"
            >
              <X size={14} />
              Remove photo
            </button>
          )}
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={onFileChange}
          />
        </div>
      )}

      {/* URL input row */}
      {editable && showUrlInput && (
        <div className="flex flex-col sm:flex-row gap-2 px-6 sm:px-8 md:px-10 py-3 bg-parchment border-t border-hairline/70">
          <label className="sr-only" htmlFor="banner-url">Image URL</label>
          <input
            id="banner-url"
            type="url"
            className="input flex-1"
            placeholder="https://... paste an image URL"
            value={urlDraft}
            onChange={(e) => setUrlDraft(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); applyUrl(); } }}
          />
          <div className="flex gap-2">
            <button type="button" onClick={applyUrl} className="btn-primary px-4 py-2 text-xs">Apply URL</button>
            <button type="button" onClick={() => { setShowUrlInput(false); setUrlDraft(''); }} className="btn-ghost text-xs">Cancel</button>
          </div>
        </div>
      )}
    </div>
  )
}
