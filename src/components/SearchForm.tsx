import { useState } from 'react'
import type { FormEvent } from 'react'

interface SearchFormProps {
  onSearch: (query: string) => void
}

export default function SearchForm({ onSearch }: SearchFormProps) {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const query = value.trim()
    if (query === '') {
      setError('Введите название товара')
      return
    }
    if (query.length < 2) {
      setError('Введите минимум 2 символа')
      return
    }
    setError('')
    onSearch(query)
  }

  return (
    <form onSubmit={handleSubmit} className="mb-6" noValidate>
      <label htmlFor="search" className="mb-1 block text-sm font-medium">
        Поиск по названию
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id="search"
          type="text"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          className="min-w-0 flex-1 rounded border border-gray-300 bg-white px-3 py-2"
          placeholder="Например, лампа"
        />
        <button
          type="submit"
          className="rounded bg-blue-700 px-4 py-2 text-white hover:bg-blue-800"
        >
          Найти
        </button>
      </div>
      {error !== '' && <p className="mt-2 text-sm text-red-700">{error}</p>}
    </form>
  )
}
