import { expandNavigationMenuGroup } from '@core/usecases/navigation-menu/navigation-menu-group-expanding/expandNavigationMenuGroup'
import { InMemoryNavigationMenuPreferencesGateway } from '@core/usecases/navigation-menu/navigation-menu-preferences/inMemoryNavigationMenuPreferencesGateway'
import type { NavigationMenuPreferences } from '@core/usecases/navigation-menu/navigation-menu-preferences/navigationMenuPreferences'
import { useNavigationMenuStore } from '@store/navigationMenuStore'
import { createPinia, setActivePinia } from 'pinia'

describe('Navigation menu group expanding', () => {
  let gateway: InMemoryNavigationMenuPreferencesGateway

  beforeEach(() => {
    setActivePinia(createPinia())
    gateway = new InMemoryNavigationMenuPreferencesGateway()
  })

  describe('The group is collapsed', () => {
    const expected: NavigationMenuPreferences = {
      isCollapsed: false,
      expandedGroups: ['Clients', 'Logistique']
    }

    beforeEach(() => {
      useNavigationMenuStore().setPreferences({
        isCollapsed: false,
        expandedGroups: ['Clients']
      })
      expandNavigationMenuGroup('Logistique', gateway)
    })

    it('should update the menu', () => {
      expect(useNavigationMenuStore().preferences).toStrictEqual(expected)
    })

    it('should keep the choice for the next visit', () => {
      expect(gateway.get()).toStrictEqual(expected)
    })
  })

  describe('The group is already expanded', () => {
    const expected: NavigationMenuPreferences = {
      isCollapsed: false,
      expandedGroups: ['Clients']
    }

    beforeEach(() => {
      useNavigationMenuStore().setPreferences({
        isCollapsed: false,
        expandedGroups: ['Clients']
      })
      expandNavigationMenuGroup('Clients', gateway)
    })

    it('should update the menu', () => {
      expect(useNavigationMenuStore().preferences).toStrictEqual(expected)
    })

    it('should keep the choice for the next visit', () => {
      expect(gateway.get()).toStrictEqual(expected)
    })
  })
})
