import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { LeftSidebar, BottomNavigation, ScrollToTop } from './components/layout'
import HomePage from './pages/HomePage'
import TrendingPage from './pages/TrendingPage'
import MessagesPage from './pages/MessagesPage'
import NotificationsPage from './pages/NotificationsPage'
import CreatePage from './pages/CreatePage'
import CommentsPage from './pages/CommentsPage'
import ProfilePage from './pages/ProfilePage'
import ExplurgeInPage from './pages/ExplurgeInPage'
import TravelingToPage from './pages/TravelingToPage'
import TagPeoplePage from './pages/TagPeoplePage'
import BucketListPage from './pages/BucketListPage'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="app">
        <LeftSidebar />
        <div className="app-content-wrapper">
          <main className="app-main">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/trending" element={<TrendingPage />} />
              <Route path="/messages" element={<MessagesPage />} />
              <Route path="/notifications" element={<NotificationsPage />} />
              <Route path="/create" element={<CreatePage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/comments/:postId" element={<CommentsPage />} />
              <Route path="/explurge-in" element={<ExplurgeInPage />} />
              <Route path="/traveling-to" element={<TravelingToPage />} />
              <Route path="/tag-people" element={<TagPeoplePage />} />
              <Route path="/bucket-list" element={<BucketListPage />} />
            </Routes>
          </main>
        </div>
        <BottomNavigation />
      </div>
    </BrowserRouter>
  )
}

export default App
