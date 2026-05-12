import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Home from './components/Home'
import WebFooter from './components/WebFooter'

import "./index.css";
import Blog from './components/Blog'
import PopularCourses from './components/PopularCourses'
import Stockmarketcourses from './components/Stockmarketcourses'
import Membership from './components/Membership'
import Hindicources from './components/Hindicources'
import Login from './components/Login'

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Details from './components/Details'
import Profile from './components/Profile'
import Checkout from './components/Checkout'
import AboutUs from './components/AboutUs'
import TermsOfUse from './components/TermsOfUse'
import PrivacyPolicy from './components/PrivacyPolicy'
import FAQs from './components/FAQs'
import ContactUs from './components/ContactUs'
import RefundPolicy from './components/RefundPolicy'
import ViewallCources from './components/ViewallCources'
import Coursedetails from './components/Coursedetails'
import Mocktest from './components/Mocktest'
import BlogDetails from './components/BlogDetails'
import ProtectedRoute from './components/ProtectedRoute'
import PublicRoute from './components/PublicRoute'
import VideoComponent from './components/VideoComponent'

const App = () => {
  return (
    <div
      className="containerBody is-wrapper clearfix"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Header />
     
      <ToastContainer
        position="top-center"

      />
      <div style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blogdetails" element={<BlogDetails />} />



          <Route path="/popularCourses" element={<PopularCourses />} />
          <Route path="/Stockmarketcourses" element={<Stockmarketcourses />} />

          <Route path="/viewlist" element={<ViewallCources />} />
          <Route path="/videotour" element={<VideoComponent  />} />




          <Route path='/details' element={<Details />} />

          <Route path='/Membership' element={<Membership />} />
          <Route path='/hindicources' element={<Hindicources />} />

          <Route path='/aboutus' element={<AboutUs />} />
          <Route path='/coursedetails' element={<Coursedetails />} />
          <Route path='/mocktests' element={<Mocktest />} />




          <Route path='/termsofuse' element={<TermsOfUse />} />
          <Route path='/privacypolicy' element={<PrivacyPolicy />} />
          <Route path='/faqs' element={<FAQs />} />
          <Route path='/contactus' element={<ContactUs />} />
          <Route path='/refundpolicy' element={<RefundPolicy />} />







          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          <Route
            path="/checkout"
            element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            }
          />


          <Route
            path="/login"
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            }
          />





        </Routes>
      </div>
      <WebFooter />
    </div>
  )
}

export default App
