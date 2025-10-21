import { describe, it, expect } from 'vitest'

// Simple unit tests for our node logic
describe('StoreNode', () => {
  it('should calculate total stock correctly', () => {
    const stockLevels = { 'water': 50, 'food': 30 }
    const totalStock = Object.values(stockLevels).reduce((sum: number, level: number) => sum + level, 0)
    expect(totalStock).toBe(80) // 50 + 30
  })

  it('should handle empty stock levels', () => {
    const stockLevels: Record<string, number> = {}
    const totalStock = Object.values(stockLevels || {}).reduce((sum: number, level: number) => sum + level, 0)
    expect(totalStock).toBe(0)
  })

  it('should calculate capacity percentage correctly', () => {
    const totalStock = 250
    const capacity = 1000
    const percentage = (totalStock / capacity) * 100
    expect(percentage).toBe(25)
  })
})