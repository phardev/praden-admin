import type { NavigationMenuPreferences } from '@core/usecases/navigation-menu/navigation-menu-preferences/navigationMenuPreferences'

export interface NavigationMenuPreferencesGateway {
  get(): NavigationMenuPreferences | undefined
  save(preferences: NavigationMenuPreferences): void
}
