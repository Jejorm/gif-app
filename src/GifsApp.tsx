import { useState } from "react"
import { GifList } from "./gifs/components/GifList"
import { PreviousSearches } from "./gifs/components/PreviousSearches"
import { mockGifs } from "./mock-data/gifs.mock"
import { CustomHeader } from "./shared/components/CustomHeader"
import { SearchBar } from "./shared/components/SearchBar"

export const GifsApp = () => {

  const [previousTerms, setPreviousTerms] = useState([''])

  const handleTermCLick = (term: string) => {
    console.log(term)
  }

  const handleSearch = (query: string = '') => {

    const formattedQuery = query.trim().toLowerCase()

    if (query.trim().length === 0) return

    if (previousTerms.includes(formattedQuery)) return

    setPreviousTerms([formattedQuery, ...previousTerms.slice(0, 7)])
  }

  return (
    <>
      {/* Header */}
      <CustomHeader title="Gifs Search" description="Discover and share the perfect Gif" />

      {/* SearchBar */}
      <SearchBar placeholder='Search Gifs' onInputSearch={handleSearch} />

      {/* PreviousSearches  */}
      <PreviousSearches searches={previousTerms} onLabelClicked={handleTermCLick} />

      {/* Gifs */}
      <GifList gifs={mockGifs} />
    </>
  )
}