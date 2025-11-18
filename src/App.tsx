import { Route, Routes } from 'react-router-dom'
import CategoryPage from './pages/CategoryPage'
import HomePage from './pages/HomePage'
import RecipeDetailPage from './pages/RecipeDetailPage'
import Navbar from './components/Navbar'

import './App.css'
import FavoritesPage from './pages/FavoritesPage'


function App() {

  return (
    <>
      <h1>Recipe Discovery App</h1>
      <Navbar />
      

      <Routes>
        <Route path='/' element={<HomePage />}  />
        <Route path='/category/:categoryName' element={<CategoryPage />}  />
        <Route path='/recipe/:idMeal' element={<RecipeDetailPage />}  />
        <Route path="/favorites" element={<FavoritesPage />} />
      </Routes>
    </>
  )
}

export default App;
