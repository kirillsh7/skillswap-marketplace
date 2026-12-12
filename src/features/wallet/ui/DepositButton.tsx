'use client'
import { useState } from 'react'
import { depositFunds } from '../model/actions/DepositAction'
import { useRouter } from 'next/navigation'
import { Plus } from 'lucide-react'

export const DepositButton = () => {
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleDeposit = async () => {
    const amountStr = prompt('Введите сумму для пополнения (фейковая оплата):', '1000')
    if (!amountStr) return

    const amount = Number(amountStr)
    if (isNaN(amount) || amount <= 0) return alert('Некорректная сумма')

    setLoading(true)
    const res = await depositFunds(amount)
    setLoading(false)

    if (res?.error) alert(res.error)
    else router.refresh()
  }

  return (
    <button
      onClick={handleDeposit}
      disabled={loading}
      className='flex items-center gap-2 px-6 py-2.5 rounded-xl bg-primary text-white font-medium hover:opacity-90 transition-opacity disabled:opacity-50'
    >
      <Plus className='w-4 h-4' />
      {loading ? 'Загрузка...' : 'Пополнить'}
    </button>
  )
}
