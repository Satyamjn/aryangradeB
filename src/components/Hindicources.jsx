import React, { useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { FaStar } from "react-icons/fa";
import { useTranslation } from "react-i18next";

const courses = [
  {
    id: 1,
    title: "Pro Investor Membership ",
    subtitle: "(For Android & iOS)",
    instructor: "CA Rama",
    rating: 5.0,
    reviews: 9,
    price: 4799,
    oldPrice: 5299,
    image:
      "https://images.unsplash.com/photo-1559526324-593bc073d938?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    title: "Pro Investor (For Android)",
    subtitle: "(For Android & iOS)",
    instructor: "Tony Stark",
    rating: 4.9,
    reviews: 19,
    price: 2299,
    oldPrice: 2499,
    image:
      "https://images.unsplash.com/photo-1523287562758-66c7fc58967f?auto=format&fit=crop&w=800&q=80",
  },
];

const Hindicources = () => {
  const { t, i18n } = useTranslation();

  // ✅ Sirf is route par Hindi
  useEffect(() => {
    i18n.changeLanguage("hi");
    return () => i18n.changeLanguage("en");
  }, []);

  return (
    <div className="container py-5">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="fw-bold">{t("hindi_courses")}</h3>
        <a href="#" className="text-decoration-none fw-semibold">
          {t("view_all")}
        </a>
      </div>

      <hr />

      <Swiper
        modules={[Navigation]}
        navigation
        spaceBetween={20}
        breakpoints={{
          320: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          992: { slidesPerView: 4 },
        }}
      >
        {courses.map((course) => (
          <SwiperSlide key={course.id}>
            <div className="card h-100 shadow-sm">
              <img
                src={course.image}
                alt={course.title}
                className="card-img-top"
                style={{ height: "180px", objectFit: "cover" }}
              />

              <div className="card-body d-flex flex-column">
                {/* ❗ Title intentionally English (API data) */}
                <h6 className="fw-bold">{course.title}</h6>
                <small className="text-muted">{course.subtitle}</small>

                <div className="d-flex align-items-center mt-2">
                  <FaStar className="text-warning me-1" />
                  <span>{course.rating}</span>
                  <small className="text-muted ms-1">
                    ({course.reviews} {t("ratings")})
                  </small>
                </div>

                <small className="text-muted">{course.instructor}</small>

                <div className="mt-2">
                  <span className="fw-bold text-primary">
                    ₹{course.price.toLocaleString()}
                  </span>{" "}
                  <small className="text-muted text-decoration-line-through">
                    ₹{course.oldPrice.toLocaleString()}
                  </small>
                </div>

                {/* ✅ TRANSLATED BUTTON */}
                <button className="btn btn-dark btn-sm mt-auto">
                  {t("buy_now")}
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Hindicources;
