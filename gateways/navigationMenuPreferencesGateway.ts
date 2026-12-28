import { LocalStorageNavigationMenuPreferencesGateway } from '@adapters/secondary/navigation-menu-preferences-gateways/localStorageNavigationMenuPreferencesGateway'

export const useNavigationMenuPreferencesGateway = () => {
  return new LocalStorageNavigationMenuPreferencesGateway()
}
