/**
 * Função para construir a URL completa da imagem
 * Se a imagem já for uma URL completa (http/https), retorna como está
 * Caso contrário, adiciona o caminho base das imagens
 */
export function getImageUrl(imagePath: string | null | undefined): string {
  if (!imagePath) {
    return '/placeholder.jpg'
  }

  // Se já for uma URL completa, retorna como está
  if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
    return imagePath
  }

  // Pega o caminho base das imagens da variável de ambiente
  // NEXT_PUBLIC_* funciona tanto no servidor quanto no cliente
  const baseUrl = 
    (typeof process !== 'undefined' && process.env.NEXT_PUBLIC_IMAGES_BASE_URL) ||
    ''

  // Se tiver baseUrl configurado, constrói a URL completa
  if (baseUrl) {
    // Remove barra final do baseUrl se existir
    const cleanBaseUrl = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl
    // Remove barra inicial da imagePath se existir
    const cleanImagePath = imagePath.startsWith('/') ? imagePath.slice(1) : imagePath
    return `${cleanBaseUrl}/${cleanImagePath}`
  }

  // Se não tiver baseUrl configurado:
  // - Se já começar com /, retorna como está (assume que está em /public)
  // - Caso contrário, adiciona / no início
  if (imagePath.startsWith('/')) {
    return imagePath
  }

  return `/${imagePath}`
}

/**
 * Processa um array de imagens
 */
export function getImageUrls(imagePaths: (string | null | undefined)[]): string[] {
  return imagePaths
    .map((path) => getImageUrl(path))
    .filter((url) => url !== '/placeholder.jpg' || imagePaths.length === 0)
}

