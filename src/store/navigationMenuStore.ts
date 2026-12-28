import { NavigationMenu } from '@core/usecases/navigation-menu/navigation-menu-get/navigationMenu'
import {
  DEFAULT_NAVIGATION_MENU_PREFERENCES,
  type NavigationMenuPreferences
} from '@core/usecases/navigation-menu/navigation-menu-preferences/navigationMenuPreferences'
import { defineStore } from 'pinia'

export const useNavigationMenuStore = defineStore('NavigationMenuStore', {
  state: () => {
    return {
      current: undefined as NavigationMenu | undefined,
      preferences: structuredClone(
        DEFAULT_NAVIGATION_MENU_PREFERENCES
      ) as NavigationMenuPreferences
    }
  },
  actions: {
    setCurrent(menu: NavigationMenu | undefined) {
      if (!menu) this.current = undefined
      else this.current = JSON.parse(JSON.stringify(menu))
    },
    setPreferences(preferences: NavigationMenuPreferences) {
      this.preferences = JSON.parse(JSON.stringify(preferences))
    },
    collapse() {
      this.preferences.isCollapsed = true
    },
    expand() {
      this.preferences.isCollapsed = false
    },
    collapseGroup(title: string) {
      this.preferences.expandedGroups = this.preferences.expandedGroups.filter(
        (group) => group !== title
      )
    },
    expandGroup(title: string) {
      if (this.preferences.expandedGroups.includes(title)) return
      this.preferences.expandedGroups.push(title)
    }
  }
})
