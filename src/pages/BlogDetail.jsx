import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Calendar, Clock } from 'lucide-react'
import { getBlogBySlug } from '../services/blogs.service'

function formatDate(dateStr) {
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
}

export default function BlogDetail() {
  const { slug } = useParams()
  const [blog, setBlog] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getBlogBySlug(slug).then((data) => {
      setBlog(data)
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

  if (!blog) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-bg-primary pt-20 px-5 text-center">
        <h1 className="font-playfair font-bold text-3xl text-heading mb-3">Article Not Found</h1>
        <p className="font-poppins text-body mb-6">The article you're looking for doesn't exist or has been removed.</p>
        <Link to="/" className="btn-primary">Back to Home</Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-bg-primary pt-24 pb-16">
      <article className="max-w-3xl mx-auto px-5 lg:px-8">

        <Link to="/" className="inline-flex items-center gap-2 font-poppins text-sm text-accent hover:text-orange transition-colors mb-6">
          <ArrowLeft className="w-4 h-4" />
          Back to Blogs
        </Link>

        <span className="section-tag mb-4">{blog.category}</span>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-playfair font-bold text-3xl md:text-4xl text-heading leading-tight mb-4"
        >
          {blog.title}
        </motion.h1>

        <div className="flex items-center gap-4 font-poppins text-xs text-body/60 mb-6">
          <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> {formatDate(blog.date)}</span>
          <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> 5 min read</span>
        </div>

        <motion.img
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          src={blog.image}
          alt={blog.title}
          className="w-full h-[400px] object-cover rounded-2xl mb-8 shadow-luxury"
        />

        <div className="font-poppins text-body leading-relaxed text-base space-y-4">
          <p>{blog.excerpt}</p>
          <p>This is a placeholder blog article. When the CMS or Blog API is integrated, this content will be fetched dynamically from the backend service layer, including full article body, author info, and related posts.</p>
          <p>MySoul School brings you authentic Vedic wisdom, practical spirituality, and expert-led courses to help you navigate life with cosmic clarity.</p>
        </div>
      </article>
    </div>
  )
}
