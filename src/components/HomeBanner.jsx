// import React, { useEffect, useState } from "react";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay, Pagination } from "swiper/modules";
// import "swiper/css";
// import "swiper/css/pagination";

// const banners = [
//   { img: "/assets/image.png" },
//   { img: "/assets/ban3.png" },
//   { img: "/assets/ban1.png" },
// ];

// const HomeBanner = () => {
//   const getBannerHeight = () => {
//     const width = window.innerWidth;
//     if (width <= 480) return "260px";   // 📱 Mobile
//     if (width <= 768) return "360px";   // 📲 Tablet
//     return "660px";                     // 🖥 Desktop
//   };

//   const [bannerHeight, setBannerHeight] = useState(getBannerHeight());

//   useEffect(() => {
//     const handleResize = () => setBannerHeight(getBannerHeight());
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   return (
//     <div className="bootstrap-styles">
//       <Swiper
//         modules={[Autoplay, Pagination]}
//         slidesPerView={1}
//         loop
//         autoplay={{ delay: 4000, disableOnInteraction: false }}
//         pagination={{
//           clickable: true,
//         }}
//       >
//         {banners.map((item, i) => (
//           <SwiperSlide key={i}>
//             <img
//               src={item.img}
//               alt=""
//               style={{
//                 width: "100%",
//                 height: bannerHeight,
//                 objectFit: "cover",
//                 display: "block",
//               }}
//             />
//           </SwiperSlide>
//         ))}
//       </Swiper>
//     </div>
//   );
// };

// export default HomeBanner;


import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import axios from "axios";
import "swiper/css";
import "swiper/css/pagination";

const HomeBanner = () => {
  const getBannerHeight = () => {
    const width = window.innerWidth;
    if (width <= 480) return "260px";   // 📱 Mobile
    if (width <= 768) return "360px";   // 📲 Tablet
    return "660px";                     // 🖥 Desktop
  };

  const [bannerHeight, setBannerHeight] = useState(getBannerHeight());
  const [banners, setBanners] = useState([]);

  // 🔹 Handle resize
  useEffect(() => {
    const handleResize = () => setBannerHeight(getBannerHeight());
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // 🔹 API CALL (ONLY ADDITION)
  useEffect(() => {
    const fetchBanners = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_BASE_URL}getBanner`
        );

        if (res.data.success) {
          setBanners(res.data.banners);
        }
      } catch (error) {
        console.error("Banner API Error:", error);
      }
    };

    fetchBanners();
  }, []);

  return (
    <div className="bootstrap-styles">
      <Swiper
        modules={[Autoplay, Pagination]}
        slidesPerView={1}
        loop
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
      >
        {banners.map((item, i) => (
          <SwiperSlide key={item._id || i}>
            <img
              src={`http://157.66.191.24:3031/uploads/${item.imageUrl}`}
              alt="banner"
              style={{
                width: "100%",
                height: bannerHeight,
                objectFit: "cover",
                display: "block",
              }}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default HomeBanner;
