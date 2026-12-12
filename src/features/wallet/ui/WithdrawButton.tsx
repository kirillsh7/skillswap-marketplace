'use client'
import { useState } from 'react'
import { withdrawFunds } from '../model/actions/WithdrawAction'
import { useRouter } from 'next/navigation'
import { ArrowUpFromLine } from 'lucide-react'

export const WithdrawButton = () => {
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleWithdraw = async () => {
    const amountStr = prompt('Введите сумму для вывода:', '1000')
    if (!amountStr) return

    const amount = Number(amountStr)
    if (isNaN(amount) || amount <= 0) return alert('Некорректная сумма')

    setLoading(true)
    const res = await withdrawFunds(amount)
    setLoading(false)

    if (res?.error) alert(res.error)
    else {
      alert('Средства успешно выведены (имитация)')
      router.refresh()
    }
  }

  return (
    <button
      onClick={handleWithdraw}
      disabled={loading}
      className='flex items-center gap-2 px-6 py-2.5 rounded-xl border border-white/20 text-white font-medium hover:bg-white/10 transition-colors disabled:opacity-50'
    >
      <ArrowUpFromLine className='w-4 h-4' />
      {loading ? 'Вывод...' : 'Вывести'}
    </button>
  )
}
