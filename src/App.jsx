import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Routes ,Route} from 'react-router-dom'
import { Signup } from './pages/Signup'
import { Signin } from './pages/Signin'
import {Dashboard} from './pages/Dashboard'
import { SavedPics } from './pages/SavedPics'
import { PicPage } from './pages/PicPage'
import { GenerateCaption } from './pages/GenerateCaption'
import { UpdatePic } from './pages/UpdatePic'

function App() {
  

  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/signup" element={<Signup></Signup>}/>
      <Route path="/signin" element={<Signin></Signin>}/>
      <Route path="/dashboard" element={<Dashboard></Dashboard>}></Route>
      <Route path="/savedpics" element={<SavedPics></SavedPics>}></Route>
      <Route path="/pic-page/:s3Key" element={<PicPage></PicPage>}></Route>
      <Route path="/generate-caption" element={<GenerateCaption></GenerateCaption>}></Route>
      <Route path="/update/:title" element={<UpdatePic></UpdatePic>}></Route>
      
      

    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
