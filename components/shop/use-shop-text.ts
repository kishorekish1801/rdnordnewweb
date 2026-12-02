'use client'
import { useStore } from '@/components/providers/store-provider'
import { shopText } from '@/lib/shop-language'
export function useShopText() {
  const { locale } = useStore()
  return (text: string) => shopText(locale, text)
}
