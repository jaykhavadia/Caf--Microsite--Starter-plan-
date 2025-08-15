// Placeholder for future analytics implementation
export const trackEvent = (eventName: string, properties?: Record<string, any>) => {
  // TODO: Implement analytics tracking
  if (typeof window !== 'undefined') {
    console.log('Analytics Event:', eventName, properties)
  }
}

export const trackPageView = (pageName: string) => {
  trackEvent('page_view', { page: pageName })
}

export const trackOrderClick = (itemName?: string) => {
  trackEvent('order_click', { item: itemName })
}
