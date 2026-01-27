

import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';

const Blog = () => {
    const [AllBlogData, setAllBlogData] = useState([]);
    const [filteredBlogData, setFilteredBlogData] = useState([]);
    const [CategoryData, setAllCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeCategory, setActiveCategory] = useState('all');

    // Education-focused dummy data with attractive images
    const dummyBlogs = [
        {
            _id: '1',
            title: 'The Future of Online Learning in 2024',
            content: '<p>Discover how artificial intelligence, virtual reality, and adaptive learning platforms are revolutionizing online education and making learning more personalized than ever before.</p>',
            mainImage: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            createdAt: new Date().toISOString(),
            blogCategoryId: { blogCategoryName: 'Technology' },
            author: 'Dr. Sarah Chen',
            readTime: '6 min read',
            views: 2150
        },
        {
            _id: '2',
            title: 'Mastering Effective Study Techniques',
            content: '<p>Learn about scientifically-proven study methods including spaced repetition, active recall, and the Feynman technique to maximize your learning efficiency and retention.</p>',
            mainImage: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            createdAt: new Date(Date.now() - 86400000).toISOString(),
            blogCategoryId: { blogCategoryName: 'Study Tips' },
            author: 'Prof. Michael Lee',
            readTime: '5 min read',
            views: 1870
        },
        {
            _id: '3',
            title: 'The Rise of Micro-Credentials and Digital Badges',
            content: '<p>Explore how micro-credentials and digital badges are transforming professional development and providing new pathways for career advancement in the digital age.</p>',
            mainImage: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            createdAt: new Date(Date.now() - 172800000).toISOString(),
            blogCategoryId: { blogCategoryName: 'Career' },
            author: 'Emma Rodriguez',
            readTime: '7 min read',
            views: 2345
        },
        {
            _id: '4',
            title: 'Gamification in Education: Making Learning Fun',
            content: '<p>Discover how game design elements are being integrated into educational platforms to increase student engagement, motivation, and knowledge retention.</p>',
            mainImage: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            createdAt: new Date(Date.now() - 259200000).toISOString(),
            blogCategoryId: { blogCategoryName: 'Innovation' },
            author: 'James Wilson',
            readTime: '4 min read',
            views: 1560
        },
        {
            _id: '5',
            title: 'Mindfulness and Mental Health for Students',
            content: '<p>Practical strategies for managing academic stress, improving focus through mindfulness, and maintaining mental well-being during intensive learning periods.</p>',
            mainImage: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            createdAt: new Date(Date.now() - 345600000).toISOString(),
            blogCategoryId: { blogCategoryName: 'Wellness' },
            author: 'Dr. Lisa Park',
            readTime: '5 min read',
            views: 1980
        },
        {
            _id: '6',
            title: 'The Power of Peer Learning Networks',
            content: '<p>How collaborative learning communities and study groups can enhance understanding, provide support, and accelerate learning outcomes in various educational settings.</p>',
            mainImage: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            createdAt: new Date(Date.now() - 432000000).toISOString(),
            blogCategoryId: { blogCategoryName: 'Community' },
            author: 'Robert Johnson',
            readTime: '6 min read',
            views: 1675
        },
        {
            _id: '7',
            title: 'Lifelong Learning in the AI Era',
            content: '<p>Essential skills and learning strategies for staying relevant in a rapidly changing job market dominated by artificial intelligence and automation technologies.</p>',
            mainImage: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            createdAt: new Date(Date.now() - 518400000).toISOString(),
            blogCategoryId: { blogCategoryName: 'Future Skills' },
            author: 'Dr. Alex Thompson',
            readTime: '8 min read',
            views: 2450
        },
        {
            _id: '8',
            title: 'Building Your Personal Learning Environment',
            content: '<p>Step-by-step guide to creating an effective digital learning ecosystem with the right tools, resources, and habits for continuous personal and professional growth.</p>',
            mainImage: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            createdAt: new Date(Date.now() - 604800000).toISOString(),
            blogCategoryId: { blogCategoryName: 'Productivity' },
            author: 'Sophia Williams',
            readTime: '7 min read',
            views: 1890
        }
    ];

    const dummyCategories = [
        { _id: '2', blogCategoryName: 'Technology', count: 1, icon: 'fas fa-microchip' },
        { _id: '3', blogCategoryName: 'Study Tips', count: 1, icon: 'fas fa-lightbulb' },
        { _id: '4', blogCategoryName: 'Career', count: 1, icon: 'fas fa-briefcase' },
        { _id: '5', blogCategoryName: 'Innovation', count: 1, icon: 'fas fa-rocket' },
        { _id: '6', blogCategoryName: 'Wellness', count: 1, icon: 'fas fa-heart' },
        { _id: '7', blogCategoryName: 'Community', count: 1, icon: 'fas fa-users' },
        { _id: '8', blogCategoryName: 'Future Skills', count: 1, icon: 'fas fa-chart-line' },
        { _id: '9', blogCategoryName: 'Productivity', count: 1, icon: 'fas fa-tasks' }
    ];

    useEffect(() => {
        // Simulate loading
        setTimeout(() => {
            setAllBlogData(dummyBlogs);
            setFilteredBlogData(dummyBlogs);
            setAllCategories(dummyCategories);
            setLoading(false);
        }, 1000);

        window.scrollTo(0, 0);
    }, []);

    const handleCategoryFilter = (categoryId) => {
        setActiveCategory(categoryId);
        if (categoryId === 'all') {
            setFilteredBlogData(dummyBlogs);
        } else {
            const category = dummyCategories.find(cat => cat._id === categoryId);
            const filtered = dummyBlogs.filter(blog =>
                blog.blogCategoryId.blogCategoryName === category.blogCategoryName
            );
            setFilteredBlogData(filtered);
        }
    };

    const featuredSwiperSettings = {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
        pagination: {
            clickable: true,
            dynamicBullets: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        modules: [Navigation, Pagination, Autoplay],
        className: "featured-blog-swiper"
    };

    const blogGridSwiperSettings = {
        slidesPerView: 1,
        spaceBetween: 25,
        breakpoints: {
            576: {
                slidesPerView: 1,
            },
            768: {
                slidesPerView: 2,
            },
            992: {
                slidesPerView: 2,
            },
            1200: {
                slidesPerView: 3,
            }
        },
        pagination: {
            clickable: true,
        },
        modules: [Pagination],
        className: "blog-grid-swiper"
    };

    const [searchTerm, setSearchTerm] = useState("");
    const [searchResults, setSearchResults] = useState([]);

    const handleSearchChange = (e) => {
        const value = e.target.value;
        setSearchTerm(value);

        if (value.trim() === "") {
            setSearchResults([]);
            return;
        }

        const filtered = dummyBlogs
            .filter((blog) =>
                blog?.title?.toLowerCase()?.includes(value.toLowerCase()) ||
                blog?.content?.toLowerCase()?.includes(value.toLowerCase()) ||
                blog?.blogCategoryId?.blogCategoryName?.toLowerCase()?.includes(value.toLowerCase()) 
              
            )
            .slice(0, 5);

        setSearchResults(filtered);
    };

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
                                <div className="card border-0 shadow-sm mb-4" style={{ borderLeft: '5px solid #4A90E2' }}>
                                    <div className="card-header bg-white border-0 py-3">
                                        <h5 className="mb-0 fw-bold">
                                            <i className="fas fa-book-open me-2 text-primary"></i>
                                            Learning Categories
                                        </h5>
                                    </div>
                                    <div className="card-body p-0">
                                        <div className="list-group list-group-flush">
                                            {dummyCategories.map((category) => (
                                                <button
                                                    key={category._id}
                                                    onClick={() => handleCategoryFilter(category._id)}
                                                    className={`list-group-item list-group-item-action border-0 py-3 px-4 d-flex justify-content-between align-items-center ${activeCategory === category._id ? 'active bg-primary' : ''}`}
                                                    style={{
                                                        transition: 'all 0.3s ease',
                                                        borderLeft: activeCategory === category._id ? '4px solid #4A90E2' : '4px solid transparent'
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
                                    </div>
                                </div>

                               

                                {/* Popular Tags */}
                                <div className="card border-0 shadow-sm mb-4" style={{ borderLeft: '5px solid #00C851' }}>
                                    <div className="card-header bg-white border-0 py-3">
                                        <h5 className="mb-0 fw-bold">
                                            <i className="fas fa-tags me-2" style={{ color: '#00C851' }}></i>
                                            Trending Topics
                                        </h5>
                                    </div>
                                    <div className="card-body">
                                        <div className="d-flex flex-wrap gap-2">
                                            {['AI Learning', 'Study Hacks', 'Online Courses', 'Mind Mapping', 'Memory Techniques', 'EdTech', 'Lifelong Learning', 'Skill Development'].map((tag, index) => (
                                                <button
                                                    key={index}
                                                    className="btn btn-outline-primary btn-sm px-3 rounded-pill"
                                                    style={{ fontSize: '0.85rem' }}
                                                >
                                                    {tag}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>


                            </div>
                        </div>

                        {/* Main Content Area */}
                        <div className="col-lg-9">
                            {/* Search Bar */}
                            <div className="row mb-2">
                                <div className="col-12">
                                    <div
                                        className="card border-0 shadow-sm"

                                    >
                                        <div className="card-body p-2">
                                            <div className="input-group " >
                                                <span className="input-group-text bg-white border-0  ">
                                                    <i className="fas fa-search "></i>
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


                                            
                                            </div>


                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Featured Blogs Slider */}
                            <div className="row mb-5">
                                <div className="col-12">
                                    <div className="d-flex justify-content-between align-items-center mb-3">
                                        <h2 className="fw-bold">
                                            <i className="fas fa-star me-2" style={{ color: '#FFD700' }}></i>
                                            Featured Learning Guides
                                        </h2>
                                    
                                    </div>

                                    <div className="position-relative">
                                        <Swiper {...featuredSwiperSettings}>
                                            {filteredBlogData.slice(0, 4).map((blog) => (
                                                <SwiperSlide key={blog._id}>
                                                    <div className="card border-0 overflow-hidden shadow-lg" style={{ height: '400px', borderLeft: '5px solid #4A90E2' }}>
                                                        <div className="row g-0 h-100">
                                                            <div className="col-md-6">
                                                                <div className="h-100 position-relative">
                                                                    <img
                                                                        src={blog.mainImage}
                                                                        className="w-100 h-100"
                                                                        alt={blog.title}
                                                                        style={{ objectFit: 'cover' }}
                                                                    />
                                                                    <div className="position-absolute top-0 start-0 m-3">
                                                                        <span className="badge bg-primary text-white py-2 px-3 fw-semibold">
                                                                            <i className="fas fa-award me-1"></i> Featured
                                                                        </span>
                                                                    </div>
                                                                    <div className="position-absolute bottom-0 start-0 w-100 p-3 text-white"
                                                                        style={{ background: 'linear-gradient(transparent, rgba(74, 144, 226, 0.9))' }}>
                                                                        <div className="d-flex align-items-center">
                                                                            <img
                                                                                src={`https://ui-avatars.com/api/?name=${blog.author}&background=4A90E2&color=fff`}
                                                                                alt={blog.author}
                                                                                className="rounded-circle me-2"
                                                                                style={{ width: '35px', height: '35px' }}
                                                                            />
                                                                          
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className="col-md-6">
                                                                <div className="h-100 d-flex flex-column p-4">
                                                                    <div className="mb-3">
                                                                        <span className="badge bg-light text-dark mb-2">
                                                                            <i className="fas fa-bookmark me-1"></i>
                                                                            {blog.blogCategoryId.blogCategoryName}
                                                                        </span>
                                                                        <h3 className="fw-bold" style={{ lineHeight: '1.3', color: '#2C3E50' }}>
                                                                            <Link
                                                                                to={`#`}
                                                                                className="text-decoration-none text-dark"
                                                                            >
                                                                                {blog.title}
                                                                            </Link>
                                                                        </h3>
                                                                    </div>
                                                                    <div
                                                                        className="flex-grow-1 mb-3 text-muted"
                                                                        dangerouslySetInnerHTML={{ __html: blog.content }}
                                                                        style={{
                                                                            display: '-webkit-box',
                                                                            WebkitLineClamp: 4,
                                                                            WebkitBoxOrient: 'vertical',
                                                                            overflow: 'hidden',
                                                                        }}
                                                                    />
                                                                    <div className="d-flex justify-content-between align-items-center mt-auto">
                                                                        <div className="d-flex align-items-center">
                                                                            <span className="me-3 text-muted">
                                                                                <i className="fas fa-eye me-1"></i> {blog.views}
                                                                            </span>
                                                                            <span className="text-muted">
                                                                                <i className="fas fa-clock me-1"></i> {blog.readTime}
                                                                            </span>
                                                                        </div>
                                                                        <Link
                                                                            to={`#`}
                                                                            className="btn btn-primary px-4"
                                                                        >
                                                                            Learn More <i className="fas fa-arrow-right ms-2"></i>
                                                                        </Link>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </SwiperSlide>
                                            ))}
                                        </Swiper>
                                    </div>
                                </div>
                            </div>

                            {/* All Blogs Grid */}
                            <div className="row mb-4">
                                <div className="col-12">
                                    <div className="d-flex justify-content-between align-items-center mb-4">
                                        <h2 className="fw-bold" style={{ color: '#2C3E50' }}>
                                            <i className="fas fa-newspaper me-2" style={{ color: '#4A90E2' }}></i>
                                            Latest Learning Resources
                                        </h2>
                                        <div className="d-flex">
                                            <span className="badge bg-primary text-white py-2 px-3 me-2">
                                                <i className="fas fa-book me-1"></i> {filteredBlogData.length} Resources
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <Swiper {...blogGridSwiperSettings}>
                                {filteredBlogData.map((blog) => (
                                    <SwiperSlide key={blog._id}>
                                        <div className="card border-0 shadow-sm h-100" style={{ borderTop: '3px solid #4A90E2' }}>
                                            <div className="position-relative">
                                                <img
                                                    src={blog.mainImage}
                                                    className="card-img-top"
                                                    alt={blog.title}
                                                    style={{ height: '200px', objectFit: 'cover' }}
                                                />
                                                <div className="position-absolute top-0 end-0 m-3">
                                                    <button className="btn btn-light btn-sm rounded-circle">
                                                        <i className="far fa-bookmark text-primary"></i>
                                                    </button>
                                                </div>
                                                <div className="position-absolute bottom-0 start-0 m-3">
                                                    <span className="badge bg-primary text-white">
                                                        {blog.blogCategoryId.blogCategoryName}
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="card-body d-flex flex-column">
                                                <div className="mb-2 d-flex align-items-center">
                                                    <small className="text-muted">
                                                        <i className="fas fa-calendar me-1"></i>
                                                        {new Date(blog.createdAt).toLocaleDateString('en-US', {
                                                            month: 'short',
                                                            day: 'numeric'
                                                        })}
                                                    </small>
                                                    <span className="mx-2">•</span>
                                                    <small className="text-primary">
                                                        <i className="fas fa-user-graduate me-1"></i>
                                                        {blog.author.split(' ')[0]}
                                                    </small>
                                                </div>
                                                <h5 className="card-title fw-bold mb-3" style={{ color: '#2C3E50' }}>
                                                    <Link
                                                        to={`#`}
                                                        className="text-decoration-none text-dark"
                                                    >
                                                        {blog.title}
                                                    </Link>
                                                </h5>
                                                <p
                                                    className="card-text text-muted flex-grow-1"
                                                    dangerouslySetInnerHTML={{ __html: blog.content }}
                                                    style={{
                                                        display: '-webkit-box',
                                                        WebkitLineClamp: 3,
                                                        WebkitBoxOrient: 'vertical',
                                                        overflow: 'hidden',
                                                    }}
                                                />
                                               
                                            </div>
                                            <div className="card-footer bg-white border-0 py-3">
                                                <div className="d-flex justify-content-between">
                                                    <div className="d-flex gap-2">
                                                        <button className="btn btn-light btn-sm rounded-circle">
                                                            <i className="fas fa-share-alt text-primary"></i>
                                                        </button>
                                                        <button className="btn btn-light btn-sm rounded-circle">
                                                            <i className="far fa-heart text-danger"></i>
                                                        </button>
                                                        <button className="btn btn-light btn-sm rounded-circle">
                                                            <i className="far fa-comment text-info"></i>
                                                        </button>
                                                    </div>
                                                    <div className="text-muted">
                                                        <i className="fas fa-clock me-1"></i> {blog.readTime}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </SwiperSlide>
                                ))}
                            </Swiper>

                            {/* Learning Stats */}
                       

                      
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
        }
        
        /* Smooth animations */
        .list-group-item {
          transition: all 0.3s ease;
        }
        
        .list-group-item:hover:not(.active) {
          background-color: rgba(74, 144, 226, 0.1);
          border-left-color: #4A90E2 !important;
        }
        
        /* Button hover effects */
        .btn {
          transition: all 0.3s ease;
        }
        
        /* Card hover effects */
        .blog-card {
          position: relative;
          overflow: hidden;
        }
        
        .blog-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 5px;
          background: linear-gradient(135deg, #4A90E2 0%, #9013FE 100%);
          transform: scaleX(0);
          transition: transform 0.3s ease;
          transform-origin: left;
        }
        
        .blog-card:hover::before {
          transform: scaleX(1);
        }
      `}</style>
        </>
    );
};

export default Blog;