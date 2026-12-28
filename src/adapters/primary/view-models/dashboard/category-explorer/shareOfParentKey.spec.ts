import { shareOfParentKeyOf } from './shareOfParentKey'

describe('shareOfParentKeyOf', () => {
  it.each(['Orthopédie', 'Idées Cadeaux', 'ÉQUILIBRE', 'épilation', 'Œil'])(
    'should elide before the vowel of %s',
    (name) => {
      expect(shareOfParentKeyOf(name)).toBe(
        'dashboard.explorer.shareOfParentElided'
      )
    }
  )

  it.each(['Dermocosmétique', 'HYGIÈNE ET SOINS INTIMES', '3 chênes', ''])(
    'should not elide before "%s"',
    (name) => {
      expect(shareOfParentKeyOf(name)).toBe('dashboard.explorer.shareOfParent')
    }
  )
})
