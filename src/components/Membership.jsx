
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { FaStar, FaApple, FaAndroid } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const courses = [
  {
    id: 1,
    title: "Pro Investor Membership (For Wifi)",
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
    title: "Pro Investor(For Anroid)",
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

const Membership = () => {
  const navigate=useNavigate()
  return (
    <div className="container py-5">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
         
          <h3 className="fw-bold">Pro-Investor-Membership</h3>
        </div>
        <a href="#" className="text-decoration-none fw-semibold">
          View All
        </a>
      </div>

      <hr />

      {/* Slider */}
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
  <div
    className="card h-100 border-0 shadow-sm membership-card"
                  onClick={(()=>{navigate("/details")})}

    style={{
      borderRadius: "16px",
      overflow: "hidden",
      transition: "all 0.35s ease",
      cursor:"pointer",
      marginBottom:"10px"
    }}
  >
    {/* Image */}
    <div className="position-relative">
      <img
        src={course.image}
        alt={course.title}
        className="w-100"
        style={{
          height: "190px",
          objectFit: "cover",
        }}
      />

      {/* Gradient Badge */}
      <span
        className="position-absolute top-0 start-0 m-3 px-3 py-1 text-white fw-semibold"
        style={{
          background: "linear-gradient(135deg,#ff9800,#ff5722)",
          borderRadius: "20px",
          fontSize: "12px",
        }}
      >
        PRO
      </span>
    </div>

    {/* Body */}
    <div className="card-body d-flex flex-column p-3">
      <h6 className="fw-bold mb-1">{course.title}</h6>
      <small className="text-muted">{course.subtitle}</small>

      {/* Rating */}
      <div className="d-flex align-items-center mt-2">
        <FaStar className="text-warning me-1" />
        <span className="fw-semibold">{course.rating}</span>
        <small className="text-muted ms-1">
          ({course.reviews})
        </small>
      </div>

      <small className="text-muted mt-1">
        By <span className="fw-semibold">{course.instructor}</span>
      </small>

      {/* Price */}
      <div className="mt-3">
        <span
          className="fw-bold fs-5 me-2"
          style={{
            background: "linear-gradient(135deg,#0d6efd,#6610f2)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          ₹{course.price.toLocaleString()}
        </span>
        <small className="text-muted text-decoration-line-through">
          ₹{course.oldPrice.toLocaleString()}
        </small>
      </div>

      {/* Button */}
      <button
        className="btn btn-dark btn-sm mt-auto w-100 fw-semibold"
        style={{
          borderRadius: "10px",
          padding: "10px",
          transition: "0.3s",
        }}
      >
        BUY NOW
      </button>
    </div>
  </div>
</SwiperSlide>

        ))}
      </Swiper>
    </div>
  );
};

export default Membership;
