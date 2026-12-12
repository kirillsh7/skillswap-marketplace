import { MoveRight } from 'lucide-react'
import { SmallerCard } from './SmallerCard'
import { prisma } from '@/lib/prisma/prisma'
import Link from 'next/link'

export const TopPerformersSection = async () => {
  const users = await prisma.user.findMany({
    where: {
      services: { some: { published: true } },
    },
    include: {
      reviewsReceived: true,
      services: {
        where: { published: true },
        take: 1,
        orderBy: { createdAt: 'desc' },
      },
    },
    take: 4,
  })

  const topUsers = users
    .map(user => {
      const total = user.reviewsReceived.length
      const avg =
        total > 0
          ? (user.reviewsReceived.reduce((sum, r) => sum + r.rating, 0) / total).toFixed(1)
          : '0.0'
      return { ...user, avgRating: avg, reviewCount: total }
    })
    .sort((a, b) => Number(b.avgRating) - Number(a.avgRating))

  return (
    <section className='py-24 px-6 lg:px-12 bg-surface'>
      <div className='max-w-7xl mx-auto'>
        <div className='flex flex-col md:flex-row justify-between items-end mb-12 gap-6'>
          <div className='space-y-4'>
            <h2 className='text-4xl font-headline font-bold text-on-surface tracking-tight'>
              Лучшие исполнители
            </h2>
            <p className='text-lg text-on-surface-variant'>
              Проверенные эксперты, готовые улучшить ваши проекты.
            </p>
          </div>
          <Link
            href='/services'
            className='text-primary font-semibold hover:opacity-80 transition-opacity flex items-center gap-1'
          >
            Просмотреть все <MoveRight />
          </Link>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-[minmax(300px,_auto)]'>
          {topUsers.map(user => {
            const service = user.services[0]
            return (
              <SmallerCard
                key={user.id}
                userId={user.id}
                avatarUrl={`https://ui-avatars.com/api/?name=${user.firstName || 'User'}&background=random`}
                avatarAlt=''
                category={service?.categories || 'Разное'}
                name={user.firstName || 'Аноним'}
                description={service?.title || 'Специалист'}
                rating={Number(user.avgRating)}
                reviewCount={user.reviewCount}
                hourlyRate={0}
              />
            )
          })}
        </div>
      </div>
    </section>
  )
}
