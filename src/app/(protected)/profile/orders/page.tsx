import { prisma } from '@/lib/prisma/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { MessageSquare, Package } from 'lucide-react'

export default async function MyOrdersPage() {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) redirect('/login')

  const purchases = await prisma.order.findMany({
    where: { clientId: session.user.id },
    include: {
      service: { select: { title: true, id: true } },
      client: true,
    },
    orderBy: { createdAt: 'desc' },
  })

  const sales = await prisma.order.findMany({
    where: { service: { authorId: session.user.id } },
    include: {
      service: { select: { title: true, id: true } },
      client: { select: { firstName: true, email: true } },
    },
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div className='container mx-auto py-8 max-w-5xl px-4'>
      <h1 className='text-3xl font-extrabold mb-8'>Мои заказы</h1>

      <div className='grid md:grid-cols-2 gap-8'>
        <div>
          <h2 className='text-xl font-bold mb-4 text-primary flex items-center gap-2'>
            <Package className='w-5 h-5' /> Я заказал (Купил)
          </h2>
          {purchases.length === 0 ? (
            <p className='text-on-surface-variant bg-surface-container-lowest p-6 rounded-2xl'>
              Вы еще ничего не заказали.
            </p>
          ) : (
            <div className='space-y-4'>
              {purchases.map(order => (
                <div
                  key={order.id}
                  className='bg-surface-container-lowest p-5 rounded-2xl shadow-sm border border-outline-variant/30'
                >
                  <p className='font-bold text-lg mb-1'>{order.service.title}</p>
                  <p className='text-sm text-on-surface-variant mb-4'>
                    Статус: <span className='font-semibold text-primary'>{order.status}</span>
                  </p>
                  <Link
                    href={`/orders/${order.id}`}
                    className='w-full py-2.5 bg-primary/10 text-primary rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-primary/20 transition-colors'
                  >
                    <MessageSquare className='w-4 h-4' /> Открыть чат
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <h2 className='text-xl font-bold mb-4 text-secondary flex items-center gap-2'>
            <Package className='w-5 h-5' /> У меня заказали (Продал)
          </h2>
          {sales.length === 0 ? (
            <p className='text-on-surface-variant bg-surface-container-lowest p-6 rounded-2xl'>
              У вас пока нет входящих заказов.
            </p>
          ) : (
            <div className='space-y-4'>
              {sales.map(order => (
                <div
                  key={order.id}
                  className='bg-surface-container-lowest p-5 rounded-2xl shadow-sm border border-outline-variant/30'
                >
                  <p className='font-bold text-lg mb-1'>{order.service.title}</p>
                  <p className='text-sm text-on-surface-variant mb-1'>
                    Заказчик: {order.client.firstName || order.client.email}
                  </p>
                  <p className='text-sm text-on-surface-variant mb-4'>
                    Статус: <span className='font-semibold text-secondary'>{order.status}</span>
                  </p>
                  <Link
                    href={`/orders/${order.id}`}
                    className='w-full py-2.5 bg-secondary/10 text-secondary rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-secondary/20 transition-colors'
                  >
                    <MessageSquare className='w-4 h-4' /> Открыть чат
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
