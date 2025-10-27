import { GifList } from './gifs/components/GifList'
import { PreviousSearches } from "./gifs/components/PreviousSearches"
import { useGifs } from './gifs/hooks/useGifs'
import { CustomHeader } from "./shared/components/CustomHeader"
import { SearchBar } from "./shared/components/SearchBar"

export const GifsApp = () => {

  const { gifs, previousTerms, handleSearch, handleTermCLick } = useGifs()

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