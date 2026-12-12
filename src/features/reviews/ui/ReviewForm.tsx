'use client'
import { useState } from 'react'
import { createReview } from '../../reviews/model/actions/ReviewAction'
import { Star } from 'lucide-react'
import { useRouter } from 'next/navigation'

export const ReviewForm = ({ orderId }: { orderId: string }) => {
  const [rating, setRating] = useState(0)
  const [text, setText] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (rating === 0) return alert('Поставьте оценку')

    setLoading(true)
    const res = await createReview(orderId, rating, text)
    setLoading(false)

    if (res?.error) alert(res.error)
    else router.refresh()
  }

  return (
    <form
      onSubmit={handleSubmit}
      className='bg-surface-container-lowest p-6 rounded-2xl mt-6 border border-outline-variant/30'
    >
      <h3 className='font-bold text-lg mb-4'>Оставить отзыв</h3>

      <div className='flex gap-1 mb-4'>
        {[1, 2, 3, 4, 5].map(star => (
          <button
            key={star}
            type='button'
            onClick={() => setRating(star)}
          >
            <Star
              className={`w-8 h-8 ${rating >= star ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
            />
          </button>
        ))}
      </div>

      <textarea
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder='Расскажите о вашем опыте...'
        className='w-full p-3 rounded-xl bg-surface-container-low mb-4'
        rows={3}
      />

      <button
        disabled={loading || rating === 0}
        className='bg-primary text-white px-6 py-2 rounded-xl disabled:opacity-50'
      >
        {loading ? 'Отправка...' : 'Отправить'}
      </button>
    </form>
  )
}
