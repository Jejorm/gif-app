import { useState } from "react"
import { GifList } from "./gifs/components/GifList"
import { PreviousSearches } from "./gifs/components/PreviousSearches"
import { mockGifs } from "./mock-data/gifs.mock"
import { CustomHeader } from "./shared/components/CustomHeader"
import { SearchBar } from "./shared/components/SearchBar"

export const GifsApp = () => {

  const [previousTerms, setPreviousTerms] = useState(['react'])

  const handleTermCLick = (term: string) => {
    console.log(term)
  }

  return (
    <>
      {/* Header */}
      <CustomHeader title="Gifs Search" description="Discover and share the perfect Gif" />

      {/* SearchBar */}
      <SearchBar placeholder='Search Gifs' />

      {/* PreviousSearches  */}
      <PreviousSearches searches={previousTerms} onLabelClicked={handleTermCLick} />

      {/* Gifs */}
      <GifList gifs={mockGifs} />
    </>
  )
}