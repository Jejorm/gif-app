import { useRef, useState } from "react"
import type { Gif } from "../interfaces/gif.interface"
import { getGifsByQuery } from "../actions/get-gifs-by-query.action"

export const useGifs = () => {

  const [previousTerms, setPreviousTerms] = useState<string[]>([])
  const [gifs, setGifs] = useState<Gif[]>([])

  const gifsCache = useRef<Record<string, Gif[]>>({})

  // const gifsCache: Record<string, Gif[]> = {}

  const handleTermCLick = async (term: string) => {
    if (gifsCache.current[term]) {
      setGifs(gifsCache.current[term])
      return
    }

    const gifs = await getGifsByQuery(term)
    setGifs(gifs)
  }

  const handleSearch = async (query: string = '') => {

    const formattedQuery = query.trim().toLowerCase()

    if (query.trim().length === 0) return

    if (previousTerms.includes(formattedQuery)) return

    setPreviousTerms([formattedQuery, ...previousTerms.slice(0, 7)])

    const gifsResponse = await getGifsByQuery(query)

    setGifs(gifsResponse)

    gifsCache.current[formattedQuery] = gifsResponse
  }

  return {
    gifs,
    previousTerms,
    handleSearch,
    handleTermCLick
  }
}