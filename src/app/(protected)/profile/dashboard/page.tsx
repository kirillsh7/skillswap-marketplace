import { prisma } from '@/lib/prisma/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { TrendingUp, Package, CheckCircle2 } from 'lucide-react'
import Link from 'next/link'

export default async function DashboardPage() {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) redirect('/login')

  let earned = 0
  let activeOrders = 0
  let completedOrders = 0

  try {
    const earnings = await prisma.transaction.aggregate({
      where: { userId: session.user.id, type: 'ESCROW_RELEASE' },
      _sum: { amount: true },
    })
    earned = earnings._sum.amount || 0
    activeOrders = await prisma.order.count({
      where: { service: { authorId: session.user.id }, status: 'IN_PROGRESS' },
    })

    completedOrders = await prisma.order.count({
      where: { service: { authorId: session.user.id }, status: 'COMPLETED' },
    })
  } catch (error) {
    console.error('Ошибка статистики:', error)
  }

  return (
    <div className='container mx-auto py-8 max-w-5xl px-4'>
      <h1 className='text-3xl font-extrabold mb-8'>Финансовый дашборд</h1>

      <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
        <div className='bg-[#0b1b3d] text-white p-6 rounded-3xl shadow-lg relative overflow-hidden'>
          <div className='absolute top-0 right-0 w-32 h-32 bg-green-500/20 rounded-full blur-2xl'></div>
          <div className='flex items-center gap-2 mb-4 text-white/70'>
            <TrendingUp className='w-5 h-5' />
            <h2 className='text-sm font-semibold uppercase tracking-wider'>Всего заработано</h2>
          </div>
          <p className='text-4xl font-extrabold'>{earned.toLocaleString('ru-RU')} ₽</p>
        </div>

        <div className='bg-surface-container-lowest p-6 rounded-3xl shadow-sm border border-outline-variant/30'>
          <div className='flex items-center gap-2 mb-4 text-on-surface-variant'>
            <Package className='w-5 h-5 text-primary' />
            <h2 className='text-sm font-semibold uppercase tracking-wider'>В работе</h2>
          </div>
          <p className='text-4xl font-extrabold text-on-surface'>{activeOrders}</p>
        </div>

        <div className='bg-surface-container-lowest p-6 rounded-3xl shadow-sm border border-outline-variant/30'>
          <div className='flex items-center gap-2 mb-4 text-on-surface-variant'>
            <CheckCircle2 className='w-5 h-5 text-green-500' />
            <h2 className='text-sm font-semibold uppercase tracking-wider'>Выполнено</h2>
          </div>
          <p className='text-4xl font-extrabold text-on-surface'>{completedOrders}</p>
        </div>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mt-8'>
        <Link
          href='/profile/orders'
          className='bg-surface-container-low p-6 rounded-2xl hover:bg-surface-container transition-colors border border-outline-variant/50'
        >
          <h3 className='font-bold text-lg mb-1'>Управление заказами</h3>
          <p className='text-sm text-on-surface-variant'>Перейти к входящим заказам и чатам</p>
        </Link>
        <Link
          href='/profile/services'
          className='bg-surface-container-low p-6 rounded-2xl hover:bg-surface-container transition-colors border border-outline-variant/50'
        >
          <h3 className='font-bold text-lg mb-1'>Мои услуги</h3>
          <p className='text-sm text-on-surface-variant'>
            Редактировать или удалить ваши предложения
          </p>
        </Link>
      </div>
    </div>
  )
}
