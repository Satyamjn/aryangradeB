import axios from 'axios';
import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';

const Blog = () => {
    // =========================
    const BASE_URL = "http://157.66.191.24:3031/api/website";
    const IMAGE_BASE = "http://157.66.191.24:3031/uploads/"

    // State Management
    const [allBlogData, setAllBlogData] = useState([]);
    const [filteredBlogData, setFilteredBlogData] = useState([]);
    const [categoryData, setCategoryData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeCategory, setActiveCategory] = useState('');
    const [searchTerm, setSearchTerm] = useState("");
    const [searchResults, setSearchResults] = useState([]);
    const [error, setError] = useState(null);
    const navigate = useNavigate();
    const [selectedId, setSelectedId] = useState(null);
    // Fetch categories on component mount
    useEffect(() => {
        fetchCategories();
        window.scrollTo(0, 0);
    }, []);
    const getShortContent = (html, wordLimit = 50) => {
        if (!html) return "";

        const text = html.replace(/<[^>]+>/g, ""); // remove HTML
        const words = text.split(" ");

        if (words.length <= wordLimit) return text;

        return words.slice(0, wordLimit).join(" ") + "...";
    };

    // Memoized category name getter
    const getCategoryName = useCallback((id) => {
        const cat = categoryData.find((c) => c._id === id);
        return cat ? cat.blogCategoryName : "General";
    }, [categoryData]);

    // Fetch blogs with error handling
    const fetchBlogs = async (categoryId) => {
        try {
            setLoading(true);
            setError(null);

            const res = await axios.post(`${BASE_URL}/getBlogs`, {
                blogCategoryId: categoryId,
            });

            if (res.data.success) {
                // 🔹 BLOGS FORMAT
                const blogs = res.data.data.map((item) => ({
                    _id: item._id,
                    title: item.title,
                    content: item.description,
                    mainImage: `${IMAGE_BASE}${item.blog_image}`,
                    createdAt: item.createdAt,
                    blogCategoryId: item.blogCategoryId, // 👈 ID hi rakho (IMPORTANT)
                    author: "Admin",
                    readTime: "5 min read",
                    views: Math.floor(Math.random() * 3000),
                }));

                // 🔹 BLOG STATES
                setAllBlogData(blogs);
                setFilteredBlogData(blogs);

              
            }
        } catch (error) {
            console.error("Blog API Error", error);
            setError("Failed to load blogs. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    // Fetch categories with error handling
    const fetchCategories = async () => {
        try {
            setLoading(true);
            setError(null);

            const res = await axios.get(`${BASE_URL}/getBlogCategories`);

            if (res.data.success) {
               const formattedCategories = res.data.data.map((cat) => ({
  _id: cat._id,
  blogCategoryName: cat.categoryName,
  icon: "fas fa-book",
  count: cat.blogCount || 0, // ✅ API se direct
}));


                setCategoryData(formattedCategories);

                if (formattedCategories.length > 0) {
                    const firstCategoryId = formattedCategories[0]._id;
                    setActiveCategory(firstCategoryId);
                    fetchBlogs(firstCategoryId);
                }
            }
        } catch (error) {
            console.error("Category API Error", error);
            setError("Failed to load categories. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    // Category filter handler
    const handleCategoryFilter = useCallback((categoryId) => {
        setActiveCategory(categoryId);
        fetchBlogs(categoryId);
        setSearchTerm("");
        setSearchResults([]);
    }, []);

    // Check if content is long for "View More" button
    const isContentLong = useCallback((html, limit = 50) => {
        if (!html) return false;
        const text = html.replace(/<[^>]+>/g, "");
        return text.length > limit;
    }, []);

    // Search handler with debounce-like behavior
    const handleSearchChange = useCallback((e) => {
        const value = e.target.value;
        setSearchTerm(value);

        if (value.trim() === "") {
            setSearchResults([]);
            return;
        }

        const filtered = allBlogData
            .filter((blog) =>
                blog?.title?.toLowerCase()?.includes(value.toLowerCase()) ||
                blog?.content?.toLowerCase()?.includes(value.toLowerCase()) ||
                blog?.blogCategoryId?.blogCategoryName?.toLowerCase()?.includes(value.toLowerCase())
            )
            .slice(0, 5);

        setSearchResults(filtered);
    }, [allBlogData]);

    // Featured blogs (first 4)
    const featuredBlogs = useMemo(() =>
        filteredBlogData.slice(0, 4),
        [filteredBlogData]
    );
    const handleBlogClick = (id) => {
        setSelectedId(id);

        navigate("/blogdetails", {
            state: {
                blogId: id
            }
        });
    };
    // Featured swiper settings
    const featuredSwiperSettings = useMemo(() => ({
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
        },
        pagination: {
            clickable: true,
            dynamicBullets: true,
            renderBullet: function (index, className) {
                return `<span class="${className}" style="background:#4A90E2;"></span>`;
            }
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        modules: [Navigation, Pagination, Autoplay],
        className: "featured-blog-swiper",
        grabCursor: true,
    }), []);

    // Loading state
    if (loading) {
        return (
            <div className="container-fluid min-vh-100 d-flex justify-content-center align-items-center">
                <div className="text-center">
                    <div className="spinner-border text-primary" style={{ width: '3rem', height: '3rem' }} role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                    <p className="mt-3 text-muted fw-semibold">Loading Knowledge Hub...</p>
                </div>
            </div>
        );
    }

    return (
        <>
            {/* Main Content */}
            <div className="container-fluid py-5">
                <div className="container">
                    <div className="row g-4">
                        {/* Left Sidebar - Categories */}
                        <div className="col-lg-3" style={{ zIndex: "0" }}>
                            <div className="sticky-top" style={{ top: '20px' }}>
                                {/* Categories Card */}
                                <div className="card border-0 shadow-sm mb-4" style={{ borderLeft: '5px solid #4A90E2' }}>
                                    <div className="card-header bg-white border-0 py-3">
                                        <h5 className="mb-0 fw-bold">
                                            <i className="fas fa-book-open me-2 text-primary"></i>
                                            Blog Categories
                                        </h5>
                                    </div>
                                    <div className="card-body p-0">
                                        {categoryData.length === 0 ? (
                                            <div className="text-center py-4">
                                                <p className="text-muted">No categories available</p>
                                            </div>
                                        ) : (
                                            <div className="list-group list-group-flush">
                                                {categoryData.map((category) => (
                                                    <button
                                                        key={category._id}
                                                        onClick={() => handleCategoryFilter(category._id)}
                                                        className={`list-group-item list-group-item-action border-0 py-3 px-4 d-flex justify-content-between align-items-center ${activeCategory === category._id ? 'active bg-primary' : ''}`}
                                                        style={{
                                                            transition: 'all 0.3s ease',
                                                            borderLeft: activeCategory === category._id ? '4px solid #4A90E2' : '4px solid transparent',
                                                            cursor: 'pointer'
                                                        }}
                                                    >
                                                        <div className="d-flex align-items-center">
                                                            <i className={`${category.icon} me-3 ${activeCategory === category._id ? 'text-white' : 'text-primary'}`}></i>
                                                            <span className={`fw-semibold ${activeCategory === category._id ? 'text-white' : 'text-dark'}`}>
                                                                {category.blogCategoryName}
                                                            </span>
                                                        </div>
                                                        <span className={`badge ${activeCategory === category._id ? 'bg-white text-primary' : 'bg-light text-dark'}`}>
                                                            {category.count}
                                                        </span>
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Error Display */}
                                {error && (
                                    <div className="alert alert-danger alert-dismissible fade show" role="alert">
                                        {error}
                                        <button type="button" className="btn-close" onClick={() => setError(null)}></button>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Main Content Area */}
                        <div className="col-lg-9">
                            {/* Search Bar with Results */}
                            <div className="row mb-4">
                                <div className="col-12">
                                    <div className="card border-0 shadow-sm position-relative">
                                        <div className="card-body p-2">
                                            <div className="input-group">
                                                <span className="input-group-text bg-white border-0">
                                                    <i className="fas fa-search"></i>
                                                </span>
                                                <input
                                                    type="text"
                                                    className="form-control ps-1 py-1 border-0 shadow-none"
                                                    placeholder="Search learning topics, study methods, or authors..."
                                                    value={searchTerm}
                                                    onChange={handleSearchChange}
                                                    style={{
                                                        fontSize: "14px",
                                                        outline: "none",
                                                        boxShadow: "none"
                                                    }}
                                                />
                                                {searchTerm && (
                                                    <button
                                                        className="btn btn-outline-secondary border-0"
                                                        onClick={() => {
                                                            setSearchTerm("");
                                                            setSearchResults([]);
                                                        }}
                                                    >
                                                        <i className="fas fa-times"></i>
                                                    </button>
                                                )}
                                            </div>
                                        </div>

                                        {/* Search Results Dropdown */}
                                        {searchResults.length > 0 && (
                                            <div className="position-absolute top-100 start-0 end-0 mt-1 z-3">
                                                <div className="card border-0 shadow-lg">
                                                    <div className="card-body p-0">
                                                        {searchResults.map((result) => (
                                                            <Link
                                                                key={result._id}
                                                                to={`/blog/${result._id}`}
                                                                className="d-block p-3 border-bottom text-decoration-none"
                                                                style={{ transition: 'all 0.2s' }}
                                                                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f8f9fa'}
                                                                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'white'}
                                                            >
                                                                <div className="d-flex align-items-start">
                                                                    <div className="flex-grow-1">
                                                                        <h6 className="mb-1 text-dark fw-semibold">{result.title}</h6>
                                                                        <small className="text-muted">
                                                                            {result.blogCategoryId?.blogCategoryName} •
                                                                            <i className="fas fa-clock ms-2 me-1"></i>
                                                                            {result.readTime}
                                                                        </small>
                                                                    </div>
                                                                    <i className="fas fa-chevron-right text-muted ms-2 mt-1"></i>
                                                                </div>
                                                            </Link>
                                                        ))}
                                                        <div className="p-2 text-center bg-light">
                                                            <small className="text-muted">
                                                                {searchResults.length} result{searchResults.length !== 1 ? 's' : ''} found
                                                            </small>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Featured Blogs Slider */}
                            <div className="row mb-5">
                                <div className="col-12">
                                    {filteredBlogData.length === 0 ? (
                                        <div className="card border-0 shadow-sm text-center py-5">
                                            <i className="fas fa-book-open fa-3x text-muted mb-3"></i>
                                            <h5 className="text-muted">No blogs found in this category</h5>
                                            <p className="text-muted mb-0">Check back later for new content</p>
                                        </div>
                                    ) : featuredBlogs.length > 0 && (
                                        <>
                                            <div className="d-flex justify-content-between align-items-center mb-3">
                                                <h4 className="fw-bold mb-0">
                                                    <i className="fas fa-star me-2 text-warning"></i>
                                                    Featured Blogs
                                                </h4>
                                                <small className="text-muted">
                                                    {featuredBlogs.length} featured article{featuredBlogs.length !== 1 ? 's' : ''}
                                                </small>
                                            </div>
                                            <Swiper {...featuredSwiperSettings}>
                                                {featuredBlogs.map((blog) => (
                                                    <SwiperSlide key={blog._id}>
                                                        <div
                                                            className="card border-0 shadow-lg overflow-hidden h-100"
                                                            style={{ borderLeft: "5px solid #4A90E2" }}
                                                        >
                                                            <div className="row g-0 h-100">
                                                                {/* LEFT IMAGE */}
                                                                <div className="col-md-6">
                                                                    <div className="position-relative h-100">
                                                                        <img
                                                                            src={blog.mainImage || "/no-image.png"}
                                                                            alt={blog.title}
                                                                            className="w-100 h-100"
                                                                            style={{ objectFit: "cover" }}
                                                                            onError={(e) => {
                                                                                e.target.src = "/no-image.png";
                                                                                e.target.alt = "Image not available";
                                                                            }}
                                                                        />
                                                                        <span className="badge bg-primary position-absolute top-0 start-0 m-3 px-3 py-2 shadow-sm">
                                                                            <i className="fas fa-award me-1"></i> Featured
                                                                        </span>
                                                                      
                                                                    </div>
                                                                </div>

                                                                {/* RIGHT CONTENT */}
                                                                <div className="col-md-6">
                                                                    <div className="p-4 h-100 d-flex flex-column">
                                                                        {/* Category */}
                                                                        <span className="badge bg-light text-dark mb-2 align-self-start">
                                                                            <i className="fas fa-bookmark me-1"></i>
                                                                            {blog.blogCategoryId?.blogCategoryName || "General"}
                                                                        </span>

                                                                        {/* Title */}
                                                                        <h4
                                                                            className="fw-bold text-dark mb-2"
                                                                            style={{ cursor: "pointer" }}
                                                                            onClick={() => handleBlogClick(blog._id)}
                                                                        >
                                                                            {blog.title}
                                                                        </h4>


                                                                        {/* Content Preview */}
                                                                        <div className="text-muted mb-3" style={{ fontSize: "14px", lineHeight: "1.6" }}>
                                                                            {getShortContent(blog.content, 50)}
                                                                        </div>


                                                                        <div className="d-flex justify-content-between align-items-center mt-3 pt-3 border-top">


                                                                            {isContentLong(blog.content, 50) && (
                                                                                <span
                                                                                    onClick={() => handleBlogClick(blog._id)}
                                                                                    className="text-primary fw-semibold d-flex align-items-center"
                                                                                    style={{ cursor: "pointer" }}
                                                                                >
                                                                                    Read More <i className="fas fa-arrow-right ms-2"></i>
                                                                                </span>

                                                                            )}

                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </SwiperSlide>
                                                ))}
                                            </Swiper>
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Custom Styles */}
            <style jsx>{`
                .bg-gradient-primary {
                    background: linear-gradient(135deg, #4A90E2 0%, #9013FE 100%);
                }
                
                .card {
                    transition: transform 0.3s ease, box-shadow 0.3s ease;
                }
                
                .card:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 10px 30px rgba(74, 144, 226, 0.2) !important;
                }
                
                .featured-blog-swiper .swiper-pagination-bullet {
                    background: #4A90E2;
                    width: 12px;
                    height: 12px;
                    opacity: 0.5;
                }
                
                .featured-blog-swiper .swiper-pagination-bullet-active {
                    opacity: 1;
                    transform: scale(1.2);
                }
                
                .blog-grid-swiper .swiper-pagination {
                    position: relative;
                    margin-top: 30px;
                }
                
                .blog-grid-swiper .swiper-pagination-bullet {
                    background: #4A90E2;
                    width: 10px;
                    height: 10px;
                }
                
                .list-group-item.active {
                    background: linear-gradient(135deg, #4A90E2 0%, #9013FE 100%);
                    border-color: #4A90E2;
                    color: white;
                }
                
                .btn-primary {
                    background: linear-gradient(135deg, #4A90E2 0%, #9013FE 100%);
                    border: none;
                    color: white;
                    font-weight: 600;
                }
                
                .btn-primary:hover {
                    background: linear-gradient(135deg, #3A80D2 0%, #8003EE 100%);
                    color: white;
                    transform: translateY(-2px);
                    box-shadow: 0 5px 15px rgba(74, 144, 226, 0.3);
                }
                
                .btn-outline-primary {
                    border-color: #4A90E2;
                    color: #4A90E2;
                }
                
                .btn-outline-primary:hover {
                    background: linear-gradient(135deg, #4A90E2 0%, #9013FE 100%);
                    border-color: #4A90E2;
                    color: white;
                }
                
                .page-item.active .page-link {
                    background: linear-gradient(135deg, #4A90E2 0%, #9013FE 100%);
                    border-color: #4A90E2;
                }
                
                .badge.bg-primary {
                    background: linear-gradient(135deg, #4A90E2 0%, #9013FE 100%) !important;
                }
                
                .text-primary {
                    color: #4A90E2 !important;
                }
                
                /* Search results dropdown */
                .search-result-dropdown {
                    max-height: 300px;
                    overflow-y: auto;
                }
                
                .search-result-dropdown::-webkit-scrollbar {
                    width: 6px;
                }
                
                .search-result-dropdown::-webkit-scrollbar-track {
                    background: #f1f1f1;
                    border-radius: 3px;
                }
                
                .search-result-dropdown::-webkit-scrollbar-thumb {
                    background: #4A90E2;
                    border-radius: 3px;
                }
                
                @media (max-width: 768px) {
                    .display-4 {
                        font-size: 2.5rem;
                    }
                    
                    .card-img-top {
                        height: 180px !important;
                    }
                    
                    .featured-blog-swiper .swiper-slide {
                        height: auto !important;
                    }
                    
                    .featured-blog-swiper .row > div {
                        height: auto !important;
                    }
                }
                
                /* Smooth animations */
                .list-group-item {
                    transition: all 0.3s ease;
                }
                
                .list-group-item:hover:not(.active) {
                    background-color: rgba(74, 144, 226, 0.1);
                    border-left-color: #4A90E2 !important;
                    padding-left: 20px !important;
                }
                
                /* Button hover effects */
                .btn {
                    transition: all 0.3s ease;
                }
                
                /* Image error handling */
                .card-img-top {
                    background: linear-gradient(45deg, #f5f7fa 0%, #c3cfe2 100%);
                }
                
                /* Swiper customizations */
                .swiper-button-next,
                .swiper-button-prev {
                    color: #4A90E2;
                    background: rgba(255, 255, 255, 0.9);
                    width: 40px;
                    height: 40px;
                    border-radius: 50%;
                    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
                }
                
                .swiper-button-next:after,
                .swiper-button-prev:after {
                    font-size: 20px;
                }
            `}</style>
        </>
    );
};

export default Blog;