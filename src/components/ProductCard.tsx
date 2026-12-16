import { Link } from 'react-router-dom'
import type { Product } from '../types'

interface ProductCardProps {
  product: Product
  isFavorite: boolean
  onToggleFavorite: (id: number) => void
}

export default function ProductCard({ product, isFavorite, onToggleFavorite }: ProductCardProps) {
  return (
    <article className="flex min-w-0 flex-col gap-2 rounded-lg border border-gray-200 bg-white p-4">
      <h2 className="break-words text-lg font-semibold">{product.title}</h2>
      <p className="break-words text-sm text-gray-600">Категория: {product.category}</p>
      <p className="font-medium">Цена: {product.price}</p>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <Link to={'/products/' + product.id} className="text-blue-700 hover:underline">
          Подробнее
        </Link>
        <button
          type="button"
          onClick={() => onToggleFavorite(product.id)}
          aria-pressed={isFavorite}
          className={
            isFavorite
              ? 'rounded border border-red-300 bg-red-50 px-3 py-1 text-sm text-red-800'
              : 'rounded border border-blue-300 bg-blue-50 px-3 py-1 text-sm text-blue-800'
          }
        >
          {isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
        </button>
      </div>
    </article>
  )
}
