import type { NavigationMenuPreferencesGateway } from '@core/usecases/navigation-menu/navigation-menu-preferences/navigationMenuPreferencesGateway'
import { useNavigationMenuStore } from '@store/navigationMenuStore'

export const collapseNavigationMenu = (
  navigationMenuPreferencesGateway: NavigationMenuPreferencesGateway
): void => {
  const navigationMenuStore = useNavigationMenuStore()
  navigationMenuStore.collapse()
  navigationMenuPreferencesGateway.save(navigationMenuStore.preferences)
}
