import { expandNavigationMenu } from '@core/usecases/navigation-menu/navigation-menu-expanding/expandNavigationMenu'
import { InMemoryNavigationMenuPreferencesGateway } from '@core/usecases/navigation-menu/navigation-menu-preferences/inMemoryNavigationMenuPreferencesGateway'
import type { NavigationMenuPreferences } from '@core/usecases/navigation-menu/navigation-menu-preferences/navigationMenuPreferences'
import { useNavigationMenuStore } from '@store/navigationMenuStore'
import { createPinia, setActivePinia } from 'pinia'

describe('Navigation menu expanding', () => {
  let gateway: InMemoryNavigationMenuPreferencesGateway

  beforeEach(() => {
    setActivePinia(createPinia())
    gateway = new InMemoryNavigationMenuPreferencesGateway()
  })

  describe('The menu is collapsed', () => {
    const expected: NavigationMenuPreferences = {
      isCollapsed: false,
      expandedGroups: ['Clients']
    }

    beforeEach(() => {
      useNavigationMenuStore().setPreferences({
        isCollapsed: true,
        expandedGroups: ['Clients']
      })
      expandNavigationMenu(gateway)
    })

    it('should update the menu', () => {
      expect(useNavigationMenuStore().preferences).toStrictEqual(expected)
    })

    it('should keep the choice for the next visit', () => {
      expect(gateway.get()).toStrictEqual(expected)
    })
  })
})
