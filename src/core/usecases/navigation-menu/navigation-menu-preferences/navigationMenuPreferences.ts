export interface NavigationMenuPreferences {
  isCollapsed: boolean
  expandedGroups: Array<string>
}

export const DEFAULT_NAVIGATION_MENU_PREFERENCES: NavigationMenuPreferences = {
  isCollapsed: false,
  expandedGroups: ['Statistiques', 'Catalogue', 'Clients', 'Commandes']
}
