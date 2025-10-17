import { useState } from "react"
import { GifList } from './gifs/components/GifList'
import { PreviousSearches } from "./gifs/components/PreviousSearches"
import { CustomHeader } from "./shared/components/CustomHeader"
import { SearchBar } from "./shared/components/SearchBar"
import { getGifsByQuery } from "./gifs/actions/get-gifs-by-query.action"
import type { Gif } from "./gifs/interfaces/gif.interface"

export const GifsApp = () => {

  const [previousTerms, setPreviousTerms] = useState<string[]>([])
  const [gifs, setGifs] = useState<Gif[]>([])

  const handleTermCLick = (term: string) => {
    console.log(term)
  }

  const handleSearch = async (query: string = '') => {

    const formattedQuery = query.trim().toLowerCase()

    if (query.trim().length === 0) return

    if (previousTerms.includes(formattedQuery)) return

    setPreviousTerms([formattedQuery, ...previousTerms.slice(0, 7)])

    const gifsResponse = await getGifsByQuery(query)

    setGifs(gifsResponse)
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
      <GifList gifs={gifs} />
    </>
  )
}