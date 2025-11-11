import { renderHook } from '@testing-library/react'
import { describe, expect, test, vi } from 'vitest'
import { useGifs } from './useGifs'
import { act } from 'react'
import * as gifActions from '../actions/get-gifs-by-query.action'


describe('useGifs', () => {

  test('should return default values and methods', () => {

    const { result } = renderHook(() => useGifs())


    expect(result.current.gifs.length).toBe(0)
    expect(result.current.previousTerms.length).toBe(0)
    expect(result.current.handleSearch).toBeDefined()
    expect(result.current.handleTermCLick).toBeDefined()
  })

  test('should return a list of gifs', async () => {

    const { result } = renderHook(() => useGifs())

    await act(async () => {
      await result.current.handleSearch('gato')
    })

    expect(result.current.gifs.length).toBe(10)
  })

  test('should return a list of gifs when handleTermClick is called', async () => {

    const { result } = renderHook(() => useGifs())

    await act(async () => {
      await result.current.handleTermCLick('gato')
    })

    expect(result.current.gifs.length).toBe(10)
  })

  test('should return no more than 8 previous terms', async () => {

    const { result } = renderHook(() => useGifs())

    vi.spyOn(gifActions, 'getGifsByQuery').mockResolvedValue([])

    await act(async () => {
      await result.current.handleSearch('gato1')
    })

    await act(async () => {
      await result.current.handleSearch('gato2')
    })

    await act(async () => {
      await result.current.handleSearch('gato3')
    })

    await act(async () => {
      await result.current.handleSearch('gato4')
    })

    await act(async () => {
      await result.current.handleSearch('gato5')
    })

    await act(async () => {
      await result.current.handleSearch('gato6')
    })

    await act(async () => {
      await result.current.handleSearch('gato7')
    })

    await act(async () => {
      await result.current.handleSearch('gato8')
    })

    await act(async () => {
      await result.current.handleSearch('gato9')
    })

    expect(result.current.previousTerms.length).toBe(8)
    expect(result.current.previousTerms).toStrictEqual([
      'gato9', 'gato8',
      'gato7', 'gato6',
      'gato5', 'gato4',
      'gato3', 'gato2'
    ])
    console.log(result.current.previousTerms)
  })
})
