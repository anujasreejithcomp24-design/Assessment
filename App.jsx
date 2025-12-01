import React from 'react'
import{BrowserRouter as Router,Routes,Route,Link} from 'react-router-dom'
import {Home} from './components/Home'
import Product from './components/Product'
import Addproduct from './components/Addproduct'


const App = () => {
  return (
    <>
    <Router>
      <nav className='bg-gray-800 shadow-lg'>
      <div className='max-w-7x1 mx-auto px-4 sm:px-6 lg:g.px.-g'></div>
      <ul className='flex space-x-6 py-4'>
      <li>
        <Link to ="/" className='text-white hover:text-gray-300'>Home</Link>
      </li>
      <li> 
  
        <Link to="/Products"className= 'text-white hover:text-gray-300'>Products</Link>
      </li>
      <li>
      <Link to="/addproduct"className= 'text-white hover:text-gray-300'>Add Product</Link>
      </li>
       </ul>
      </nav>
      {/* Routes */}
      <Routes> 
        
        <Route path='/' element={<Home/>} />
        <Route path='/products' element={<Product/>} />
        <Route path='/addproduct' element={<Addproduct/>} />
        </Routes>
    </Router>
    </>
    
  )
}

export default App

