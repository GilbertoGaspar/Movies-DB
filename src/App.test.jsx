import { describe, it, expect } from 'vitest'
import { shuffle } from './components/Home'

describe('Movies-DB helpers', () => {
  it('shuffles without mutating the input array', () => {
    const input = [1, 2, 3, 4, 5]
    const output = shuffle(input)
    expect(input).toEqual([1, 2, 3, 4, 5])
    expect(output).toHaveLength(5)
    expect([...output].sort()).toEqual([1, 2, 3, 4, 5])
  })
})
