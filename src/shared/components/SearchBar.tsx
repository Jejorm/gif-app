import { useEffect, useState } from "react"

interface Props {
  placeholder?: string
  onInputSearch: (query: string) => void
}

export const SearchBar = ({ placeholder = 'Search', onInputSearch }: Props) => {

  const [query, setQuery] = useState('')

  useEffect(() => {

    const timeoutId = setTimeout(() => {
      onInputSearch(query)
    }, 700)

    return () => {
      clearTimeout(timeoutId)
    }

  }, [query, onInputSearch])

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      onInputSearch(query)
      setQuery('')
    }
  }

  return (
    <div className='search-container'>
      <input
        type='search'
        placeholder={placeholder}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button>Search</button>
    </div>
  )
}