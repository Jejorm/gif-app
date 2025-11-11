import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { describe, expect, test, vi } from "vitest"
import { SearchBar } from "./SearchBar"

describe('SearchBar', () => {

  test('should render SearchBar correctly', () => {

    const { container } = render(<SearchBar onInputSearch={() => { }} />)

    expect(container).toMatchSnapshot()
    expect(screen)
    expect(screen.getAllByRole('searchbox')).toBeDefined()
    expect(screen.getAllByRole('button')).toBeDefined()
  })

  test('should call onQuery with the correct value after 700ms', async () => {

    const onInputSearch = vi.fn()

    render(<SearchBar onInputSearch={onInputSearch} />)

    const input = screen.getByRole('searchbox')

    fireEvent.change(input, { target: { value: 'test' } })

    await waitFor(() => {
      expect(onInputSearch).toHaveBeenCalled()
      expect(onInputSearch).toHaveBeenCalledWith('test')
    })
  })

  test('should call only once with the last value (debounce)', async () => {

    const onInputSearch = vi.fn()

    render(<SearchBar onInputSearch={onInputSearch} />)

    const input = screen.getByRole('searchbox')

    fireEvent.change(input, { target: { value: 't' } })
    fireEvent.change(input, { target: { value: 'te' } })
    fireEvent.change(input, { target: { value: 'tes' } })
    fireEvent.change(input, { target: { value: 'test' } })

    await waitFor(() => {
      expect(onInputSearch).toHaveBeenCalledTimes(1)
      expect(onInputSearch).toHaveBeenCalledWith('test')
    })
  })

  test('should call onInputSearch when button clicked with input value', () => {

    const onInputSearch = vi.fn()

    render(<SearchBar onInputSearch={onInputSearch} />)

    const input = screen.getByRole('searchbox')

    fireEvent.change(input, { target: { value: 'test' } })

    const button = screen.getByRole('button')

    fireEvent.click(button)

    expect(onInputSearch).toHaveBeenCalledTimes(1)
    expect(onInputSearch).toHaveBeenCalledWith('test')
  })

  test('should the input has the correct placeholder value', () => {

    render(<SearchBar onInputSearch={() => { }} placeholder="Search gif" />)

    expect(screen.getByPlaceholderText('Search gif')).toBeDefined()
  })
})