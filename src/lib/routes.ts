export const routes = {
  home: '/',
  articles: '/articles',
  articleTehran: '/articles/tehran-urban-space',
  categories: '/categories',
  categoryTechnology: '/categories/technology',
  authors: '/authors',
  authorMahsa: '/authors/mahsa-rezaei',
  issues: '/issues',
  issue12: '/issues/12',
  issue12Read: '/issues/12/read',
  search: '/search',
  searchResults: '/search?q=%D9%87%D9%88%D8%B4+%D9%85%D8%B5%D9%86%D9%88%D8%B9%DB%8C',
  notFound: '/404',
} as const

export type NavKey = 'home' | 'articles' | 'categories' | 'authors' | 'issues'

export const mainNav: { key: NavKey; to: string; label: string; icon: string }[] = [
  { key: 'home', to: routes.home, label: 'خانه', icon: 'home' },
  { key: 'articles', to: routes.articles, label: 'مقالات', icon: 'article' },
  { key: 'categories', to: routes.categories, label: 'دسته‌بندی‌ها', icon: 'category' },
  { key: 'authors', to: routes.authors, label: 'نویسندگان', icon: 'group' },
  { key: 'issues', to: routes.issues, label: 'شماره‌های مجله', icon: 'auto_stories' },
]
