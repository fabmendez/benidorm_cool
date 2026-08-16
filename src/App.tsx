import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import AppShell from '@/components/AppShell'
import Home from '@/pages/Home'
import NotFound from '@/pages/NotFound'
import PlacesIndex from '@/pages/places/PlacesIndex'
import PlaceDetail from '@/pages/places/PlaceDetail'
import ServicesIndex from '@/pages/services/ServicesIndex'
import ServiceDetail from '@/pages/services/ServiceDetail'
import StayIndex from '@/pages/stay/StayIndex'
import StayDetail from '@/pages/stay/StayDetail'
import GuidesIndex from '@/pages/guides/GuidesIndex'
import GuideDetail from '@/pages/guides/GuideDetail'
import Community from '@/pages/community/Community'

export default function App() {
  return (
    <Router>
      <AppShell>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/places" element={<PlacesIndex />} />
          <Route path="/places/:slug" element={<PlaceDetail />} />

          <Route path="/services" element={<ServicesIndex />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />

          <Route path="/stay" element={<StayIndex />} />
          <Route path="/stay/:slug" element={<StayDetail />} />

          <Route path="/guides" element={<GuidesIndex />} />
          <Route path="/guides/:slug" element={<GuideDetail />} />

          <Route path="/community" element={<Community />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </AppShell>
    </Router>
  )
}
