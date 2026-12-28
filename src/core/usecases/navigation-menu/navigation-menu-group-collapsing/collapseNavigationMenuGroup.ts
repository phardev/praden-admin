import type { NavigationMenuPreferencesGateway } from '@core/usecases/navigation-menu/navigation-menu-preferences/navigationMenuPreferencesGateway'
import { useNavigationMenuStore } from '@store/navigationMenuStore'

export const collapseNavigationMenuGroup = (
  title: string,
  navigationMenuPreferencesGateway: NavigationMenuPreferencesGateway
): void => {
  const navigationMenuStore = useNavigationMenuStore()
  navigationMenuStore.collapseGroup(title)
  navigationMenuPreferencesGateway.save(navigationMenuStore.preferences)
}
