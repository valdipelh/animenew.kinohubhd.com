import animeData from '../data/anime.json';

export const ITEMS_PER_PAGE = 20;

export function getAllAnime() {
  return animeData;
}

export function getFeaturedAnime(limit = 6) {
  return animeData
    .sort((a, b) => parseFloat(b.imdb_rating.replace(',', '.')) - parseFloat(a.imdb_rating.replace(',', '.')))
    .slice(0, limit);
}

export function getAnimeByUrl(url) {
  return animeData.find(anime => anime.url === url);
}

export function getAnimePage(page = 1, itemsPerPage = ITEMS_PER_PAGE) {
  const startIndex = (page - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedItems = animeData.slice(startIndex, endIndex);
  
  return {
    items: paginatedItems,
    currentPage: page,
    totalPages: Math.ceil(animeData.length / itemsPerPage),
    totalItems: animeData.length,
    hasNextPage: endIndex < animeData.length,
    hasPrevPage: page > 1
  };
}

export function generateStructuredData(anime, lang = 'ru') {
  return {
    "@context": "https://schema.org",
    "@type": "TVSeries",
    "name": anime.name,
    "alternateName": anime.ename,
    "description": anime.about,
    "image": anime.poster,
    "contentRating": "PG-13",
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": anime.imdb_rating.replace(',', '.'),
      "bestRating": "10",
      "worstRating": "1"
    },
    "inLanguage": lang
  };
}