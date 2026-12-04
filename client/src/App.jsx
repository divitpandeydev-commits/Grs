import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import AdminLogin from './pages/AdminLogin'
import UserRegister from './pages/UserRegister'
import UserLogin from './pages/UserLogin'
import AdminDashboard from './pages/admin/AdminDashboard'
import DashboardHome from './pages/admin/DashboardHome'
import CollegeManagement from './pages/admin/CollegeManagement'
import SessionManagement from './pages/admin/SessionManagement'
import ComplaintTypes from './pages/admin/ComplaintTypes'
import Complaints from './pages/admin/Complaints'
import UserManagement from './pages/admin/UserManagement'
import BlockedUsers from './pages/admin/BlockedUsers'
import DiscussionForum from './pages/admin/DiscussionForum'
import ChangePassword from './pages/admin/ChangePassword'
import UserDashboard from './pages/user/UserDashboard'
import UserDashboardHome from './pages/user/UserDashboardHome'
import AddComplaint from './pages/user/AddComplaint'
import Pending from './pages/user/Pending'
import Closed from './pages/user/Closed'
import UpdateProfile from './pages/user/UpdateProfile'
import MyComplaint from './pages/user/MyComplaint'
import ComplaintDetail from './pages/user/ComplaintDetail'
import UserDiscussionForum from './pages/user/UserDiscussionForum'
import UserChangePassword from './pages/user/UserChangePassword'
import AdminProtected from './pages/admin/AdminProtected'

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home/>}></Route>
          <Route path='/user-login' element={<UserLogin/>}></Route>
          <Route path='/admin-login' element={<AdminLogin/>}></Route>
          <Route path='/user-register' element={<UserRegister/>}></Route>

          {/* admin route start */}

          {/* <Route path='/admin' element={<AdminDashboard/>}>
            <Route index element={<DashboardHome/>} />
            <Route path='college' element={<CollegeManagement/>} />
            <Route path='session' element={<SessionManagement/>} />
            <Route path='complaint-type' element={<ComplaintTypes/>} />
            <Route path='complaints' element={<Complaints/>} />
            <Route path='users' element={<UserManagement/>} />
            <Route path='blocked-users' element={<BlockedUsers/>} />
            <Route path='forum' element={<DiscussionForum/>} />
            <Route path='change-password' element={<ChangePassword/>} />
          </Route> */}


          <Route element={<AdminProtected />}>

  <Route path="/admin" element={<AdminDashboard />}>
    <Route index element={<DashboardHome />} />
    <Route path="college" element={<CollegeManagement />} />
    <Route path="session" element={<SessionManagement />} />
    <Route path="complaint-type" element={<ComplaintTypes />} />
    <Route path="complaints" element={<Complaints />} />
    <Route path="users" element={<UserManagement />} />
    <Route path="blocked-users" element={<BlockedUsers />} />
    <Route path="forum" element={<DiscussionForum />} />
    <Route path="change-password" element={<ChangePassword />} />
  </Route>

</Route>

          {/* admin route end */}
          {/* user route start */}
           <Route path='/user' element={<UserDashboard/>}>
  <Route index element={<UserDashboardHome/>} />
  <Route path='add-complaint' element={<AddComplaint/>} />
  <Route path='my-complaints' element={<MyComplaint/>} />
  <Route path='my-complaints/:id' element={<ComplaintDetail/>} />
  <Route path='pending' element={<Pending/>} />
  <Route path='closed' element={<Closed/>} />
  <Route path='forum' element={<UserDiscussionForum/>} />
  <Route path='update-profile' element={<UpdateProfile/>} />
  <Route path='change-password' element={<UserChangePassword/>} />
</Route>



          {/* user route end */}

        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App