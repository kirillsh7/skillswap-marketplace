'use client'

import { useState } from 'react'
import { OrderAction } from '../model/actions/OrderAction'

export const OrderButton = ({ serviceId, price }: { serviceId: string; price: number }) => {
  const [isLoading, setIsLoading] = useState(false)

  const handleOrder = async () => {
    setIsLoading(true)

    // Вызываем наш Server Action
    const result = await OrderAction(serviceId, price)

    setIsLoading(false)

    if (!result.success) {
      alert(result.error)
    } else {
      alert('Ура! Заказ успешно создан.')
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
