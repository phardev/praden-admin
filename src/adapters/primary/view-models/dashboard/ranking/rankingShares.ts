export const sharesOfHighest = (items: Array<{ count: number }>): number[] => {
  const highest = Math.max(...items.map(({ count }) => count), 0)
  return items.map(({ count }) =>
    highest === 0 ? 0 : Math.round((count / highest) * 1000) / 10
  )
}
