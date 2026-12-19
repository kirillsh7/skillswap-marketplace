'use client'
import { useState } from 'react'
import { updateProfile } from '../model/actions'
import { useRouter } from 'next/navigation'

export const SettingsForm = ({
  initialFirstName,
  initialLastName,
}: {
  initialFirstName: string
  initialLastName: string
}) => {
  const [firstName, setFirstName] = useState(initialFirstName)
  const [lastName, setLastName] = useState(initialLastName)
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    const res = await updateProfile(firstName, lastName)
    setLoading(false)

    if (res?.error) alert(res.error)
    else {
      alert('Профиль обновлен')
      router.push('/profile')
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className='bg-surface-container-lowest p-6 rounded-3xl shadow-sm border border-outline-variant/30 space-y-4 max-w-lg'
    >
      <h2 className='text-xl font-bold mb-4'>Личные данные</h2>
      <div>
        <label className='block text-sm font-medium mb-1'>Имя</label>
        <input
          value={firstName}
          onChange={e => setFirstName(e.target.value)}
          className='w-full px-4 py-2.5 rounded-xl bg-surface-container-low focus:outline-none focus:ring-2 focus:ring-primary/30'
          placeholder='Введите имя'
        />
      </div>
      <div>
        <label className='block text-sm font-medium mb-1'>Фамилия</label>
        <input
          value={lastName}
          onChange={e => setLastName(e.target.value)}
          className='w-full px-4 py-2.5 rounded-xl bg-surface-container-low focus:outline-none focus:ring-2 focus:ring-primary/30'
          placeholder='Введите фамилию'
        />
      </div>
      <button
        disabled={loading}
        className='w-full py-3 bg-primary text-white rounded-xl font-bold hover:opacity-90 disabled:opacity-50'
      >
        {loading ? 'Сохранение...' : 'Сохранить'}
      </button>
    </form>
  )
}
