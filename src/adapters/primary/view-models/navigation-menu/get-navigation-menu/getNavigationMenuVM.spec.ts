import {
  type GetNavigationMenuVM,
  getNavigationMenuVM
} from '@adapters/primary/view-models/navigation-menu/get-navigation-menu/getNavigationMenuVM'
import type { NavigationMenuSection } from '@core/usecases/navigation-menu/navigation-menu-get/navigationMenu'
import { useNavigationMenuStore } from '@store/navigationMenuStore'
import { useUserProfileStore } from '@store/userProfileStore'
import { fullMenu } from '@utils/testData/navigationMenu'
import {
  adminUserProfile,
  assistantUserProfile,
  pharmacistUserProfile
} from '@utils/testData/userProfiles'
import { createPinia, setActivePinia } from 'pinia'

describe('Get navigation menu VM', () => {
  let navigationMenuStore: any
  let userProfileStore: any
  let vm: GetNavigationMenuVM

  beforeEach(() => {
    setActivePinia(createPinia())
    navigationMenuStore = useNavigationMenuStore()
    userProfileStore = useUserProfileStore()
    navigationMenuStore.current = fullMenu
    givenExpandedGroups([])
  })

  describe('User with no profile loaded', () => {
    it('should return empty menu when no user profile is loaded', () => {
      whenGetNavigationMenuVM()
      expectSectionsToBe([])
    })
  })

  describe('There is no menu', () => {
    it('should return an empty menu', () => {
      navigationMenuStore.current = null
      whenGetNavigationMenuVM()
      expectVMToEqual({
        logo: '',
        title: '',
        isCollapsed: false,
        activeGroup: undefined,
        activeLinkName: undefined,
        sections: []
      })
    })
  })

  describe('Assistant user (dashboard, customers, newsletter, support, preparations and orders permissions)', () => {
    it('should show only pages assistant has permission for', () => {
      givenUserProfile(assistantUserProfile)
      whenGetNavigationMenuVM()
      expectSectionsToBe([
        {
          title: 'Statistiques',
          links: [
            {
              name: 'Tableau de bord',
              icon: 'dashboard',
              href: '/dashboard'
            }
          ]
        },
        {
          title: 'Clients',
          links: [
            {
              name: 'Clients',
              icon: 'customers',
              href: '/customers'
            },
            {
              name: 'Paniers',
              icon: 'customers-carts',
              href: '/customers/carts'
            },
            {
              name: 'Newsletter',
              icon: 'newsletter-subscriptions',
              href: '/newsletter-subscriptions'
            },
            {
              name: 'SAV',
              icon: 'support',
              href: '/support'
            }
          ]
        },
        {
          title: 'Commandes',
          links: [
            {
              name: 'Préparations',
              icon: 'preparations',
              href: '/preparations'
            },
            {
              name: 'Préparations en attente',
              icon: 'waiting-preparations',
              href: '/waitingPreparations'
            },
            {
              name: 'Commandes',
              icon: 'orders',
              href: '/orders'
            }
          ]
        }
      ])
    })
  })

  describe('Pharmacist user (most permissions except staff/research)', () => {
    it('should show all sections except Administration', () => {
      givenUserProfile(pharmacistUserProfile)
      whenGetNavigationMenuVM()
      expectSectionsToBe([
        {
          title: 'Statistiques',
          links: [
            {
              name: 'Tableau de bord',
              icon: 'dashboard',
              href: '/dashboard'
            }
          ]
        },
        {
          title: 'Catalogue',
          links: [
            {
              name: 'Produits',
              icon: 'products',
              href: '/products'
            },
            {
              name: 'Laboratoires',
              icon: 'laboratories',
              href: '/laboratories'
            },
            {
              name: 'Catégories',
              icon: 'categories',
              href: '/categories'
            },
            {
              name: 'Promotions',
              icon: 'promotions',
              href: '/promotions'
            },
            {
              name: 'Codes promotion',
              icon: 'promotion-codes',
              href: '/promotion-codes'
            },
            {
              name: 'Codes de bienvenue',
              icon: 'welcome-codes',
              href: '/welcome-codes'
            },
            {
              name: "Bons d'achat",
              icon: 'vouchers',
              href: '/vouchers'
            }
          ]
        },
        {
          title: 'Clients',
          links: [
            {
              name: 'Clients',
              icon: 'customers',
              href: '/customers'
            },
            {
              name: 'Paniers',
              icon: 'customers-carts',
              href: '/customers/carts'
            },
            {
              name: 'Newsletter',
              icon: 'newsletter-subscriptions',
              href: '/newsletter-subscriptions'
            },
            {
              name: 'SAV',
              icon: 'support',
              href: '/support'
            },
            {
              name: 'Fidélité',
              icon: 'loyalty',
              href: '/loyalty'
            }
          ]
        },
        {
          title: 'Logistique',
          links: [
            {
              name: 'Livraisons',
              icon: 'deliveries',
              href: '/deliveries'
            },
            {
              name: 'Règles de prix',
              icon: 'delivery-price-rules',
              href: '/delivery-price-rules'
            },
            {
              name: 'Transporteurs',
              icon: 'carriers',
              href: '/carriers'
            }
          ]
        },
        {
          title: 'Commandes',
          links: [
            {
              name: 'Préparations',
              icon: 'preparations',
              href: '/preparations'
            },
            {
              name: 'Préparations en attente',
              icon: 'waiting-preparations',
              href: '/waitingPreparations'
            },
            {
              name: 'Commandes',
              icon: 'orders',
              href: '/orders'
            }
          ]
        },
        {
          title: 'Assistance',
          links: [
            {
              name: 'Mes demandes',
              icon: 'assistance',
              href: '/assistance'
            }
          ]
        },
        {
          title: 'Boutique',
          links: [
            {
              name: 'Gestion boutique',
              icon: 'shop-management',
              href: '/shop-management'
            },
            {
              name: 'Bannières',
              icon: 'banners',
              href: '/banners'
            }
          ]
        }
      ])
    })
  })

  describe('Admin user (all permissions)', () => {
    it('should show all sections including Administration', () => {
      givenUserProfile(adminUserProfile)
      whenGetNavigationMenuVM()
      expectSectionsToBe(fullMenu.sections)
    })
  })

  describe('The active entry', () => {
    beforeEach(() => {
      givenUserProfile(adminUserProfile)
    })

    it.each([
      { path: '/orders', expected: ['/orders'] },
      { path: '/orders/', expected: ['/orders'] },
      { path: '/orders/some-uuid', expected: ['/orders'] },
      { path: '/customers', expected: ['/customers'] },
      { path: '/customers/get/some-uuid', expected: ['/customers'] },
      { path: '/customers/carts', expected: ['/customers/carts'] },
      { path: '/customers/carts/some-uuid', expected: ['/customers/carts'] },
      { path: '/staff', expected: ['/staff'] },
      { path: '/staff/statistics', expected: ['/staff/statistics'] },
      { path: '/order', expected: [] },
      { path: '/staffing', expected: [] },
      { path: '/invoices/some-number', expected: [] },
      { path: '/reminders', expected: [] },
      { path: '/', expected: [] }
    ])('should be $expected on $path', ({ path, expected }) => {
      whenGetNavigationMenuVM(path)
      const activeHrefs = vm.sections
        .flatMap((section) => section.links)
        .filter((link) => link.isActive)
        .map((link) => link.href)
      expect(activeHrefs).toStrictEqual(expected)
    })

    it('should give the group holding the active entry', () => {
      whenGetNavigationMenuVM('/carriers')
      expect(vm.activeGroup).toBe('Logistique')
    })

    it('should give no active group out of the menu', () => {
      whenGetNavigationMenuVM('/reminders')
      expect(vm.activeGroup).toBeUndefined()
    })

    it('should give the name of the active entry', () => {
      whenGetNavigationMenuVM('/customers/carts/some-uuid')
      expect(vm.activeLinkName).toBe('Paniers')
    })

    it('should give no active entry name out of the menu', () => {
      whenGetNavigationMenuVM('/reminders')
      expect(vm.activeLinkName).toBeUndefined()
    })
  })

  describe('The menu preferences', () => {
    beforeEach(() => {
      givenUserProfile(adminUserProfile)
    })

    it('should expand only the chosen groups, even around the active entry', () => {
      givenExpandedGroups(['Clients', 'Logistique'])
      whenGetNavigationMenuVM('/orders')
      const expandedGroups = vm.sections
        .filter((section) => section.isExpanded)
        .map((section) => section.title)
      expect(expandedGroups).toStrictEqual(['Clients', 'Logistique'])
    })

    it('should tell when the menu is collapsed', () => {
      navigationMenuStore.collapse()
      whenGetNavigationMenuVM()
      expect(vm.isCollapsed).toBe(true)
    })
  })

  const givenExpandedGroups = (expandedGroups: Array<string>) => {
    navigationMenuStore.setPreferences({ isCollapsed: false, expandedGroups })
  }

  const givenUserProfile = (profile: any) => {
    userProfileStore.setCurrent(profile)
  }

  const whenGetNavigationMenuVM = (path = '/') => {
    vm = getNavigationMenuVM(path)
  }

  const expectSectionsToBe = (sections: Array<NavigationMenuSection>) => {
    expectVMToEqual({
      logo: '/pharmabest-logo.png',
      title: fullMenu.title,
      isCollapsed: false,
      activeGroup: undefined,
      activeLinkName: undefined,
      sections: sections.map((section) => ({
        title: section.title,
        isExpanded: false,
        links: section.links.map((link) => ({ ...link, isActive: false }))
      }))
    })
  }

  const expectVMToEqual = (expectedVm: GetNavigationMenuVM) => {
    expect(vm).toStrictEqual(expectedVm)
  }
})
