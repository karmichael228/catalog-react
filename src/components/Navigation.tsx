import { NavLink } from 'react-router-dom'

interface NavigationProps {
  favoritesCount: number
}

export default function Navigation({ favoritesCount }: NavigationProps) {
  return (
    <header className="border-b border-gray-200 bg-white">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 gap-y-2 p-4 sm:px-6">
        <NavLink to="/" end className="font-medium text-blue-700 hover:underline">
          Каталог
        </NavLink>
        <NavLink to="/favorites" className="font-medium text-blue-700 hover:underline">
          Избранное ({favoritesCount})
        </NavLink>
      </nav>
    </header>
  )
}
