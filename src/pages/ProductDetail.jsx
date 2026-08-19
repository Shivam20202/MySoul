import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ShoppingBag, Check, Truck, ShieldCheck } from 'lucide-react'
import { getProductBySlug } from '../services/products.service'

export default function ProductDetail() {
  const { slug } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getProductBySlug(slug).then((data) => {
      setProduct(data)
      setLoading(false)
    })
  }, [slug])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg-primary pt-20">
        <div className="w-10 h-10 border-2 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-bg-primary pt-20 px-5 text-center">
        <h1 className="font-playfair font-bold text-3xl text-heading mb-3">Product Not Found</h1>
        <p className="font-poppins text-body mb-6">The product you're looking for doesn't exist or has been removed.</p>
        <Link to="/" className="btn-primary">Back to Home</Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-bg-primary pt-24 pb-16">
      <div className="max-w-5xl mx-auto px-5 lg:px-8">

        <Link to="/" className="inline-flex items-center gap-2 font-poppins text-sm text-accent hover:text-orange transition-colors mb-6">
          <ArrowLeft className="w-4 h-4" />
          Back to Store
        </Link>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl overflow-hidden border border-border bg-card shadow-luxury"
          >
            <img src={product.image} alt={product.title} className="w-full h-[400px] md:h-[500px] object-cover" />
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="flex flex-col gap-4"
          >
            <span className="self-start section-tag">{product.category}</span>
            <h1 className="font-playfair font-bold text-3xl md:text-4xl text-heading leading-tight">{product.title}</h1>
            <p className="font-poppins text-2xl font-semibold text-accent">
              ₹{product.price.toLocaleString('en-IN')}
              <span className="text-sm font-normal text-body/50 ml-2">Starting price</span>
            </p>
            <p className="font-poppins text-body leading-relaxed">
              This is a placeholder product description. When the Store API is integrated, this content will be fetched dynamically from the backend service layer.
            </p>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-4 mt-2">
              {[
                { icon: ShieldCheck, label: 'Certified & Energized' },
                { icon: Check, label: '100% Authentic' },
                { icon: Truck, label: 'Free Shipping' },
              ].map(({ icon: Icon, label }) => (
                <span key={label} className="flex items-center gap-2 font-poppins text-xs text-body">
                  <Icon className="w-4 h-4 text-accent" /> {label}
                </span>
              ))}
            </div>

            <button className="btn-primary mt-4 self-start">
              <ShoppingBag className="w-4 h-4" />
              Add to Cart
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
