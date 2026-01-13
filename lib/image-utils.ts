/**
 * Função para construir a URL completa da imagem
 * As imagens são armazenadas localmente em public/uploads/imoveis/
 * O banco armazena apenas o nome do arquivo (ex: "imovel-1-188d0d8bedf94f8f818a34adea5e583e.jpg")
 */
export function getImageUrl(imagePath: string | null | undefined): string {
  if (!imagePath || imagePath.trim() === '') {
    return '/placeholder.jpg'
  }

  const trimmedPath = imagePath.trim()

  // Se já for uma URL completa (http/https), retorna como está
  if (trimmedPath.startsWith('http://') || trimmedPath.startsWith('https://')) {
    return trimmedPath
  }

  // Se já começar com /uploads/imoveis/, retorna como está
  if (trimmedPath.startsWith('/uploads/imoveis/')) {
    return trimmedPath
  }

  // Se já começar com /uploads/, retorna como está (outros tipos de upload)
  if (trimmedPath.startsWith('/uploads/')) {
    return trimmedPath
  }

  // Se já começar com /, pode ser outro arquivo em /public (ex: /placeholder.jpg)
  if (trimmedPath.startsWith('/')) {
    return trimmedPath
  }

  // Se for apenas o nome do arquivo (ex: "imovel-1-188d0d8bedf94f8f818a34adea5e583e.jpg" ou "capa-imovel-1.jpg")
  // Constrói o caminho para /img/img-imoveis/ (onde as imagens realmente estão)
  return `/img/img-imoveis/${trimmedPath}`
}

/**
 * Processa um array de imagens
 */
export function getImageUrls(imagePaths: (string | null | undefined)[]): string[] {
  return imagePaths
    .map((path) => getImageUrl(path))
    .filter((url) => url !== '/placeholder.jpg' || imagePaths.length === 0)
}

