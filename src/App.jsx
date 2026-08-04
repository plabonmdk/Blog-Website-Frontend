import './App.css'

import{BrowserRouter, Routes , Route} from 'react-router-dom'
import Home from './pages/Home'
import Post from './pages/Post'
import Login from './pages/Login'
import Register from './pages/Register'
import Profile from './pages/Profile'
import UserLayout from './layouts/UserLayout'
import AdminLayout from './layouts/AdminLayout'
import Dashboard from './Admin/Dashboard'
import AddPost from './Admin/AddPost'
import AllPost from './Admin/AllPost'
import User from './Admin/User'
import UpdatePost from './Admin/UpdatePost'
import ForgotPassword from './pages/ForgotPassword.jsx'



function App() {


  return (
    <>
     <BrowserRouter>
     <Routes>
      <Route path='/' element={<UserLayout></UserLayout>}>
      <Route index element={<Home/>}/>
      <Route path='post/:id' element={<Post/>}/>
      <Route path='profile' element={<Profile/>}/>
      </Route>
      <Route path='/dashboard' element={<AdminLayout/>}>
      <Route index element={<Dashboard/>}/>
      <Route path='addPost' element={<AddPost/>}/>
      <Route path='allPost' element={<AllPost/>}/>
      <Route path='updatepost/:id' element={<UpdatePost/>}/>
      <Route path='user' element={<User/>}/>
      
      </Route>
      
      <Route path='/login' element={<Login/>}/>
      <Route path='/forgot-password' element={<ForgotPassword/>}/>
      <Route path='/register' element={<Register/>}/>
      

      
     </Routes>
     </BrowserRouter>
    </>
  )
}

export default App
