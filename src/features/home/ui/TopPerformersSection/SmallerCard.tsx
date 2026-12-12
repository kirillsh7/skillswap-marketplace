'use client'
import { Star } from 'lucide-react'
import Link from 'next/link'

interface SpecialistCardProps {
  userId?: string
  name: string
  description: string
  category: string
  avatarUrl?: string
  avatarAlt?: string
  rating: number
  reviewCount: number
}

export const SmallerCard = ({
  userId,
  avatarUrl,
  avatarAlt,
  category,
  name,
  description,
  rating,
  reviewCount,
}: SpecialistCardProps) => {
  return (
    <Link
      href={userId ? `/users/${userId}` : '#'}
      className='bg-surface-container-lowest rounded-2xl p-6 flex flex-col hover:bg-surface-container-low hover:shadow-md transition-all shadow-sm border border-outline-variant/30 h-full group'
    >
      <div className='flex justify-between items-start mb-6'>
        {avatarUrl ? (
          <img
            alt={avatarAlt || name}
            className='w-16 h-16 rounded-full object-cover'
            src={avatarUrl}
          />
        ) : (
          <div className='w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-2xl'>
            {name[0]}
          </div>
        )}
        <span className='px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full'>
          {category}
        </span>
      </div>

      <h3 className='text-xl font-bold text-on-surface mb-1 group-hover:text-primary transition-colors'>
        {name}
      </h3>
      <p className='text-on-surface-variant text-sm mb-4 flex-grow line-clamp-2'>{description}</p>

      <div className='mt-auto space-y-4'>
        <div className='flex items-center gap-2 text-sm text-on-surface-variant'>
          <Star
            size={16}
            className='text-yellow-400 fill-yellow-400'
          />
          <span className='font-bold text-on-surface'>{rating}</span> ({reviewCount} отзывов)
        </div>

        <div className='flex justify-between items-center pt-4 border-t border-outline-variant/30'>
          <span className='text-sm font-medium text-on-surface-variant'>Профиль</span>
          <span className='text-primary font-semibold text-sm'>Смотреть →</span>
        </div>
      </div>
    </Link>
  )
}
