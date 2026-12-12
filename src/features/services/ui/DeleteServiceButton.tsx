'use client'
import { useState } from 'react'
import { deleteService } from '../model/actions/DeleteServiceAction'
import { useRouter } from 'next/navigation'
import { Trash2 } from 'lucide-react'

export const DeleteServiceButton = ({ serviceId }: { serviceId: string }) => {
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleDelete = async () => {
    if (!confirm('Вы уверены, что хотите удалить эту услугу?')) return

    setLoading(true)
    const res = await deleteService(serviceId)
    setLoading(false)

    if (res?.error) alert(res.error)
    else router.refresh()
  }

  return (
    <button
      onClick={handleDelete}
      disabled={loading}
      className='p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors'
    >
      <Trash2 className='w-5 h-5' />
    </button>
  )
}
