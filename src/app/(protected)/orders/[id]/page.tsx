import { prisma } from '@/lib/prisma/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { notFound, redirect } from 'next/navigation'
import { OrderStatusButtons, ReviewForm } from '@/features'
import { ChatForm } from '@/features/services/ui/ChatForm'
import { Star } from 'lucide-react'
export default async function OrderPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) redirect('/login')

  const order = await prisma.order.findUnique({
    where: { id },
    include: {
      service: { include: { author: true } },
      client: true,
      messages: {
        include: { sender: true },
        orderBy: { createdAt: 'asc' },
      },
      review: true,
    },
  })

  if (!order) notFound()

  const isClient = order.clientId === session.user.id
  const isProvider = order.service.authorId === session.user.id
  if (!isClient && !isProvider) return <div>Доступ запрещен</div>

  return (
    <div className='container mx-auto py-8 max-w-2xl px-4'>
      <div className='flex justify-between items-start mb-6'>
        <div>
          <h1 className='text-2xl font-bold mb-1'>Заказ: {order.service.title}</h1>
          <div className='flex items-center gap-2'>
            <p className='text-on-surface-variant text-sm'>Статус:</p>
            <span
              className={`text-sm font-bold px-2 py-0.5 rounded-md ${
                order.status === 'PENDING'
                  ? 'bg-amber-100 text-amber-700'
                  : order.status === 'ACCEPTED'
                    ? 'bg-blue-100 text-blue-700'
                    : order.status === 'IN_PROGRESS'
                      ? 'bg-purple-100 text-purple-700'
                      : 'bg-green-100 text-green-700'
              }`}
            >
              {order.status}
            </span>
          </div>
        </div>
      </div>

      <OrderStatusButtons
        orderId={order.id}
        currentStatus={order.status}
        isClient={isClient}
        isProvider={isProvider}
        isPaid={order.isPaid}
      />

      <div className='bg-surface-container-lowest p-4 rounded-2xl h-96 overflow-y-auto flex flex-col gap-2 mt-6 shadow-sm border border-outline-variant/30'>
        {order.messages.length === 0 ? (
          <p className='text-center text-on-surface-variant my-auto'>
            Сообщений пока нет. Напишите первым.
          </p>
        ) : (
          order.messages.map(msg => (
            <div
              key={msg.id}
              className={`p-3 rounded-xl max-w-[80%] ${msg.senderId === session.user.id ? 'bg-primary text-white self-end' : 'bg-surface-container-high self-start'}`}
            >
              <p className='text-xs opacity-70'>{msg.sender.firstName || msg.sender.email}</p>
              <p>{msg.text}</p>
            </div>
          ))
        )}
      </div>

      <ChatForm orderId={order.id} />

      {order.status === 'COMPLETED' && isClient && !order.review && (
        <ReviewForm orderId={order.id} />
      )}

      {order.review && (
        <div className='mt-6 p-6 bg-green-50 rounded-2xl border border-green-200'>
          <h3 className='font-bold text-green-800 mb-2'>Отзыв:</h3>
          <div className='flex gap-1 mb-2'>
            {[1, 2, 3, 4, 5].map(s => (
              <Star
                key={s}
                className={`w-4 h-4 ${order.review!.rating >= s ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
              />
            ))}
          </div>
          <p>{order.review.text}</p>
        </div>
      )}
    </div>
  )
}
