import { prisma } from '@/lib/prisma/prisma'
import { notFound } from 'next/navigation'
import { OrderButton } from '@/features'
import { ShieldCheck, Star, MessageSquare, Image as ImageIcon, CheckCircle2 } from 'lucide-react'
import Link from 'next/link'

export default async function ServicesDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const services = await prisma.services.findUnique({
    where: { id },
    include: {
      author: {
        select: { id: true, firstName: true, lastName: true, email: true, reviewsReceived: true },
      },
    },
  })

  if (!services) notFound()

  const reviews = services.author.reviewsReceived
  const totalReviews = reviews.length
  const avgRating =
    totalReviews > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews).toFixed(1)
      : '0.0'

  const tags = (services.tags as string[]) ?? []
  const packages = (services.packages as any[]) ?? []
  const faq = (services.faq as any[]) ?? []
  const images = (services.images as string[]) ?? []
  const mainFeatures = packages.length > 0 && packages[0].features ? packages[0].features : []

  return (
    <div className='container mx-auto py-10 px-4 max-w-6xl'>
      <div className='flex items-center gap-2 text-sm text-on-surface-variant mb-6'>
        <span>Услуги</span>
        <span>/</span>
        <span className='text-primary font-medium capitalize'>{services.categories}</span>
      </div>

      <div className='flex flex-col lg:flex-row gap-8 items-start'>
        <div className='flex-1 w-full space-y-6 min-w-0'>
          <div>
            <h1 className='text-3xl lg:text-4xl font-extrabold mb-2 text-on-surface leading-tight break-words'>
              {services.title}
            </h1>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-3 h-[250px] md:h-[350px] rounded-3xl overflow-hidden shadow-sm border border-outline-variant/30'>
            <div className='md:col-span-2 relative bg-surface-container-low'>
              {images[0] ? (
                <img
                  src={images[0]}
                  alt='Главное фото'
                  className='absolute inset-0 w-full h-full object-cover'
                />
              ) : (
                <div className='absolute inset-0 flex flex-col items-center justify-center text-on-surface-variant/40'>
                  <ImageIcon className='w-12 h-12 mb-2' />
                  <span className='font-medium text-sm'>Нет фото</span>
                </div>
              )}
            </div>

            <div className='hidden md:flex flex-col gap-3 h-full'>
              <div className='flex-1 relative bg-surface-container-low'>
                {images[1] ? (
                  <img
                    src={images[1]}
                    alt='Фото 2'
                    className='absolute inset-0 w-full h-full object-cover'
                  />
                ) : (
                  <div className='absolute inset-0 flex items-center justify-center text-on-surface-variant/30'>
                    <ImageIcon className='w-6 h-6' />
                  </div>
                )}
              </div>
              <div className='flex-1 relative bg-surface-container-low'>
                {images[2] ? (
                  <img
                    src={images[2]}
                    alt='Фото 3'
                    className='absolute inset-0 w-full h-full object-cover'
                  />
                ) : (
                  <div className='absolute inset-0 flex items-center justify-center text-on-surface-variant/30'>
                    <ImageIcon className='w-6 h-6' />
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className='bg-surface-container-lowest p-6 md:p-8 rounded-3xl shadow-sm border border-outline-variant/30'>
            <h3 className='text-xl font-bold mb-4'>Описание услуги</h3>
            <p className='text-base text-on-surface-variant leading-relaxed whitespace-pre-line break-words mb-8'>
              {services.description}
            </p>

            {mainFeatures.length > 0 && (
              <div className='mb-8 bg-surface-container-low p-6 rounded-2xl'>
                <h4 className='font-bold text-lg mb-4'>Что входит в базовую услугу</h4>
                <ul className='grid grid-cols-1 sm:grid-cols-2 gap-3'>
                  {mainFeatures.map((feature: string, i: number) => (
                    <li
                      key={i}
                      className='flex items-start gap-2 text-sm text-on-surface-variant'
                    >
                      <CheckCircle2 className='w-5 h-5 text-green-500 shrink-0' />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className='pt-6 border-t border-outline-variant flex flex-wrap gap-6'>
              <div>
                <p className='text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-2'>
                  Категория
                </p>
                <p className='font-medium text-primary bg-primary/10 px-3 py-1.5 rounded-lg inline-block capitalize'>
                  {services.categories} / {services.subcategories}
                </p>
              </div>
            </div>
          </div>

          {faq.length > 0 && (
            <div className='bg-surface-container-lowest p-6 md:p-8 rounded-3xl shadow-sm border border-outline-variant/30'>
              <h3 className='text-2xl font-bold mb-6 text-on-surface'>Часто задаваемые вопросы</h3>
              <div className='space-y-4'>
                {faq.map((item, idx) => (
                  <div
                    key={idx}
                    className='bg-surface-container-low p-5 rounded-xl border border-outline-variant/50'
                  >
                    <p className='font-bold text-on-surface mb-2 break-words'>{item.question}</p>
                    <p className='text-on-surface-variant text-sm leading-relaxed break-words'>
                      {item.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
          {totalReviews > 0 && (
            <div className='bg-surface-container-lowest p-6 md:p-8 rounded-3xl shadow-sm border border-outline-variant/30'>
              <h3 className='text-2xl font-bold mb-6'>Отзывы об исполнителе</h3>
              <div className='space-y-4'>
                {reviews.map(review => (
                  <div
                    key={review.id}
                    className='bg-surface-container-low p-4 rounded-xl'
                  >
                    <div className='flex gap-1 mb-2'>
                      {[1, 2, 3, 4, 5].map(s => (
                        <Star
                          key={s}
                          className={`w-4 h-4 ${review.rating >= s ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                        />
                      ))}
                    </div>
                    <p className='text-on-surface-variant'>{review.text || 'Без текста'}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className='w-full lg:w-[380px] shrink-0 sticky top-24 space-y-6'>
          <div className='bg-[#0b1b3d] text-white p-6 rounded-3xl shadow-2xl relative overflow-hidden'>
            <div className='absolute top-0 right-0 w-32 h-32 bg-blue-500/20 rounded-full blur-3xl'></div>

            <h3 className='text-lg font-bold mb-6 text-white/90'>Оформление заказа</h3>

            {packages.length > 0 ? (
              <div className='space-y-4 relative z-10'>
                {packages.map((pkg, idx) => (
                  <div
                    key={idx}
                    className='bg-white/10 p-5 rounded-2xl border border-white/10'
                  >
                    <div className='flex justify-between items-center mb-2'>
                      <h4 className='font-bold text-white text-lg'>{pkg.name}</h4>
                    </div>
                    <p className='text-sm text-white/70 mb-4 break-words'>{pkg.description}</p>

                    <div className='space-y-2 mb-4 text-sm text-white/80'>
                      <div className='flex justify-between'>
                        <span>Стоимость</span>
                        <span>{pkg.price} ₽</span>
                      </div>
                      <div className='flex justify-between'>
                        <span>Комиссия сервиса (5%)</span>
                        <span>{Math.round(Number(pkg.price) * 0.05)} ₽</span>
                      </div>
                      <div className='flex justify-between font-bold text-white text-base pt-2 border-t border-white/20'>
                        <span>Итого к оплате</span>
                        <span>{Math.round(Number(pkg.price) * 1.05)} ₽</span>
                      </div>
                    </div>

                    <div className='[&_button]:!bg-primary [&_button]:!text-white [&_button:hover]:!opacity-90 [&_button]:shadow-lg [&_button]:shadow-primary/30'>
                      <OrderButton
                        serviceId={services.id}
                        price={Number(pkg.price) || 0}
                      />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className='text-center py-4 relative z-10'>
                <h3 className='text-sm font-semibold text-white/60 uppercase tracking-widest mb-2'>
                  Стоимость
                </h3>
                <p className='text-3xl font-extrabold text-white mb-8'>По договоренности</p>

                <div className='[&_button]:!bg-primary [&_button]:!text-white [&_button:hover]:!opacity-90 mb-6'>
                  <OrderButton
                    serviceId={services.id}
                    price={0}
                  />
                </div>
              </div>
            )}

            <div className='mt-6 flex items-center justify-center gap-2 text-xs text-green-400 font-medium bg-black/20 py-3 rounded-xl border border-white/5'>
              <ShieldCheck className='w-5 h-5' />
              <span>Деньги защищены до сдачи работы</span>
            </div>
          </div>

          <div className='bg-surface-container-lowest p-6 rounded-3xl shadow-sm border border-outline-variant/50'>
            <div className='flex items-center gap-4 mb-5'>
              <div className='w-14 h-14 rounded-full bg-secondary/10 border-2 border-secondary/20 flex items-center justify-center text-secondary font-bold text-xl shrink-0'>
                {services.author.firstName?.[0] || services.author.email[0].toUpperCase()}
              </div>
              <div className='overflow-hidden min-w-0'>
                <div className='flex items-center gap-1.5'>
                  <Link
                    href={`/users/${services.author.id}`}
                    className='flex items-center gap-1.5 hover:opacity-80 transition-opacity'
                  >
                    <p className='font-bold text-on-surface text-base truncate'>
                      {services.author.firstName || services.author.email}
                    </p>
                    <ShieldCheck className='w-4 h-4 text-green-500 shrink-0' />
                  </Link>
                </div>
                <p className='text-xs text-on-surface-variant mb-1'>В сети</p>
                <div className='flex items-center gap-1 text-sm'>
                  <Star className='w-4 h-4 fill-yellow-400 text-yellow-400' />
                  <span className='font-bold'>{avgRating}</span>
                  <span className='text-on-surface-variant text-xs'>
                    ({totalReviews}{' '}
                    {totalReviews === 1
                      ? 'отзыв'
                      : totalReviews > 1 && totalReviews < 5
                        ? 'отзыва'
                        : 'отзывов'}
                    )
                  </span>
                </div>
              </div>
            </div>

            <button className='w-full py-2.5 rounded-xl border border-outline-variant text-on-surface font-medium flex items-center justify-center gap-2 hover:bg-surface-container-low transition-colors'>
              <MessageSquare className='w-4 h-4' /> Написать сообщение
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
