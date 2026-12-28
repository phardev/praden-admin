import { NAVIGATION_MENU_ICONS } from '@adapters/primary/view-models/navigation-menu/navigation-menu-icons/navigationMenuIcons'
import { fullMenu } from '@utils/testData/navigationMenu'

describe('Navigation menu icons', () => {
  it('should draw an icon for every entry of the menu', () => {
    const entriesWithoutIcon = fullMenu.sections
      .flatMap((section) => section.links)
      .filter((link) => !NAVIGATION_MENU_ICONS[link.icon])
    expect(entriesWithoutIcon).toStrictEqual([])
  })
})
