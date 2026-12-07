import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Calculator, Package, Save, Sparkles, Tag } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { calcMargin, formatINR } from '../data/seedData'
import ProductHeaderBanner from '../components/ProductHeaderBanner'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { workspace, updateProduct, setActiveCampaign } = useApp()
  const product = workspace.products.find((p) => p.id === id)

  const [draft, setDraft] = useState(null)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    if (product) {
      setDraft({
        name: product.name,
        category: product.category,
        description: product.description,
        price: String(product.price),
        cost: String(product.cost),
        stock: String(product.stock),
        sku: product.sku || '',
        uspText: (product.usp || []).join(', '),
        image: product.image || '',
        imageAlt: product.imageAlt || '',
        status: product.status || 'In stock',
      })
    }
  }, [product?.id])

  if (!product || !draft) {
    return (
      <div className="max-w-3xl py-16">
        <p className="label text-clay mb-3">Product not found</p>
        <h1 className="font-serif text-3xl text-espresso mb-4">This product doesn't exist in your catalogue.</h1>
        <Link to="/app" className="btn-secondary inline-flex">Back to Business Hub</Link>
      </div>
    )
  }

  const priceNum = Number(draft.price) || 0
  const costNum = Number(draft.cost) || 0
  const { margin, profit } = calcMargin(priceNum, costNum)
  const marginHealth = margin >= 60 ? { label: 'Healthy margin', color: 'text-sage', bg: 'bg-[#EDF3EC] border-[#D5E2D2]' }
    : margin >= 35 ? { label: 'Workable margin', color: 'text-[#A06A2C]', bg: 'bg-[#FBF5EA] border-[#ECDDC2]' }
    : { label: 'Thin margin', color: 'text-[#A0433A]', bg: 'bg-[#FBF1EF] border-[#EBCDC8]' }

  const onSave = () => {
    const stockNum = Number(draft.stock) || 0
    updateProduct(product.id, {
      name: draft.name.trim() || product.name,
      category: draft.category.trim() || 'Product',
      description: draft.description.trim(),
      price: priceNum,
      cost: costNum,
      stock: stockNum,
      sku: draft.sku.trim(),
      usp: draft.uspText.split(',').map((s) => s.trim()).filter(Boolean).slice(0, 6),
      image: draft.image,
      imageAlt: draft.imageAlt || draft.name,
      status: stockNum <= 0 ? 'Out of stock' : stockNum <= 20 ? 'Low stock' : 'In stock',
    })
    setSaved(true)
    setTimeout(() => setSaved(false), 1800)
  }

  const onImageChange = (value) => {
    setDraft((d) => ({ ...d, image: value }))
    // persist image immediately so it feels effortless
    updateProduct(product.id, { image: value, imageAlt: draft?.name || product.name })
  }

  const launchCampaign = () => {
    // save latest edits before launching
    const stockNum = Number(draft.stock) || 0
    updateProduct(product.id, {
      name: draft.name.trim() || product.name,
      category: draft.category.trim() || 'Product',
      description: draft.description.trim(),
      price: priceNum,
      cost: costNum,
      stock: stockNum,
      sku: draft.sku.trim(),
      usp: draft.uspText.split(',').map((s) => s.trim()).filter(Boolean).slice(0, 6),
      image: draft.image,
      imageAlt: draft.imageAlt || draft.name,
      status: stockNum <= 0 ? 'Out of stock' : stockNum <= 20 ? 'Low stock' : 'In stock',
    })
    setActiveCampaign({ productId: product.id })
    navigate('/app/studio')
  }

  return (
    <div className="max-w-[1400px]">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <Link to="/app" className="inline-flex items-center gap-2 text-sm text-umber hover:text-espresso transition-colors">
          <ArrowLeft size={16} />
          Back to Business & Products
        </Link>
        <div className="flex items-center gap-2">
          {saved && <span className="text-xs text-sage font-medium">Saved</span>}
          <button onClick={onSave} className="btn-secondary text-xs px-4 py-2">
            <Save size={14} /> Save changes
          </button>
          <button onClick={launchCampaign} className="btn-primary text-xs px-4 py-2">
            <Sparkles size={14} /> Launch campaign for this product
          </button>
        </div>
      </div>

      <div className="card overflow-hidden">
        <ProductHeaderBanner
          image={draft.image}
          alt={draft.imageAlt || draft.name}
          productName={draft.name || 'Untitled product'}
          category={draft.category}
          onImageChange={onImageChange}
          editable={true}
        />

        <div className="p-6 sm:p-8">
          <div className="grid lg:grid-cols-12 gap-8">
            {/* Left: details form */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="label text-clay mb-2">Product details</p>
                <h2 className="font-serif text-2xl text-espresso">Make it yours</h2>
                <p className="text-sm text-umber mt-1">Update the details, drop in your own photo, and keep your catalogue ready for campaigns.</p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="label mb-1.5">Product name</label>
                  <input className="input" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
                </div>
                <div>
                  <label className="label mb-1.5">Category</label>
                  <input className="input" value={draft.category} onChange={(e) => setDraft({ ...draft, category: e.target.value })} />
                </div>
                <div>
                  <label className="label mb-1.5">SKU</label>
                  <input className="input" value={draft.sku} onChange={(e) => setDraft({ ...draft, sku: e.target.value })} />
                </div>
                <div className="sm:col-span-2">
                  <label className="label mb-1.5">Description</label>
                  <textarea className="input min-h-[110px]" value={draft.description} onChange={(e) => setDraft({ ...draft, description: e.target.value })} />
                </div>
                <div className="sm:col-span-2">
                  <label className="label mb-1.5">USP tags (comma separated)</label>
                  <input className="input" value={draft.uspText} onChange={(e) => setDraft({ ...draft, uspText: e.target.value })} placeholder="8-hr wear, Smudge-resistant, Almond oil" />
                  <div className="mt-2 flex flex-wrap gap-2">
                    {draft.uspText.split(',').map((s) => s.trim()).filter(Boolean).map((u) => (
                      <span key={u} className="px-2.5 py-1 text-[11px] bg-parchment border border-hairline text-umber inline-flex items-center gap-1">
                        <Tag size={10} /> {u}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right: pricing & margin */}
            <div className="lg:col-span-5 space-y-5">
              <div className="bg-parchment/60 border border-hairline p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Calculator size={16} className="text-clay" />
                  <p className="label text-clay">Pricing & margin</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="label mb-1.5">Selling price (₹)</label>
                    <input className="input tabular-nums" type="number" min="0" value={draft.price} onChange={(e) => setDraft({ ...draft, price: e.target.value })} />
                  </div>
                  <div>
                    <label className="label mb-1.5">Unit cost (₹)</label>
                    <input className="input tabular-nums" type="number" min="0" value={draft.cost} onChange={(e) => setDraft({ ...draft, cost: e.target.value })} />
                  </div>
                </div>

                <div className="mt-5 pt-5 border-t border-hairline space-y-3">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-sm text-umber">Gross profit per unit</span>
                    <span className="font-serif text-2xl text-espresso tabular-nums">{formatINR(profit)}</span>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-sm text-umber">Gross margin</span>
                    <span className={`font-serif text-2xl tabular-nums ${marginHealth.color}`}>{margin.toFixed(1)}%</span>
                  </div>
                  <div className={`inline-flex px-2.5 py-1 text-[11px] font-semibold border ${marginHealth.bg} ${marginHealth.color}`}>
                    {marginHealth.label}
                  </div>
                </div>
                <p className="mt-4 text-xs text-umber leading-relaxed">
                  MarketMate uses this margin to recommend offers that protect your profit (and respect rules like “never discount below 15%”).
                </p>
              </div>

              <div className="bg-ivory border border-hairline p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Package size={16} className="text-clay" />
                  <p className="label text-clay">Stock & status</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="label mb-1.5">Units in stock</label>
                    <input className="input tabular-nums" type="number" min="0" value={draft.stock} onChange={(e) => setDraft({ ...draft, stock: e.target.value })} />
                  </div>
                  <div>
                    <p className="label mb-1.5">Status</p>
                    <div className="h-[42px] flex items-center">
                      {(() => {
                        const s = Number(draft.stock) || 0
                        const status = s <= 0 ? 'Out of stock' : s <= 20 ? 'Low stock' : 'In stock'
                        const cls = status === 'In stock' ? 'bg-[#EDF3EC] text-sage border-[#D5E2D2]'
                          : status === 'Low stock' ? 'bg-[#FBF5EA] text-[#A06A2C] border-[#ECDDC2]'
                          : 'bg-[#FBF1EF] text-[#A0433A] border-[#EBCDC8]'
                        return <span className={`px-3 py-1.5 text-xs font-semibold border ${cls}`}>{status}</span>
                      })()}
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-[#F3EDEA] border border-[#E6D6D2] p-5">
                <p className="font-serif text-xl text-espresso mb-2">Ready to market this product?</p>
                <p className="text-sm text-umber leading-relaxed mb-4">
                  We’ll carry <span className="font-medium text-espresso">{draft.name || product.name}</span>, its margin, and your brand rules into the Audience & Offer Studio.
                </p>
                <button onClick={launchCampaign} className="btn-primary w-full">
                  Launch campaign for this product
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
