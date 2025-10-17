import { GifList } from "./gifs/components/GifList"
import { PreviousSearches } from "./gifs/components/PreviousSearches"
import { mockGifs } from "./mock-data/gifs.mock"
import { CustomHeader } from "./shared/components/CustomHeader"
import { SearchBar } from "./shared/components/SearchBar"

export const GifsApp = () => {
  return (
    <>
      {/* Header */}
      <CustomHeader title="Gifs Search" description="Discover and share the perfect Gif" />

      {/* SearchBar */}
      <SearchBar placeholder='Search Gifs' />

      {/* PreviousSearches  */}
      <PreviousSearches searches={['React', 'Javascript']} />

      {/* Gifs */}
      <GifList gifs={mockGifs} />
    </>
  )
}