const DIACRITICS = /\p{Diacritic}/gu
const LEADING_VOWEL = /^[aeiouœæ]/i

const startsWithVowel = (name: string): boolean =>
  LEADING_VOWEL.test(name.normalize('NFD').replace(DIACRITICS, ''))

export const shareOfParentKeyOf = (parentName: string): string =>
  startsWithVowel(parentName)
    ? 'dashboard.explorer.shareOfParentElided'
    : 'dashboard.explorer.shareOfParent'
