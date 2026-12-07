import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Edit3, MapPin, Plus, Save, Tag, X } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { calcMargin, formatINR } from '../data/seedData'

function MarginPill({ price, cost }) {
  const { margin } = calcMargin(price, cost)
  const good = margin >= 50
  return (
    <span className={`inline-flex items-center px-2 py-0.5 text-[11px] font-semibold tabular-nums border ${good ? 'bg-[#EDF3EC] text-sage border-[#D5E2D2]' : 'bg-[#FBF1EF] text-[#A0433A] border-[#EBCDC8]'}`}>
      {margin.toFixed(1)}% margin
    </span>
  )
}

export default function BusinessHub() {
  const { workspace, updateBusiness, updateBrandVoice, setActiveCampaign, addProduct } = useApp()
  const { business, brandVoice, products } = workspace
  const navigate = useNavigate()

  const [editingVoice, setEditingVoice] = useState(false)
  const [voiceDraft, setVoiceDraft] = useState(null)
  const [showAdd, setShowAdd] = useState(false)
  const [newProduct, setNewProduct] = useState({
    name: '', category: '', price: '', cost: '', stock: '', description: '', usp: '', image: '',
  })

  const openVoiceEdit = () => {
    setVoiceDraft({
      toneTags: brandVoice.toneTags.join(', '),
      hardRules: brandVoice.hardRules.join('\n'),
      deliveryNotes: brandVoice.deliveryNotes,
      audienceNote: brandVoice.audienceNote,
    })
    setEditingVoice(true)
  }

  const saveVoice = () => {
    updateBrandVoice({
      toneTags: voiceDraft.toneTags.split(',').map((s) => s.trim()).filter(Boolean),
      hardRules: voiceDraft.hardRules.split('\n').map((s) => s.trim()).filter(Boolean),
      deliveryNotes: voiceDraft.deliveryNotes.trim(),
      audienceNote: voiceDraft.audienceNote.trim(),
    })
    setEditingVoice(false)
  }

  const launchCampaign = (productId) => {
    setActiveCampaign({ productId })
    navigate('/app/studio')
  }

  const handleAddProduct = (e) => {
    e.preventDefault()
    if (!newProduct.name.trim()) return
    const id = 'p_' + Math.random().toString(36).slice(2, 8)
    addProduct({
      id,
      name: newProduct.name.trim(),
      category: newProduct.category.trim() || 'Product',
      description: newProduct.description.trim() || 'A new product from your catalogue.',
      price: Number(newProduct.price) || 0,
      cost: Number(newProduct.cost) || 0,
      stock: Number(newProduct.stock) || 0,
      status: Number(newProduct.stock) > 10 ? 'In stock' : Number(newProduct.stock) > 0 ? 'Low stock' : 'Out of stock',
      sku: 'NH-NEW-' + id.slice(-3).toUpperCase(),
      usp: newProduct.usp.split(',').map((s) => s.trim()).filter(Boolean).slice(0, 4),
      image: newProduct.image.trim(),
      imageAlt: newProduct.name.trim(),
      tags: ['New'],
    })
    setNewProduct({ name: '', category: '', price: '', cost: '', stock: '', description: '', usp: '', image: '' })
    setShowAdd(false)
  }

  return (
    <div className="space-y-8 max-w-[1400px]">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <p className="label text-clay mb-2">Business & Product Hub</p>
          <h1 className="font-serif text-3xl sm:text-4xl text-espresso leading-tight">
            {business.name}
          </h1>
          <p className="mt-2 text-sm text-umber flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>{business.category}</span>
            <span className="inline-flex items-center gap-1"><MapPin size={13} /> {business.location}</span>
          </p>
        </div>
        <div className="bg-ivory border border-hairline px-5 py-4 max-w-md">
          <p className="text-[10px] font-semibold tracking-[0.12em] uppercase text-umber mb-1">Brand promise</p>
          <p className="font-serif text-lg text-espresso leading-snug">{business.tagline}</p>
        </div>
      </div>

      <div className="grid xl:grid-cols-12 gap-6">
        {/* Brand Voice */}
        <section className="xl:col-span-4 card p-6">
          <div className="flex items-start justify-between gap-4 mb-5">
            <div>
              <p className="label text-clay mb-1">Brand voice & guardrails</p>
              <h2 className="font-serif text-2xl text-espresso">How you sound</h2>
            </div>
            {!editingVoice && (
              <button onClick={openVoiceEdit} className="p-2 text-umber hover:text-crimson hover:bg-parchment transition-colors" aria-label="Edit brand voice">
                <Edit3 size={16} />
              </button>
            )}
          </div>

          {!editingVoice ? (
            <div className="space-y-5">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.12em] uppercase text-umber mb-2">Tone</p>
                <div className="flex flex-wrap gap-2">
                  {brandVoice.toneTags.map((t) => (
                    <span key={t} className="px-2.5 py-1 text-xs bg-parchment border border-hairline text-espresso">{t}</span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-[10px] font-semibold tracking-[0.12em] uppercase text-umber mb-2">Hard rules</p>
                <ul className="space-y-2">
                  {brandVoice.hardRules.map((r) => (
                    <li key={r} className="flex gap-2 text-sm text-umber leading-relaxed">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-crimson flex-shrink-0" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="pt-4 border-t border-hairline">
                <p className="text-[10px] font-semibold tracking-[0.12em] uppercase text-umber mb-2">Delivery & notes</p>
                <p className="text-sm text-umber leading-relaxed">{brandVoice.deliveryNotes}</p>
              </div>
              <div>
                <p className="text-[10px] font-semibold tracking-[0.12em] uppercase text-umber mb-2">Primary audience</p>
                <p className="text-sm text-umber leading-relaxed">{brandVoice.audienceNote}</p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="label mb-1.5">Tone tags (comma separated)</label>
                <input className="input" value={voiceDraft.toneTags} onChange={(e) => setVoiceDraft({ ...voiceDraft, toneTags: e.target.value })} />
              </div>
              <div>
                <label className="label mb-1.5">Hard rules (one per line)</label>
                <textarea className="input min-h-[120px]" value={voiceDraft.hardRules} onChange={(e) => setVoiceDraft({ ...voiceDraft, hardRules: e.target.value })} />
              </div>
              <div>
                <label className="label mb-1.5">Delivery & notes</label>
                <textarea className="input min-h-[70px]" value={voiceDraft.deliveryNotes} onChange={(e) => setVoiceDraft({ ...voiceDraft, deliveryNotes: e.target.value })} />
              </div>
              <div>
                <label className="label mb-1.5">Primary audience</label>
                <textarea className="input min-h-[70px]" value={voiceDraft.audienceNote} onChange={(e) => setVoiceDraft({ ...voiceDraft, audienceNote: e.target.value })} />
              </div>
              <div className="flex gap-2 pt-2">
                <button onClick={saveVoice} className="btn-primary text-xs px-4 py-2"><Save size={14} /> Save voice</button>
                <button onClick={() => setEditingVoice(false)} className="btn-ghost text-xs">Cancel</button>
              </div>
            </div>
          )}
        </section>

        {/* Product catalogue */}
        <section className="xl:col-span-8">
          <div className="flex items-end justify-between gap-4 mb-4">
            <div>
              <p className="label text-clay mb-1">Product catalogue</p>
              <h2 className="font-serif text-2xl text-espresso">What you sell</h2>
              <p className="text-sm text-umber mt-1">Open a product to manage its photo, margin, and launch a campaign.</p>
            </div>
            <button onClick={() => setShowAdd((v) => !v)} className="btn-secondary text-xs px-4 py-2">
              <Plus size={14} /> Add product
            </button>
          </div>

          {showAdd && (
            <form onSubmit={handleAddProduct} className="card p-5 mb-5">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm font-semibold text-espresso">Add a new product</p>
                <button type="button" onClick={() => setShowAdd(false)} className="p-1 text-umber hover:text-espresso"><X size={16} /></button>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="label mb-1.5">Product name *</label>
                  <input className="input" value={newProduct.name} onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })} required placeholder="Rosewood Lip Tint" />
                </div>
                <div>
                  <label className="label mb-1.5">Category</label>
                  <input className="input" value={newProduct.category} onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })} placeholder="Lips / Skin / Eyes" />
                </div>
                <div>
                  <label className="label mb-1.5">Image URL (optional)</label>
                  <input className="input" value={newProduct.image} onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })} placeholder="https://..." />
                </div>
                <div>
                  <label className="label mb-1.5">Selling price (₹)</label>
                  <input className="input" type="number" min="0" value={newProduct.price} onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })} placeholder="549" />
                </div>
                <div>
                  <label className="label mb-1.5">Unit cost (₹)</label>
                  <input className="input" type="number" min="0" value={newProduct.cost} onChange={(e) => setNewProduct({ ...newProduct, cost: e.target.value })} placeholder="185" />
                </div>
                <div>
                  <label className="label mb-1.5">Stock</label>
                  <input className="input" type="number" min="0" value={newProduct.stock} onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })} placeholder="42" />
                </div>
                <div className="sm:col-span-2 lg:col-span-3">
                  <label className="label mb-1.5">USPs (comma separated)</label>
                  <input className="input" value={newProduct.usp} onChange={(e) => setNewProduct({ ...newProduct, usp: e.target.value })} placeholder="8-hr wear, Smudge-resistant, Almond oil" />
                </div>
                <div className="sm:col-span-2 lg:col-span-3">
                  <label className="label mb-1.5">Description</label>
                  <textarea className="input min-h-[70px]" value={newProduct.description} onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })} placeholder="What makes this product special?" />
                </div>
              </div>
              <div className="mt-4 flex gap-2">
                <button type="submit" className="btn-primary text-xs px-4 py-2">Add product</button>
                <button type="button" onClick={() => setShowAdd(false)} className="btn-ghost text-xs">Cancel</button>
              </div>
            </form>
          )}

          <div className="grid sm:grid-cols-2 gap-5">
            {products.map((p) => {
              const { margin, profit } = calcMargin(p.price, p.cost)
              return (
                <article key={p.id} className="card group overflow-hidden flex flex-col">
                  <Link to={`/app/products/${p.id}`} className="block relative aspect-[4/3] bg-parchment overflow-hidden">
                    {p.image ? (
                      <img src={p.image} alt={p.imageAlt || p.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]" />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center paper-grain">
                        <div className="text-center px-4">
                          <div className="mx-auto h-12 w-12 rounded-full border border-hairline bg-ivory flex items-center justify-center text-clay mb-2">
                            <Tag size={20} />
                          </div>
                          <p className="font-serif text-lg text-umber/70">No photo yet</p>
                        </div>
                      </div>
                    )}
                    <div className="absolute top-3 left-3 flex gap-2">
                      {p.tags?.slice(0, 2).map((t) => (
                        <span key={t} className="px-2 py-1 text-[10px] font-semibold tracking-wide uppercase bg-ivory/92 text-espresso border border-hairline/80">
                          {t}
                        </span>
                      ))}
                    </div>
                  </Link>
                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[10px] font-semibold tracking-[0.12em] uppercase text-umber mb-1">{p.category}</p>
                        <Link to={`/app/products/${p.id}`} className="font-serif text-xl text-espresso hover:text-crimson transition-colors leading-snug">
                          {p.name}
                        </Link>
                      </div>
                      <MarginPill price={p.price} cost={p.cost} />
                    </div>
                    <p className="mt-3 text-sm text-umber leading-relaxed line-clamp-2">{p.description}</p>
                    <div className="mt-4 grid grid-cols-3 gap-3 text-sm">
                      <div>
                        <p className="text-[10px] tracking-[0.08em] uppercase text-umber mb-0.5">Price</p>
                        <p className="font-semibold text-espresso tabular-nums">{formatINR(p.price)}</p>
                      </div>
                      <div>
                        <p className="text-[10px] tracking-[0.08em] uppercase text-umber mb-0.5">Profit / unit</p>
                        <p className="font-semibold text-espresso tabular-nums">{formatINR(profit)}</p>
                      </div>
                      <div>
                        <p className="text-[10px] tracking-[0.08em] uppercase text-umber mb-0.5">Stock</p>
                        <p className={`font-semibold tabular-nums ${p.stock <= 20 ? 'text-[#A06A2C]' : 'text-espresso'}`}>{p.stock}</p>
                      </div>
                    </div>
                    <div className="mt-5 pt-4 border-t border-hairline flex items-center justify-between gap-3">
                      <Link to={`/app/products/${p.id}`} className="text-sm font-semibold text-espresso hover:text-crimson inline-flex items-center gap-1.5 transition-colors">
                        Open product <ArrowRight size={14} />
                      </Link>
                      <button
                        onClick={() => launchCampaign(p.id)}
                        className="text-xs font-semibold text-crimson hover:text-crimson-dark inline-flex items-center gap-1.5 transition-colors"
                      >
                        Launch campaign
                        <ArrowRight size={13} />
                      </button>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </section>
      </div>
    </div>
  )
}
