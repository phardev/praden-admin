import { NavigationMenu } from '@core/usecases/navigation-menu/navigation-menu-get/navigationMenu'

export const fullMenu: NavigationMenu = {
  logo: 'https://www.pharmabest.com/images/header/pharmabest-header.svg',
  title: 'Pharmacie Agnes Praden',
  sections: [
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
    },
    {
      title: 'Administration',
      links: [
        {
          name: 'Équipe',
          icon: 'staff',
          href: '/staff'
        },
        {
          name: 'Statistiques opérateurs',
          icon: 'staff-statistics',
          href: '/staff/statistics'
        },
        {
          name: 'Recherche',
          icon: 'research',
          href: '/research'
        }
      ]
    }
  ]
}

export const prodMenu: NavigationMenu = {
  logo: 'https://www.pharmabest.com/images/header/pharmabest-header.svg',
  title: 'Pharmacie Agnes Praden',
  sections: [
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
        }
      ]
    }
  ]
}
