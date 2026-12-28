import { getPermissionsVM } from '@adapters/primary/view-models/permissions/getPermissionsVM'
import type {
  NavigationMenuSection,
  NavigationMenuSectionLink
} from '@core/usecases/navigation-menu/navigation-menu-get/navigationMenu'
import { useNavigationMenuStore } from '@store/navigationMenuStore'
import { canAccessRoute } from '@utils/permissions/routePermissionMapping'

export interface NavigationMenuLinkVM extends NavigationMenuSectionLink {
  isActive: boolean
}

export interface NavigationMenuSectionVM {
  title: string
  isExpanded: boolean
  links: Array<NavigationMenuLinkVM>
}

export interface GetNavigationMenuVM {
  logo: string
  title: string
  isCollapsed: boolean
  activeGroup: string | undefined
  activeLinkName: string | undefined
  sections: Array<NavigationMenuSectionVM>
}

const toSegments = (path: string): Array<string> =>
  path.split('/').filter(Boolean)

const isSameOrNestedPath = (path: string, href: string): boolean => {
  const pathSegments = toSegments(path)
  return toSegments(href).every(
    (segment, index) => segment === pathSegments[index]
  )
}

const findActiveLink = (
  sections: Array<NavigationMenuSection>,
  path: string
): NavigationMenuSectionLink | undefined =>
  sections
    .flatMap((section) => section.links)
    .filter((link) => isSameOrNestedPath(path, link.href))
    .sort((a, b) => toSegments(b.href).length - toSegments(a.href).length)[0]

const getAccessibleSections = (
  sections: Array<NavigationMenuSection>
): Array<NavigationMenuSection> => {
  const permissions = getPermissionsVM()
  return sections
    .map((section) => ({
      ...section,
      links: section.links.filter((link) =>
        canAccessRoute(link.href, permissions)
      )
    }))
    .filter((section) => section.links.length > 0)
}

export const getNavigationMenuVM = (path: string): GetNavigationMenuVM => {
  const { current, preferences } = useNavigationMenuStore()
  const sections = getAccessibleSections(current?.sections ?? [])
  const activeLink = findActiveLink(sections, path)

  return {
    logo: current?.logo ?? '',
    title: current?.title ?? '',
    isCollapsed: preferences.isCollapsed,
    activeGroup: sections.find((section) =>
      section.links.some((link) => link === activeLink)
    )?.title,
    activeLinkName: activeLink?.name,
    sections: sections.map((section) => ({
      title: section.title,
      isExpanded: preferences.expandedGroups.includes(section.title),
      links: section.links.map((link) => ({
        ...link,
        isActive: link === activeLink
      }))
    }))
  }
}
