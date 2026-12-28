import { collapseNavigationMenuGroup } from '@core/usecases/navigation-menu/navigation-menu-group-collapsing/collapseNavigationMenuGroup'
import { InMemoryNavigationMenuPreferencesGateway } from '@core/usecases/navigation-menu/navigation-menu-preferences/inMemoryNavigationMenuPreferencesGateway'
import type { NavigationMenuPreferences } from '@core/usecases/navigation-menu/navigation-menu-preferences/navigationMenuPreferences'
import { useNavigationMenuStore } from '@store/navigationMenuStore'
import { createPinia, setActivePinia } from 'pinia'

describe('Navigation menu group collapsing', () => {
  let gateway: InMemoryNavigationMenuPreferencesGateway

  beforeEach(() => {
    setActivePinia(createPinia())
    gateway = new InMemoryNavigationMenuPreferencesGateway()
  })

  describe('The group is expanded', () => {
    const expected: NavigationMenuPreferences = {
      isCollapsed: false,
      expandedGroups: ['Commandes']
    }

    beforeEach(() => {
      useNavigationMenuStore().setPreferences({
        isCollapsed: false,
        expandedGroups: ['Clients', 'Commandes']
      })
      collapseNavigationMenuGroup('Clients', gateway)
    })

    it('should update the menu', () => {
      expect(useNavigationMenuStore().preferences).toStrictEqual(expected)
    })

    it('should keep the choice for the next visit', () => {
      expect(gateway.get()).toStrictEqual(expected)
    })
  })

  describe('The group is already collapsed', () => {
    const expected: NavigationMenuPreferences = {
      isCollapsed: false,
      expandedGroups: ['Commandes']
    }

    beforeEach(() => {
      useNavigationMenuStore().setPreferences({
        isCollapsed: false,
        expandedGroups: ['Commandes']
      })
      collapseNavigationMenuGroup('Clients', gateway)
    })

    it('should update the menu', () => {
      expect(useNavigationMenuStore().preferences).toStrictEqual(expected)
    })

    it('should keep the choice for the next visit', () => {
      expect(gateway.get()).toStrictEqual(expected)
    })
  })
})
