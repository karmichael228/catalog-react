import { Link, useParams } from 'react-router-dom'
import RequestState from '../components/RequestState'
import type { LoadStatus, Product } from '../types'

interface ProductPageProps {
  products: Product[]
  status: LoadStatus
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function ProductPage({ products, status, favoriteIds, onToggleFavorite }: ProductPageProps) {
  const { id } = useParams()

  if (status !== 'success') {
    return <RequestState status={status} />
  }

  const product = products.find((p) => String(p.id) === id)

  if (!product) {
    return (
      <section>
        <h1 className="mb-4 text-2xl font-bold">Товар не найден</h1>
        <Link to="/" className="text-blue-700 hover:underline">
          Вернуться в каталог
        </Link>
      </section>
    )
  }

  const isFavorite = favoriteIds.includes(product.id)

  return (
    <section className="flex flex-col gap-3">
      <h1 className="break-words text-2xl font-bold">{product.title}</h1>
      <p className="break-words text-gray-600">Категория: {product.category}</p>
      <p className="text-lg font-medium">Цена: {product.price}</p>
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={() => onToggleFavorite(product.id)}
          aria-pressed={isFavorite}
          className={
            isFavorite
              ? 'rounded border border-red-300 bg-red-50 px-3 py-1 text-red-800'
              : 'rounded border border-blue-300 bg-blue-50 px-3 py-1 text-blue-800'
          }
        >
          {isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
        </button>
        <Link to="/" className="text-blue-700 hover:underline">
          Вернуться в каталог
        </Link>
      </div>
    </section>
  )
}
