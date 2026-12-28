import type Keycloak from 'keycloak-js'

export const useLogout = () => {
  const keycloak = useNuxtApp().$keycloak as Keycloak | undefined

  const logout = () => {
    keycloak?.logout({ redirectUri: window.location.origin })
  }

  return { logout }
}
