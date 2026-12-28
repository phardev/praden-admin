import type { NavigationMenuPreferences } from '@core/usecases/navigation-menu/navigation-menu-preferences/navigationMenuPreferences'
import type { NavigationMenuPreferencesGateway } from '@core/usecases/navigation-menu/navigation-menu-preferences/navigationMenuPreferencesGateway'

export class InMemoryNavigationMenuPreferencesGateway
  implements NavigationMenuPreferencesGateway
{
  private preferences: NavigationMenuPreferences | undefined = undefined

  get(): NavigationMenuPreferences | undefined {
    return this.preferences && structuredClone(this.preferences)
  }

  save(preferences: NavigationMenuPreferences): void {
    this.preferences = JSON.parse(JSON.stringify(preferences))
  }

  feedWith(preferences: NavigationMenuPreferences): void {
    this.save(preferences)
  }
}
