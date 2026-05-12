import React, { useRef, useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import "swiper/css";
import "swiper/css/pagination";

const Featured = () => {
  const swiperRef = useRef(null);
  const navigate = useNavigate();

  const [featuredItems, setFeaturedItems] = useState([]);

  const fetchFeatured = async () => {
    try {
      const res = await axios.get(
        "http://157.66.191.24:3031/api/website/getFeatured"
      );

      const mappedData = (res?.data?.data || []).map((item) => ({
        id: item._id,
        title: item.title,
        desc: item.text,
        src: `http://157.66.191.24:3031/uploads/${item.image}`,
        link: item.link,
      }));

      setFeaturedItems(mappedData);
    } catch (err) {
      console.error("Featured fetch error:", err);
      setFeaturedItems([]);
    }
  };

  useEffect(() => {
    fetchFeatured();
  }, []);

  const swiperSettings = () => ({
    modules: [Autoplay, Pagination],
    autoplay: {
      delay: 4000,
      disableOnInteraction: false,
    },
    loop: true,
    spaceBetween: 24,
    pagination: { clickable: true },
    breakpoints: {
      0: { slidesPerView: 1 },
      768: { slidesPerView: 2 },
      1200: { slidesPerView: 3 },
    },
    onSwiper: (swiper) => (swiperRef.current = swiper),
  });

  return (
    <div className="bg-white py-2">
      <div className="container-fluid px-lg-5">

        <div className="d-flex justify-content-between align-items-center mb-4">
          <h3 className="fw-bold mb-0">Featured In</h3>
        </div>

        {featuredItems.length === 0 ? (
          <p className="text-center text-muted fw-semibold">
            No featured content found
          </p>
        ) : (
          <Swiper {...swiperSettings()}>
            {featuredItems.map((item) => (
              <SwiperSlide key={item.id}>
                <div
                  className="h-100"
                  style={{ cursor: "pointer" }}
                  onClick={() => {
                    item.link
                      ? window.open(item.link, "_blank")
                      : navigate("/blog");
                  }}
                >
                  <img
                    src={item.src}
                    alt=""
                    className="w-100 rounded"
                    style={{ height: "220px", objectFit: "cover" }}
                  />

                  <h5 className="fw-bold mt-3">
                    {item.title.length > 20
                      ? item.title.slice(0, 20) + "..."
                      : item.title}
                  </h5>

                  <p className="text-muted small mb-0">
                    {item.desc.length > 90
                      ? item.desc.slice(0, 90) + "..."
                      : item.desc}
                  </p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        )}

        <div style={{ marginTop: "40px" }}></div>
      </div>
    </div>
  );
};

export default Featured;
