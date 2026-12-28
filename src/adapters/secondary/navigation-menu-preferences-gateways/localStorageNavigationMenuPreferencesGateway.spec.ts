import { LocalStorageNavigationMenuPreferencesGateway } from '@adapters/secondary/navigation-menu-preferences-gateways/localStorageNavigationMenuPreferencesGateway'

describe('Local storage navigation menu preferences gateway', () => {
  const gateway = new LocalStorageNavigationMenuPreferencesGateway()

  beforeEach(() => {
    localStorage.clear()
  })

  it('should have nothing on the first visit', () => {
    expect(gateway.get()).toBeUndefined()
  })

  it('should give back the saved preferences', () => {
    const preferences = { isCollapsed: true, expandedGroups: ['Logistique'] }
    gateway.save(preferences)
    expect(gateway.get()).toStrictEqual(preferences)
  })

  it.each(['{broken', '"text"', '{"isCollapsed":true}'])(
    'should ignore the unreadable content %s',
    (content) => {
      localStorage.setItem('praden-admin:navigation-menu', content)
      expect(gateway.get()).toBeUndefined()
    }
  )
})
