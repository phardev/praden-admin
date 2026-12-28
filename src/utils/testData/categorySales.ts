import type { ProductByCategory } from '@core/entities/dashboard'

export const dermocosmeticSales: ProductByCategory = {
  uuid: 'universe-dermocosmetic',
  name: 'Dermocosmétique',
  count: 300,
  parentUuid: null
}

export const babySales: ProductByCategory = {
  uuid: 'universe-baby',
  name: 'Bébé',
  count: 100,
  parentUuid: null
}

export const solarSales: ProductByCategory = {
  uuid: 'category-solar',
  name: 'SOLAIRES',
  count: 50,
  parentUuid: dermocosmeticSales.uuid
}

export const faceSales: ProductByCategory = {
  uuid: 'category-face',
  name: 'SOINS VISAGE',
  count: 200,
  parentUuid: dermocosmeticSales.uuid
}

export const skinSales: ProductByCategory = {
  uuid: 'sub-category-skin',
  name: 'PEAU',
  count: 80,
  parentUuid: faceSales.uuid
}
