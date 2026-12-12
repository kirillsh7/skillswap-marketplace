'use client'

import { useState } from 'react'
import { OrderAction } from '../../orders/model/actions/OrderAction'
import { useRouter } from 'next/navigation' // <-- Добавили импорт

export const OrderButton = ({ serviceId, price }: { serviceId: string; price: number }) => {
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleOrder = async () => {
    setIsLoading(true)
    const result = await OrderAction(serviceId, price)
    setIsLoading(false)

    if (!result.success) {
      alert(result.error)
    } else {
      router.push(`/orders/${result.orderId}`)
    }
  }

  return (
    <button
      onClick={handleOrder}
      disabled={isLoading}
      className='w-full py-3 bg-primary text-on-primary rounded-xl font-bold text-lg hover:opacity-90 transition-opacity disabled:opacity-50'
    >
      {isLoading ? 'Оформляем...' : 'Заказать услугу'}
    </button>
  )
}
