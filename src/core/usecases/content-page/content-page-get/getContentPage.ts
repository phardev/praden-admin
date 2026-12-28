import type { ContentPageGateway } from '@core/gateways/contentPageGateway'
import { useContentPageStore } from '@store/contentPageStore'

export const getContentPage = async (
  slug: string,
  contentPageGateway: ContentPageGateway
) => {
  const contentPageStore = useContentPageStore()
  contentPageStore.startLoading()
  try {
    const contentPage = await contentPageGateway.getBySlug(slug)
    contentPageStore.setCurrent(contentPage)
  } finally {
    contentPageStore.stopLoading()
  }
}
