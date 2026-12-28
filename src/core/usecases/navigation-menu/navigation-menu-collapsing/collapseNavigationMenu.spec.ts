import { collapseNavigationMenu } from '@core/usecases/navigation-menu/navigation-menu-collapsing/collapseNavigationMenu'
import { InMemoryNavigationMenuPreferencesGateway } from '@core/usecases/navigation-menu/navigation-menu-preferences/inMemoryNavigationMenuPreferencesGateway'
import type { NavigationMenuPreferences } from '@core/usecases/navigation-menu/navigation-menu-preferences/navigationMenuPreferences'
import { useNavigationMenuStore } from '@store/navigationMenuStore'
import { createPinia, setActivePinia } from 'pinia'

describe('Navigation menu collapsing', () => {
  let gateway: InMemoryNavigationMenuPreferencesGateway

  beforeEach(() => {
    setActivePinia(createPinia())
    gateway = new InMemoryNavigationMenuPreferencesGateway()
  })

  describe('The menu is expanded', () => {
    const expected: NavigationMenuPreferences = {
      isCollapsed: true,
      expandedGroups: ['Clients']
    }

    beforeEach(() => {
      useNavigationMenuStore().setPreferences({
        isCollapsed: false,
        expandedGroups: ['Clients']
      })
      collapseNavigationMenu(gateway)
    })

    it('should update the menu', () => {
      expect(useNavigationMenuStore().preferences).toStrictEqual(expected)
    })

    it('should keep the choice for the next visit', () => {
      expect(gateway.get()).toStrictEqual(expected)
    })
  })
})
