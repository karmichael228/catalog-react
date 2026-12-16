import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'
import type { LoadStatus, Product } from '../types'

interface FavoritesPageProps {
  products: Product[]
  status: LoadStatus
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function FavoritesPage({ products, status, favoriteIds, onToggleFavorite }: FavoritesPageProps) {
  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold">Избранное</h1>
      {status !== 'success' ? (
        <RequestState status={status} />
      ) : products.length === 0 ? (
        <p className="py-8 text-center text-gray-600">В избранном пока ничего нет</p>
      ) : (
        <ProductList products={products} favoriteIds={favoriteIds} onToggleFavorite={onToggleFavorite} />
      )}
    </section>
  )
}
