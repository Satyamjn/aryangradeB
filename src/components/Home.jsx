import React from 'react'
import HomeBanner from './HomeBanner'
import VideoCarasol from './VideoCarasol'
import Category from './Category'
import Featured from './Featured'
import ChatBotWidget from './ChatBotWidget'
import FeaturesSection from './FeaturesSection'
import DownloadAppSection from './DownloadAppSection'




const Home = () => {
  return (
    <div>

      <HomeBanner />
      <VideoCarasol />
      <Category />
      <FeaturesSection/>
      <DownloadAppSection/>
      <Featured />
<ChatBotWidget />

    </div>
  )
}

export default Home