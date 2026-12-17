import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider } from './contexts/ThemeContext'
import { LanguageProvider } from './contexts/LanguageContext'
import { ProgressProvider } from './contexts/ProgressContext'
import { Layout } from './components/layout/Layout'
import { HomePage } from './pages/HomePage'
import { RoadmapPage } from './pages/RoadmapPage'
import { LessonPage } from './pages/LessonPage'
import { ChecklistPage } from './pages/ChecklistPage'
import { GlossaryPage } from './pages/GlossaryPage'

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <ProgressProvider>
          <BrowserRouter>
            <Routes>
              <Route element={<Layout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/roadmap" element={<RoadmapPage />} />
                <Route path="/roadmap/:stageId/:stepId" element={<LessonPage />} />
                <Route path="/checklist" element={<ChecklistPage />} />
                <Route path="/glossary" element={<GlossaryPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </ProgressProvider>
      </LanguageProvider>
    </ThemeProvider>
  )
}
