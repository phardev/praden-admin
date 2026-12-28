import type { NavigationMenuPreferencesGateway } from '@core/usecases/navigation-menu/navigation-menu-preferences/navigationMenuPreferencesGateway'
import { useNavigationMenuStore } from '@store/navigationMenuStore'

export const expandNavigationMenu = (
  navigationMenuPreferencesGateway: NavigationMenuPreferencesGateway
): void => {
  const navigationMenuStore = useNavigationMenuStore()
  navigationMenuStore.expand()
  navigationMenuPreferencesGateway.save(navigationMenuStore.preferences)
}
