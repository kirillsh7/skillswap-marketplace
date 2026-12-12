import { prisma } from '@/lib/prisma/prisma'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Star, ShieldCheck, Mail, Calendar } from 'lucide-react'

export default async function PublicProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  const user = await prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      firstName: true,
      lastName: true,
      email: true,
      createdAt: true,
      reviewsReceived: true,
      services: {
        where: { published: true },
        orderBy: { createdAt: 'desc' },
      },
    },
  })

  if (!user) notFound()

  // Считаем рейтинг
  const totalReviews = user.reviewsReceived.length
  const avgRating =
    totalReviews > 0
      ? (user.reviewsReceived.reduce((sum, r) => sum + r.rating, 0) / totalReviews).toFixed(1)
      : '0.0'

  const fullName = [user.firstName, user.lastName].filter(Boolean).join(' ') || 'Исполнитель'

  return (
    <div className='container mx-auto py-8 max-w-5xl px-4 space-y-8'>
      <div className='bg-surface-container-lowest p-8 rounded-3xl shadow-sm border border-outline-variant/30 flex flex-col md:flex-row items-center gap-6'>
        <div className='w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-3xl shrink-0'>
          {user.firstName?.[0] || user.email[0].toUpperCase()}
        </div>
        <div className='text-center md:text-left'>
          <h1 className='text-3xl font-extrabold flex items-center justify-center md:justify-start gap-2'>
            {fullName}
            <ShieldCheck className='w-6 h-6 text-green-500' />
          </h1>
          <div className='flex items-center justify-center md:justify-start gap-4 mt-2 text-sm text-on-surface-variant'>
            <span className='flex items-center gap-1'>
              <Star className='w-4 h-4 fill-yellow-400 text-yellow-400' />
              <span className='font-bold text-on-surface'>{avgRating}</span> ({totalReviews}{' '}
              отзывов)
            </span>
            <span className='flex items-center gap-1'>
              <Calendar className='w-4 h-4' />
              На сайте с {new Date(user.createdAt).getFullYear()}
            </span>
          </div>
        </div>
      </div>

      <div className='grid md:grid-cols-3 gap-8'>
        <div className='md:col-span-2 space-y-4'>
          <h2 className='text-2xl font-bold mb-4'>Услуги исполнителя</h2>
          {user.services.length === 0 ? (
            <p className='text-on-surface-variant'>Исполнитель пока не добавил услуги.</p>
          ) : (
            <div className='space-y-3'>
              {user.services.map(service => (
                <Link
                  key={service.id}
                  href={`/services/${service.id}`}
                  className='block bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/50 hover:border-primary/50 transition-colors'
                >
                  <h3 className='font-bold text-lg mb-1'>{service.title}</h3>
                  <p className='text-sm text-on-surface-variant line-clamp-2'>
                    {service.description}
                  </p>
                  <p className='text-primary font-bold mt-3'>Перейти к услуге →</p>
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className='space-y-4'>
          <h2 className='text-2xl font-bold mb-4'>Отзывы</h2>
          {user.reviewsReceived.length === 0 ? (
            <p className='text-sm text-on-surface-variant'>Пока нет отзывов.</p>
          ) : (
            <div className='space-y-3'>
              {user.reviewsReceived.slice(0, 5).map(review => (
                <div
                  key={review.id}
                  className='bg-surface-container-low p-4 rounded-xl text-sm'
                >
                  <div className='flex gap-1 mb-2'>
                    {[1, 2, 3, 4, 5].map(s => (
                      <Star
                        key={s}
                        className={`w-3.5 h-3.5 ${review.rating >= s ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                      />
                    ))}
                  </div>
                  <p className='text-on-surface-variant'>{review.text || 'Без текста'}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
