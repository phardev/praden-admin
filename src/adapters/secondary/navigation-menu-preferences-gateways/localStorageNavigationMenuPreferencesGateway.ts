import type { NavigationMenuPreferences } from '@core/usecases/navigation-menu/navigation-menu-preferences/navigationMenuPreferences'
import type { NavigationMenuPreferencesGateway } from '@core/usecases/navigation-menu/navigation-menu-preferences/navigationMenuPreferencesGateway'

const STORAGE_KEY = 'praden-admin:navigation-menu'

const isNavigationMenuPreferences = (
  value: any
): value is NavigationMenuPreferences =>
  typeof value?.isCollapsed === 'boolean' &&
  Array.isArray(value.expandedGroups) &&
  value.expandedGroups.every((group: unknown) => typeof group === 'string')

export class LocalStorageNavigationMenuPreferencesGateway
  implements NavigationMenuPreferencesGateway
{
  get(): NavigationMenuPreferences | undefined {
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null')
      return isNavigationMenuPreferences(stored) ? stored : undefined
    } catch {
      return undefined
    }
  }

  save(preferences: NavigationMenuPreferences): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences))
    } catch {
      console.warn('Navigation menu preferences could not be saved')
    }
  }
}
