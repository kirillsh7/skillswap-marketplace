'use client'

import { useState } from 'react'
import { sendMessage } from '../../chat/model/actions/MessageAction'

export const ChatForm = ({ orderId }: { orderId: string }) => {
  const [text, setText] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!text.trim()) return
    await sendMessage(orderId, text)
    setText('') // Очищаем поле после отправки
  }

  return (
    <form
      onSubmit={handleSubmit}
      className='flex gap-2 mt-4'
    >
      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder='Ваше сообщение...'
        className='flex-1 p-3 bg-surface-container-low rounded-xl'
      />
      <button className='px-6 bg-primary text-white rounded-xl'>Отправить</button>
    </form>
  )
}
