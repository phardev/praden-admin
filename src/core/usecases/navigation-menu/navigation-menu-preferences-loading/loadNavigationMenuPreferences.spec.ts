import { InMemoryNavigationMenuPreferencesGateway } from '@core/usecases/navigation-menu/navigation-menu-preferences/inMemoryNavigationMenuPreferencesGateway'
import type { NavigationMenuPreferences } from '@core/usecases/navigation-menu/navigation-menu-preferences/navigationMenuPreferences'
import { loadNavigationMenuPreferences } from '@core/usecases/navigation-menu/navigation-menu-preferences-loading/loadNavigationMenuPreferences'
import { useNavigationMenuStore } from '@store/navigationMenuStore'
import { createPinia, setActivePinia } from 'pinia'

describe('Navigation menu preferences loading', () => {
  let gateway: InMemoryNavigationMenuPreferencesGateway

  beforeEach(() => {
    setActivePinia(createPinia())
    gateway = new InMemoryNavigationMenuPreferencesGateway()
  })

  it('should use the default preferences on the first visit', () => {
    loadNavigationMenuPreferences(gateway)
    expectPreferencesToBe({
      isCollapsed: false,
      expandedGroups: ['Statistiques', 'Catalogue', 'Clients', 'Commandes']
    })
  })

  it('should restore the saved preferences', () => {
    const saved = { isCollapsed: true, expandedGroups: ['Logistique'] }
    gateway.feedWith(saved)
    loadNavigationMenuPreferences(gateway)
    expectPreferencesToBe(saved)
  })

  const expectPreferencesToBe = (expected: NavigationMenuPreferences) => {
    expect(useNavigationMenuStore().preferences).toStrictEqual(expected)
  }
})
