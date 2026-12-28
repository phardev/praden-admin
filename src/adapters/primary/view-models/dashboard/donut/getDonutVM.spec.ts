import {
  type DonutSlice,
  getDonutVM,
  groupSmallestSlices,
  MAX_NAMED_SLICES
} from './getDonutVM'

const slicesOf = (count: number): DonutSlice[] =>
  Array.from({ length: count }, (_, index) => ({
    label: `slice-${index}`,
    value: index + 1
  }))

describe('getDonutVM', () => {
  it('should share the donut between the slices', () => {
    expect(
      getDonutVM([
        { label: 'Colissimo', value: 1 },
        { label: 'DPD', value: 3 }
      ])
    ).toStrictEqual({
      items: [
        { label: 'Colissimo', percentage: '25,0\u00a0%', color: '#cd1d8d' },
        { label: 'DPD', percentage: '75,0\u00a0%', color: '#7c3aed' }
      ],
      gradient: 'conic-gradient(#cd1d8d 0% 25%, #7c3aed 25% 100%)',
      leader: { label: 'DPD', percentage: '75\u00a0%' }
    })
  })

  it('should be empty when nothing was sold', () => {
    expect(getDonutVM([{ label: 'Colissimo', value: 0 }])).toStrictEqual({
      items: [],
      gradient: '',
      leader: null
    })
  })

  it('should use the given colors', () => {
    expect(
      getDonutVM(slicesOf(2), { colors: ['#0ea5a4', '#e5484d'] }).items.map(
        ({ color }) => color
      )
    ).toStrictEqual(['#0ea5a4', '#e5484d'])
  })

  it('should use pinkish grays once every color is used', () => {
    expect(
      getDonutVM(slicesOf(7), { colors: ['#cd1d8d'] }).items.map(
        ({ color }) => color
      )
    ).toStrictEqual([
      '#cd1d8d',
      '#cdbac5',
      '#d8c9d1',
      '#e3d7dd',
      '#ebe2e7',
      '#f0e9ed',
      '#f0e9ed'
    ])
  })

  it('should not put the grouped slices in the lead', () => {
    expect(
      getDonutVM(
        [
          { label: 'PILEJE', value: 1 },
          { label: 'Autres', value: 9 }
        ],
        { otherLabel: 'Autres' }
      ).leader
    ).toStrictEqual({ label: 'PILEJE', percentage: '10\u00a0%' })
  })

  it('should show the grouped slices in gray', () => {
    expect(
      getDonutVM(
        [
          { label: 'PILEJE', value: 1 },
          { label: 'Autres', value: 9 }
        ],
        { otherLabel: 'Autres' }
      ).items[1].color
    ).toBe('#eadfe5')
  })

  it('should sort the slices from the biggest to the smallest', () => {
    expect(groupSmallestSlices(slicesOf(3), 'Autres')).toStrictEqual([
      { label: 'slice-2', value: 3 },
      { label: 'slice-1', value: 2 },
      { label: 'slice-0', value: 1 }
    ])
  })

  it('should group the smallest slices', () => {
    expect(
      groupSmallestSlices(slicesOf(MAX_NAMED_SLICES + 2), 'Autres').at(-1)
    ).toStrictEqual({ label: 'Autres', value: 1 + 2 })
  })

  it('should not group a single slice', () => {
    expect(
      groupSmallestSlices(slicesOf(MAX_NAMED_SLICES + 1), 'Autres').at(-1)
    ).toStrictEqual({ label: 'slice-0', value: 1 })
  })
})
