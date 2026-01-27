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

const App = () => {
  return (
    <div
      className="containerBody is-wrapper clearfix"

    >
      <Header />
      {/* 🔥 YE ZAROORI HAI */}
      <ToastContainer
        position="top-center"

      />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/popularCourses" element={<PopularCourses />} />
        <Route path="/Stockmarketcourses" element={<Stockmarketcourses />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/viewlist" element={<ViewallCources />} />




        <Route path='/details' element={<Details />} />

        <Route path='/Membership' element={<Membership />} />
        <Route path='/hindicources' element={<Hindicources />} />
        <Route path='/profile' element={<Profile />} />
        <Route path='/aboutus' element={<AboutUs />} />
        <Route path='/coursedetails' element={<Coursedetails />} />
        <Route path='/mocktests' element={<Mocktest />} />




        <Route path='/termsofuse' element={<TermsOfUse />} />
        <Route path='/privacypolicy' element={<PrivacyPolicy />} />
        <Route path='/faqs' element={<FAQs />} />
        <Route path='/contactus' element={<ContactUs />} />
        <Route path='/refundpolicy' element={<RefundPolicy />} />




        <Route path='/login' element={<Login />} />




      </Routes>
      <WebFooter />
    </div>
  )
}

export default App
