export const createWhatsAppOrderLink = (
  phone: string,
  businessName: string,
  itemName?: string
): string => {
  const cleanPhone = phone.replace(/\D/g, '')
  const message = itemName
    ? `Hi ${businessName}! I'd like to order: ${itemName}`
    : `Hi ${businessName}! I'd like to place an order.`

  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`
}

export const createWhatsAppContactLink = (phone: string): string => {
  const cleanPhone = phone.replace(/\D/g, '')
  return `https://wa.me/${cleanPhone}`
}
