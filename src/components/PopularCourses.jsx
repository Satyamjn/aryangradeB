import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { FaStar, FaApple, FaAndroid } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";

const courses = [
  {
    id: 1,
    title: "Magic of Mutual Funds",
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
    title: "Mastering Money Management",
    subtitle: "(For Android & iOS)",
    instructor: "Tony Stark",
    rating: 4.9,
    reviews: 19,
    price: 2299,
    oldPrice: 2499,
    image:
      "https://images.unsplash.com/photo-1523287562758-66c7fc58967f?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    title: "Basics of Stock Market",
    subtitle: "(For Android & iOS)",
    instructor: "CA Roger",
    rating: 4.9,
    reviews: 47,
    price: 5499,
    oldPrice: 7999,
    image:
      "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 4,
    title: "Complete Beginner Finance",
    subtitle: "3 Courses",
    instructor: "james",
    rating: 5.0,
    reviews: 3,
    price: 11599,
    oldPrice: 15799,
    badge: "Best Seller",
    image:
      "https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?auto=format&fit=crop&w=800&q=80",
  },
];

const PopularCourses = () => {
  const navigate = useNavigate();
  const categories = [
    "All Courses",
    "Beginner",
    "Intermediate",
    "Advanced",
    "Stock Market",
    "Mutual Funds",
    "Personal Finance",
    "Taxation",
  ];
  const [showCategory, setShowCategory] = React.useState(false);
  const [selectedCategory, setSelectedCategory] = React.useState("Category");

  return (
    <div className="container py-5">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <div className="position-relative">
            <button
              className="btn btn-primary btn-sm mb-3 d-flex align-items-center gap-1"
              onClick={() => setShowCategory(!showCategory)}
            >
              {selectedCategory} ▾
            </button>

            {showCategory && (
              <div
                className="position-absolute bg-white shadow-sm"
                style={{
                  width: "200px",
                  maxHeight: "180px",
                  overflowY: "auto",
                  borderRadius: "10px",
                  zIndex: 1000,
                  border: "1px solid #e5e7eb",
                }}
              >
                {categories.map((cat, index) => (
                  <div
                    key={index}
                    onClick={() => {
                      setSelectedCategory(cat);
                      setShowCategory(false);
                    }}
                    style={{
                      padding: "10px 14px",
                      cursor: "pointer",
                      fontSize: "14px",
                      borderBottom: "1px solid #f1f1f1",
                    }}
                    onMouseEnter={(e) =>
                      (e.target.style.background = "#f3f4f6")
                    }
                    onMouseLeave={(e) =>
                      (e.target.style.background = "transparent")
                    }
                  >
                    {cat}
                  </div>
                ))}
              </div>
            )}
          </div>

          <h3 className="fw-bold">Beginner Courses Android & iOS</h3>
        </div>
      <Link
  to="/viewlist"
  className="text-decoration-none fw-semibold"
>
  View All
</Link>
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
              className="card h-100 border-1 shadow-sm "
              onClick={(() => { navigate("/details") })}
              style={{
                transition: "0.3s",
                cursor: "pointer"
              }}
            >
              {/* Image */}
              <div className="position-relative">
                <img
                  src={course.image}
                  alt={course.title}
                  className="card-img-top"
                  style={{ height: "180px", objectFit: "cover" }}
                />
                {course.badge && (
                  <span className="badge bg-warning text-dark position-absolute top-0 end-0 m-2">
                    {course.badge}
                  </span>
                )}
              </div>

              {/* Body */}
              <div className="card-body d-flex flex-column">
                <h6 className="fw-bold mb-1">{course.title}</h6>
                <small className="text-muted">{course.subtitle}</small>

                {/* Rating */}
                <div className="d-flex align-items-center mt-2">
                  <FaStar className="text-warning me-1" />
                  <span className="fw-semibold">{course.rating}</span>
                  <small className="text-muted ms-1">
                    ({course.reviews} ratings)
                  </small>
                </div>

                <small className="text-muted mt-1">
                  {course.instructor}
                </small>

                {/* Price */}
                <div className="mt-2">
                  <span className="fw-bold text-primary me-2">
                    ₹{course.price.toLocaleString()}
                  </span>
                  <small className="text-muted text-decoration-line-through">
                    ₹{course.oldPrice.toLocaleString()}
                  </small>
                </div>



                {/* Button */}
                <button className="btn btn-dark btn-sm mt-auto w-100">
                  BUY NOW
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <hr />
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>

          <h3 className="fw-bold"> Intermediate Courses Android & iOS</h3>
        </div>
       <Link
  to="/viewlist"
  className="text-decoration-none fw-semibold"
>
  View All
</Link>
      </div>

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
              onClick={(() => { navigate("/details") })}

              className="card h-100 border-1 shadow-sm "
              style={{
                transition: "0.3s",
                cursor: "pointer"
              }}
            >
              {/* Image */}
              <div className="position-relative">
                <img
                  src={course.image}
                  alt={course.title}
                  className="card-img-top"
                  style={{ height: "180px", objectFit: "cover" }}
                />
                {course.badge && (
                  <span className="badge bg-warning text-dark position-absolute top-0 end-0 m-2">
                    {course.badge}
                  </span>
                )}
              </div>

              {/* Body */}
              <div className="card-body d-flex flex-column">
                <h6 className="fw-bold mb-1">{course.title}</h6>
                <small className="text-muted">{course.subtitle}</small>

                {/* Rating */}
                <div className="d-flex align-items-center mt-2">
                  <FaStar className="text-warning me-1" />
                  <span className="fw-semibold">{course.rating}</span>
                  <small className="text-muted ms-1">
                    ({course.reviews} ratings)
                  </small>
                </div>

                <small className="text-muted mt-1">
                  {course.instructor}
                </small>

                {/* Price */}
                <div className="mt-2">
                  <span className="fw-bold text-primary me-2">
                    ₹{course.price.toLocaleString()}
                  </span>
                  <small className="text-muted text-decoration-line-through">
                    ₹{course.oldPrice.toLocaleString()}
                  </small>
                </div>



                {/* Button */}
                <button className="btn btn-dark btn-sm mt-auto w-100">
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

export default PopularCourses;
