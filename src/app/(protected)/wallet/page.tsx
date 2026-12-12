import { prisma } from '@/lib/prisma/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { Wallet, ArrowUpFromLine, ArrowDownToLine, Plus } from 'lucide-react'
import { DepositButton } from '@/features/wallet'

export default async function WalletPage() {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) redirect('/login')

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      balance: true,
      transactions: { orderBy: { createdAt: 'desc' } },
    },
  })

  if (!user) redirect('/login')

  return (
    <div className='container mx-auto py-8 space-y-6 max-w-4xl px-4'>
      <h1 className='text-3xl font-extrabold mb-8'>Кошелёк</h1>

      {/* Темная карточка баланса (в стиле твоего сайта) */}
      <div className='bg-[#0b1b3d] text-white rounded-3xl p-8 relative overflow-hidden shadow-xl'>
        <div className='absolute top-0 right-0 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl'></div>

        <div className='relative z-10'>
          <div className='flex items-center gap-2 mb-6 text-white/70'>
            <Wallet className='w-5 h-5' />
            <h2 className='text-sm font-semibold uppercase tracking-wider'>Доступный баланс</h2>
          </div>

          <p className='text-5xl font-extrabold mb-2'>{user.balance.toLocaleString('ru-RU')} ₽</p>
          <p className='text-sm text-white/60 mb-8'>Средства для безопасных сделок (Эскроу)</p>

          {/* Ряд с кнопками */}
          <div className='flex flex-wrap items-center gap-3'>
            {/* Обертка для DepositButton, чтобы он выглядел как обычная кнопка на этом фоне */}
            <div className='[&>div]:bg-primary [&>div]:border-none [&>div]:text-white [&>div>div>p]:hidden [&>div>div>div]:bg-white/20 [&>div>div>div]:text-white [&_svg]:text-white'>
              <DepositButton currentBalance={user.balance} />
            </div>

            <button className='flex items-center gap-2 px-6 py-2.5 rounded-xl border border-white/20 text-white font-medium hover:bg-white/10 transition-colors'>
              <ArrowUpFromLine className='w-4 h-4' />
              Вывести
            </button>
          </div>
        </div>
      </div>

      {/* История операций */}
      <div className='bg-surface-container-lowest rounded-3xl shadow-sm border border-outline-variant/30 p-6'>
        <h2 className='text-xl font-bold mb-6'>История операций</h2>

        {user.transactions.length === 0 ? (
          <div className='flex flex-col items-center justify-center py-12 text-on-surface-variant'>
            <div className='w-16 h-16 bg-surface-container rounded-full flex items-center justify-center mb-4'>
              <Wallet className='w-8 h-8 opacity-50' />
            </div>
            <p>Пока нет транзакций.</p>
            <p className='text-sm mt-1'>
              Пополните баланс или оплатите заказ, чтобы увидеть историю.
            </p>
          </div>
        ) : (
          <div className='space-y-3'>
            {user.transactions.map(tx => (
              <div
                key={tx.id}
                className='flex items-center justify-between p-4 rounded-2xl bg-surface-container-low border border-outline-variant/30 hover:bg-surface-container transition-colors'
              >
                <div className='flex items-center gap-4'>
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${tx.amount > 0 ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-500'}`}
                  >
                    {tx.amount > 0 ? (
                      <ArrowDownToLine className='w-5 h-5' />
                    ) : (
                      <ArrowUpFromLine className='w-5 h-5' />
                    )}
                  </div>
                  <div>
                    <p className='font-bold text-on-surface'>{tx.description || tx.type}</p>
                    <p className='text-xs text-on-surface-variant'>
                      {new Date(tx.createdAt).toLocaleString('ru-RU')}
                    </p>
                  </div>
                </div>
                <p
                  className={`font-extrabold text-lg ${tx.amount > 0 ? 'text-green-600' : 'text-on-surface'}`}
                >
                  {tx.amount > 0 ? '+' : ''}
                  {tx.amount.toLocaleString('ru-RU')} ₽
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
