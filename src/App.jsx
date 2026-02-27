import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import Form from './pages/Form'
import History from './pages/History'
import Landingpage from './pages/Landingpage'
import Pnf from './pages/pnf'
import Resume from './pages/Resume'
import {Route,Routes} from 'react-router-dom'


function App() {

  return (
    <>
    <Header/>
    <Routes>
      <Route path='' element={<Landingpage/>}/>
      <Route path='resume' element={<Resume/>}/>
      <Route path='form' element={<Form/>}/>
      <Route path='history' element={<History/>}/>
      <Route path='/*' element={<Pnf/>}/>

      
    </Routes>
    <Footer/>

    </>
  )
}

export default App
