import { DEFAULT_NAVIGATION_MENU_PREFERENCES } from '@core/usecases/navigation-menu/navigation-menu-preferences/navigationMenuPreferences'
import type { NavigationMenuPreferencesGateway } from '@core/usecases/navigation-menu/navigation-menu-preferences/navigationMenuPreferencesGateway'
import { useNavigationMenuStore } from '@store/navigationMenuStore'

export const loadNavigationMenuPreferences = (
  navigationMenuPreferencesGateway: NavigationMenuPreferencesGateway
): void => {
  const navigationMenuStore = useNavigationMenuStore()
  navigationMenuStore.setPreferences(
    navigationMenuPreferencesGateway.get() ??
      DEFAULT_NAVIGATION_MENU_PREFERENCES
  )
}
