import { useState } from 'react'
import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'
import SearchForm from '../components/SearchForm'
import type { LoadStatus, Product } from '../types'

interface CatalogPageProps {
  products: Product[]
  status: LoadStatus
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function CatalogPage({ products, status, favoriteIds, onToggleFavorite }: CatalogPageProps) {
  const [query, setQuery] = useState('')

  const needle = query.toLowerCase()
  const visible = products.filter((p) => p.title.toLowerCase().includes(needle))

  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold">Каталог товаров</h1>
      <SearchForm onSearch={setQuery} />
      {status !== 'success' ? (
        <RequestState status={status} />
      ) : visible.length === 0 ? (
        <p className="py-8 text-center text-gray-600">Ничего не найдено</p>
      ) : (
        <ProductList products={visible} favoriteIds={favoriteIds} onToggleFavorite={onToggleFavorite} />
      )}
    </section>
  )
}
