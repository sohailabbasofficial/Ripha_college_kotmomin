import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import PrincipalMessage from './pages/PrincipalMessage'
import Admissions from './pages/Admissions'
import Programs from './pages/Programs'
import Departments from './pages/Departments'
import Faculty from './pages/Faculty'
import StudentPortal from './pages/StudentPortal'
import Library from './pages/Library'
import Classrooms from './pages/Classrooms'
import ComputerLabs from './pages/ComputerLabs'
import BioLab from './pages/BioLab'
import Cafeteria from './pages/Cafeteria'
import Sports from './pages/Sports'
import Events from './pages/Events'
import CampusTour from './pages/CampusTour'
import Contact from './pages/Contact'
import WebsiteDesigners from './pages/WebsiteDesigners'
import NotFound from './pages/NotFound'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="principal-message" element={<PrincipalMessage />} />
        <Route path="admissions" element={<Admissions />} />
        <Route path="programs" element={<Programs />} />
        <Route path="departments" element={<Departments />} />
        <Route path="faculty" element={<Faculty />} />
        <Route path="student-portal" element={<StudentPortal />} />
        <Route path="library" element={<Library />} />
        <Route path="classrooms" element={<Classrooms />} />
        <Route path="computer-labs" element={<ComputerLabs />} />
        <Route path="bio-lab" element={<BioLab />} />
        <Route path="cafeteria" element={<Cafeteria />} />
        <Route path="sports" element={<Sports />} />
        <Route path="events" element={<Events />} />
        <Route path="campus-tour" element={<CampusTour />} />
        <Route path="contact" element={<Contact />} />
        <Route path="designers" element={<WebsiteDesigners />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
