interface post {
  title: string
  date: string
  category: string
  contentFile: string
  coverImg: string
  description?: string
  slug?: string
}

export const commonUtil: {
  checkPasswordEnable: (val: string) => boolean
}

export function formatAddress(address: string): string
export function formatUserName(name: string, maxLength: number): string | null
export function generateSlug(post: post): string
