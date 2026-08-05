import { useState } from 'react'
import './App.css'
import { Navigate, Route, Routes } from 'react-router-dom'

import Login from "./pages/Login_Signup Page/Login.jsx"
import Signup from "./pages/Login_Signup Page/signup.jsx"

import Home from "./pages/Home Page/Home.jsx"

import RefreshHandler from "./RefreshHandler";

import User_Management_Panel from "./pages/User Management Page/User_Management_Page.jsx";
import User_profile from "./pages/User Profile/User_profile.jsx";
import Analytics_Dashboard from './pages/Analytics Page/Analytics_Dashboard.jsx'
import Settings from './pages/Settings Page/Settings.jsx'
import Join_Workout from './pages/Join_workout/join_workout.jsx'
import PushupCounter from "./pages/AI Workout/exercises/PushupCounter";



function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  const PrivateRoute = ({ element }) => {
    return isAuthenticated ? element : <Navigate to="/login" />
  }
  return (
    <div className='app'>
      <RefreshHandler setIsAuthenticated={setIsAuthenticated} />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/" element={<Navigate to="/login" />} />

        <Route path="/home" element={<PrivateRoute element={<Home />} />} />

        <Route path='/join_workout' element={<PrivateRoute element={<Join_Workout />} />} />

        <Route path='/dashboard' element={<PrivateRoute element={<User_Management_Panel />} />} />

        <Route path='/user_profile' element={<PrivateRoute element={<User_profile />} />} />

        <Route path='/Analytics_Dashboard' element={<PrivateRoute element={<Analytics_Dashboard />} />} />

        <Route path='/settings' element={<PrivateRoute element={<Settings />} />} />



        {/* Pushup Counter Route */}
        <Route path="/pushup_counter" element={<PrivateRoute element={<PushupCounter />} />} />

      </Routes>
    </div>
  )
}

export default App;
