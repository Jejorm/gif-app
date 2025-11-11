import { describe, expect, test } from "vitest"
import { useCounter } from "./useCounter"
import { act, renderHook } from "@testing-library/react"

describe('useCounter', () => {

  test('should initialize with default value of 5', () => {

    const { result } = renderHook(() => useCounter())

    expect(result.current.counter).toBe(5)
  })

  test('should initialize with value of 20', () => {

    const initialValue = 20

    const { result } = renderHook(() => useCounter(initialValue))

    expect(result.current.counter).toBe(initialValue)
  })

  test('should increment counter when handleAdd is called', () => {

    const { result } = renderHook(() => useCounter())

    act(() => {
      result.current.handleAdd()
    })

    expect(result.current.counter).toBe(6)
  })

  test('should decrement counter when handleSubstract is called', () => {

    const { result } = renderHook(() => useCounter())

    act(() => {
      result.current.handleSubtract()
    })

    expect(result.current.counter).toBe(4)
  })

  test('should reset counter to initial value when handleReset is called', () => {

    const { result } = renderHook(() => useCounter())

    act(() => {
      result.current.handleSubtract()
    })

    act(() => {
      result.current.handleSubtract()
    })

    expect(result.current.counter).toBe(3)

    act(() => {
      result.current.handleReset()
    })

    expect(result.current.counter).toBe(5)
  })
})