'use client'
import { useState } from 'react'
import { updateOrderStatus } from '../../orders/model/actions/UpdateOrderStatusAction'
import { useRouter } from 'next/navigation'

export const OrderStatusButtons = ({ orderId, currentStatus, isClient, isProvider }: any) => {
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleUpdate = async (status: string) => {
    setLoading(true)
    await updateOrderStatus(orderId, status)
    setLoading(false)
    router.refresh()
  }

  if (currentStatus === 'COMPLETED')
    return <div className='text-green-600 font-bold'>Заказ завершен</div>

  return (
    <div className='flex gap-3 mt-4'>
      {currentStatus === 'PENDING' && isProvider && (
        <button
          onClick={() => handleUpdate('ACCEPTED')}
          disabled={loading}
          className='bg-primary text-white p-3 rounded-xl'
        >
          Принять заказ
        </button>
      )}
      {currentStatus === 'ACCEPTED' && (
        <button
          onClick={() => handleUpdate('COMPLETED')}
          disabled={loading}
          className='bg-green-600 text-white p-3 rounded-xl'
        >
          Завершить
        </button>
      )}
      {currentStatus === 'PENDING' && isClient && (
        <button
          onClick={() => handleUpdate('CANCELLED')}
          disabled={loading}
          className='border border-red-500 text-red-500 p-3 rounded-xl'
        >
          Отменить
        </button>
      )}
    </div>
  )
}
