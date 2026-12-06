import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from './layouts/AppLayout'
import { ArticleDetailPage } from './pages/ArticleDetailPage'
import { ArticlesEmptyPage } from './pages/ArticlesEmptyPage'
import { ArticlesPage } from './pages/ArticlesPage'
import { AuthorProfilePage } from './pages/AuthorProfilePage'
import { AuthorsPage } from './pages/AuthorsPage'
import { CategoriesPage } from './pages/CategoriesPage'
import { CategoryTechnologyPage } from './pages/CategoryTechnologyPage'
import { HomePage } from './pages/HomePage'
import { IssueDetailPage } from './pages/IssueDetailPage'
import { IssueReaderPage } from './pages/IssueReaderPage'
import { IssuesPage } from './pages/IssuesPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { SearchPage } from './pages/SearchPage'
import { SearchResultsPage } from './pages/SearchResultsPage'

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<HomePage />} />
          <Route path="articles" element={<ArticlesPage />} />
          <Route path="articles/empty" element={<ArticlesEmptyPage />} />
          <Route path="articles/tehran-urban-space" element={<ArticleDetailPage />} />
          <Route path="categories" element={<CategoriesPage />} />
          <Route path="categories/technology" element={<CategoryTechnologyPage />} />
          <Route path="authors" element={<AuthorsPage />} />
          <Route path="authors/mahsa-rezaei" element={<AuthorProfilePage />} />
          <Route path="issues" element={<IssuesPage />} />
          <Route path="issues/12" element={<IssueDetailPage />} />
          <Route path="issues/12/read" element={<IssueReaderPage />} />
          <Route path="search" element={<SearchPage />} />
          <Route path="search/results" element={<SearchResultsPage />} />
          <Route path="404" element={<NotFoundPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
        <Route path="home" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
