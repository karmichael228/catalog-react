interface RequestStateProps {
  status: 'loading' | 'error'
}

export default function RequestState({ status }: RequestStateProps) {
  if (status === 'loading') {
    return <p className="py-8 text-center text-gray-600">Загрузка товаров…</p>
  }
  return <p className="py-8 text-center text-red-700">Не удалось загрузить товары</p>
}
