import { MotionConfig } from "framer-motion"
import {
  BrowserRouter as Router,
  Navigate,
  Route,
  Routes,
} from "react-router-dom"
import { FloatingNav } from "@/components/FloatingNav"
import { PortfolioHome } from "@/pages/PortfolioHome"
import { CaseStudy } from "@/pages/CaseStudy"

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <div className="min-h-screen bg-[#050507] text-[#f4f4f6]">
          <FloatingNav />
          <Routes>
            <Route path="/" element={<PortfolioHome />} />
            <Route path="/projects/:slug" element={<CaseStudy />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
    </MotionConfig>
  )
}

export default App
